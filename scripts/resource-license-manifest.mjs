import { createHash } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const root = path.resolve(import.meta.dirname, '..');
const packageName = '@snowui-design-system/resources';
const rawRoot = path.join(root, 'raw-assets');
const assetsRoot = path.join(root, 'assets');
const manifestPath = path.join(root, 'RESOURCE_LICENSE_MANIFEST.json');
const policy = JSON.parse(await fs.readFile(path.join(root, 'resource-license-policy.json'), 'utf8'));
const allowed = new Set(['.svg', '.png', '.jpg', '.jpeg', '.webp']);
const materialGroups = ['avatars', 'backgrounds', 'cursors', 'emoji', 'illustrations', 'images', 'logos'];

const posix = value => value.split(path.sep).join('/');
const kebab = value => value
  .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
  .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
  .replace(/([A-Za-z])([0-9])/g, '$1-$2')
  .replace(/[\s_]+/g, '-')
  .toLowerCase();
const stripWeight = value => value.replace(/-(regular|thin|light|bold|fill|duotone)$/i, '');

async function walk(dir) {
  const result = [];
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) result.push(...await walk(absolute));
    else if (allowed.has(path.extname(entry.name).toLowerCase())) result.push(absolute);
  }
  return result.sort();
}

async function sha256File(absolute) {
  return createHash('sha256').update(await fs.readFile(absolute)).digest('hex');
}

async function componentFiles() {
  const result = [];
  for (const group of materialGroups) {
    const dir = path.join(root, 'src', group);
    for (const name of await fs.readdir(dir).catch(() => [])) {
      if (name.endsWith('.svelte')) result.push(path.join(dir, name));
    }
  }
  const iconsRoot = path.join(root, 'src', 'icons');
  for (const collection of await fs.readdir(iconsRoot, { withFileTypes: true }).catch(() => [])) {
    if (!collection.isDirectory()) continue;
    for (const name of await fs.readdir(path.join(iconsRoot, collection.name))) {
      if (name.endsWith('.svelte')) result.push(path.join(iconsRoot, collection.name, name));
    }
  }
  return result.sort();
}

// Step 1: Verify raw-assets source set SHA-256 and 1:1 raw-assets -> assets mapping
const rawFiles = await walk(rawRoot);
const packagedFiles = await walk(assetsRoot);
const rawFileHashes = new Map(await Promise.all(rawFiles.map(async absolute => [absolute, await sha256File(absolute)])));
const packagedFileHashes = new Map(await Promise.all(packagedFiles.map(async absolute => [absolute, await sha256File(absolute)])));
const sourceSetHash = createHash('sha256')
  .update(rawFiles.map(absolute => {
    const relative = posix(path.relative(root, absolute));
    return `${relative}\0${rawFileHashes.get(absolute)}`;
  }).sort().join('\n'))
  .digest('hex');

if (!policy.ownerConfirmation?.approvedSourceSetSha256 || sourceSetHash !== policy.ownerConfirmation.approvedSourceSetSha256) {
  console.error(`Owner confirmation does not cover the current raw asset set (actual sha256: ${sourceSetHash}). Obtain a new Owner confirmation before updating the approved hash.`);
  process.exit(1);
}

const grouped = new Map();
for (const absolute of rawFiles) {
  const relative = posix(path.relative(rawRoot, absolute));
  const parts = relative.split('/');
  const extension = path.extname(relative);
  const base = path.basename(relative, extension);
  let id;
  let kind;
  let group;
  let name;
  if (parts[0] === 'icons') {
    kind = 'icon';
    group = parts[1];
    name = kebab(stripWeight(base));
    id = `icon:${group}:${name}`;
  } else {
    kind = 'material';
    group = parts[0];
    name = kebab(base);
    id = `material:${group}:${name}`;
  }
  const current = grouped.get(id) ?? { id, kind, group, name, sourceFiles: [], sourceFileIntegrity: [], packagedFiles: [], packagedFileIntegrity: [] };
  const sourceFile = `raw-assets/${relative}`;
  current.sourceFiles.push(sourceFile);
  current.sourceFileIntegrity.push({ path: sourceFile, sha256: rawFileHashes.get(absolute) });
  grouped.set(id, current);
}

function candidatesForPackaged(relative) {
  const parts = relative.split('/');
  const extension = path.extname(relative);
  const base = path.basename(relative, extension);
  if (parts[0] === 'icons') {
    const collection = parts[1];
    const name = kebab(base);
    return [...grouped.values()].filter(item => item.kind === 'icon' && item.group === collection && item.name === name);
  }
  const group = parts[0];
  return [...grouped.values()].filter(item => {
    if (item.kind !== 'material' || item.group !== group) return false;
    return base === item.name || base.match(new RegExp(`^${item.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}-\\d+$`));
  });
}

const assetMappingErrors = [];
for (const absolute of packagedFiles) {
  const relative = posix(path.relative(assetsRoot, absolute));
  const matches = candidatesForPackaged(relative);
  if (matches.length !== 1) {
    assetMappingErrors.push({ packagedFile: `assets/${relative}`, matches: matches.map(item => item.id) });
    continue;
  }
  const packagedFile = `assets/${relative}`;
  matches[0].packagedFiles.push(packagedFile);
  matches[0].packagedFileIntegrity.push({ path: packagedFile, sha256: packagedFileHashes.get(absolute) });
}

const assetEntries = [...grouped.values()].sort((a, b) => a.id.localeCompare(b.id)).map(item => {
  const rule = item.kind === 'icon'
    ? policy.collections[item.group]
    : (policy.materialGroups[item.group] ?? policy.materialGroups.default);
  if (!rule) {
    return {
      ...item,
      source: null,
      sourceVersion: null,
      rightsEvidence: [],
      applicableLicense: null,
      brandMark: 'review-required',
      ownerConfirmed: false,
      confirmationRecord: null,
      resolution: { status: 'unresolved', evidenceBasis: 'none', mappingBasis: 'automated-mapping-verified', reasons: ['policy-rule-missing'] },
    };
  }
  const reasons = [...rule.unresolved];
  if (item.packagedFiles.length === 0) reasons.push('packaged-output-missing');
  return {
    ...item,
    source: { name: rule.source, url: rule.sourceUrl },
    sourceVersion: rule.sourceVersion,
    rightsEvidence: rule.rightsEvidence,
    applicableLicense: rule.applicableLicense,
    brandMark: rule.brandMark,
    ownerConfirmed: true,
    confirmationRecord: policy.ownerConfirmation.record,
    resolution: {
      status: reasons.length === 0 ? 'resolved' : 'unresolved',
      evidenceBasis: 'owner-confirmed',
      mappingBasis: 'automated-mapping-verified',
      reasons: [...new Set(reasons)].sort(),
    },
  };
});

// Step 2: Verify generated Svelte components map back cleanly to assets
const byId = new Map(assetEntries.map(entry => [entry.id, entry]));
const byOutput = new Map();
for (const entry of assetEntries) {
  for (const output of entry.packagedFiles) {
    if (!byOutput.has(output)) byOutput.set(output, []);
    byOutput.get(output).push(entry.id);
  }
}

const componentEntries = [];
const componentMappingErrors = [];
for (const absolute of await componentFiles()) {
  const relative = posix(path.relative(root, absolute));
  const content = await fs.readFile(absolute, 'utf8');
  const ids = new Set();
  if (relative.startsWith('src/icons/')) {
    const match = content.match(/collection:\s*['"]([^'"]+)['"],\s*usageName:\s*['"]([^'"]+)['"]/);
    if (match) ids.add(`icon:${match[1]}:${match[2]}`);
  } else {
    for (const match of content.matchAll(/(?:\.\.\/\.\.\/|@snowui-design-system\/resources\/)(assets\/[^'";]+)/g)) {
      for (const id of byOutput.get(match[1]) ?? []) ids.add(id);
    }
    if (ids.size === 0) {
      const [group] = relative.slice('src/'.length).split('/');
      const componentName = path.basename(relative, '.svelte');
      const normalized = componentName
        .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .replace(/([A-Za-z])([0-9])/g, '$1-$2')
        .toLowerCase();
      if (byId.has(`material:${group}:${normalized}`)) ids.add(`material:${group}:${normalized}`);
    }
  }
  if (ids.size === 0) {
    componentMappingErrors.push({ generatedFile: relative, matches: [...ids].sort() });
    continue;
  }
  const baseAssetIds = [...ids].sort();
  const sources = baseAssetIds.map(id => byId.get(id)).filter(Boolean);
  if (sources.length !== baseAssetIds.length) {
    componentMappingErrors.push({ generatedFile: relative, matches: baseAssetIds, error: 'base-entry-missing' });
    continue;
  }
  const baseAssetId = baseAssetIds[0];
  const source = byId.get(baseAssetId);
  const relatedBaseAssetIds = baseAssetIds.filter(id => id !== baseAssetId);
  const inheritedAssetRights = sources.map(entry => ({
    baseAssetId: entry.id,
    source: entry.source,
    sourceVersion: entry.sourceVersion,
    rightsEvidence: entry.rightsEvidence,
    applicableLicense: entry.applicableLicense,
    brandMark: entry.brandMark,
    ownerConfirmed: entry.ownerConfirmed,
    confirmationRecord: entry.confirmationRecord,
    resolution: entry.resolution,
  }));
  const reasons = [...new Set(sources.flatMap(entry => entry.resolution.reasons))];
  if (relatedBaseAssetIds.length > 0) reasons.push('additional-source-assets-in-compatibility-component');
  const applicableLicenses = [...new Set(sources.map(entry => entry.applicableLicense))];
  if (applicableLicenses.length > 1) reasons.push('multiple-applicable-license-boundaries');
  const unresolvedBaseAssetIds = sources.filter(entry => entry.resolution.status !== 'resolved').map(entry => entry.id);
  componentEntries.push({
    generatedFile: relative,
    generatedFileSha256: createHash('sha256').update(content).digest('hex'),
    mappingType: relatedBaseAssetIds.length === 0 ? 'logical-asset' : 'compatibility-aggregate',
    baseAssetId,
    relatedBaseAssetIds,
    inheritedAssetRights,
    unresolvedBaseAssetIds,
    source: source.source,
    sourceVersion: source.sourceVersion,
    rightsEvidence: [...new Set(sources.flatMap(entry => entry.rightsEvidence))],
    applicableLicense: applicableLicenses.length === 1 ? applicableLicenses[0] : null,
    brandMark: sources.some(entry => entry.brandMark),
    ownerConfirmed: sources.every(entry => entry.ownerConfirmed === true),
    confirmationRecord: policy.ownerConfirmation.record,
    resolution: {
      status: unresolvedBaseAssetIds.length === 0 && applicableLicenses.length === 1 ? 'resolved' : 'unresolved',
      evidenceBasis: sources.every(entry => entry.ownerConfirmed === true) ? 'owner-confirmed' : 'incomplete',
      mappingBasis: 'automated-mapping-verified',
      reasons,
    },
  });
}

const groupedComponents = new Map();
for (const entry of componentEntries) {
  groupedComponents.set(entry.generatedFile, [...(groupedComponents.get(entry.generatedFile) ?? []), entry]);
}
const duplicateMappings = [...groupedComponents]
  .filter(([, values]) => values.length > 1)
  .map(([generatedFile, values]) => ({ generatedFile, baseAssetIds: values.map(v => v.baseAssetId) }));

const byLogicalAsset = new Map();
for (const entry of componentEntries) {
  byLogicalAsset.set(entry.baseAssetId, [...(byLogicalAsset.get(entry.baseAssetId) ?? []), entry]);
}
const aliases = [...byLogicalAsset]
  .filter(([, values]) => values.length > 1)
  .map(([baseAssetId, values]) => ({ baseAssetId, generatedFiles: values.map(v => v.generatedFile).sort() }));
for (const values of byLogicalAsset.values()) {
  if (values.length > 1) {
    for (const entry of values) {
      if (entry.mappingType === 'logical-asset') entry.mappingType = 'compatibility-shared-source';
    }
  }
}

const coveredBaseAssets = new Set(componentEntries.flatMap(entry => [entry.baseAssetId, ...entry.relatedBaseAssetIds]));
const missingBaseAssets = [...byId.keys()].filter(id => !coveredBaseAssets.has(id)).sort();
const unresolvedAssets = assetEntries.filter(entry => entry.resolution.status === 'unresolved');
const unresolvedComponents = componentEntries.filter(entry => entry.resolution.status === 'unresolved');
const mappingErrors = [...assetMappingErrors, ...componentMappingErrors];
const unresolvedTotal = unresolvedAssets.length + unresolvedComponents.length;

const manifest = {
  schemaVersion: 2,
  package: packageName,
  ownerConfirmation: {
    record: policy.ownerConfirmation.record,
    approvedSourceSetSha256: policy.ownerConfirmation.approvedSourceSetSha256,
    currentSourceSetSha256: sourceSetHash,
  },
  policySha256: createHash('sha256').update(JSON.stringify(policy)).digest('hex'),
  summary: {
    entries: assetEntries.length,
    sourceFiles: assetEntries.reduce((sum, entry) => sum + entry.sourceFiles.length, 0),
    packagedFiles: packagedFiles.length,
    generatedComponents: componentEntries.length,
    resolved: assetEntries.length - unresolvedAssets.length,
    unresolved: unresolvedTotal,
    mappingErrors: mappingErrors.length,
    duplicateMappings: duplicateMappings.length,
    aliasGroups: aliases.length,
    missingBaseAssets: missingBaseAssets.length,
  },
  mappingErrors,
  duplicateMappings,
  aliases,
  missingBaseAssets,
  assets: assetEntries,
  components: componentEntries.sort((a, b) => a.generatedFile.localeCompare(b.generatedFile)),
};

const serialized = `${JSON.stringify(manifest, null, 2)}\n`;
const check = process.argv.includes('--check');
const publication = process.argv.includes('--publication');

if (check) {
  const current = await fs.readFile(manifestPath, 'utf8').catch(() => '');
  if (current !== serialized) {
    console.error('RESOURCE_LICENSE_MANIFEST.json is stale; run pnpm license:manifest.');
    process.exit(1);
  }
} else {
  await fs.writeFile(manifestPath, serialized);
}

if (mappingErrors.length || duplicateMappings.length || missingBaseAssets.length) {
  console.error(
    `Resource license mapping failed: ${assetMappingErrors.length} asset errors / ${componentMappingErrors.length} component errors / ${duplicateMappings.length} duplicates / ${missingBaseAssets.length} uncovered assets.`,
  );
  process.exit(1);
}

console.log(
  `Resource license mapping: ${assetEntries.length} assets / ${packagedFiles.length} packaged files / ${componentEntries.length} Svelte components; unresolved ${unresolvedTotal}.`,
);

if (publication && unresolvedTotal > 0) {
  console.error('Publication blocked: unresolved asset rights evidence remains.');
  process.exit(1);
}
