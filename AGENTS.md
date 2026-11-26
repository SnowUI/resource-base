# SnowUI Resource Base — AI Entry

`@snowui-design-system/resource-base` provides processed SVG icons, avatars, backgrounds, illustrations, logos, cursors, and icon collection resolution metadata for SnowUI.

## Documentation & License Entrypoints

- Package overview & usage: [README.md](./README.md)
- Package license terms: [PACKAGE_LICENSE.md](./PACKAGE_LICENSE.md)
- Third-party asset attributions: [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)
- Machine-readable asset manifest: [RESOURCE_LICENSE_MANIFEST.json](./RESOURCE_LICENSE_MANIFEST.json)
- Named material export directory for AI: https://snowui.dev/llms/resources.json
- SnowUI setup & AI documentation: https://snowui.dev/llms/en/setup.md (Chinese: https://snowui.dev/llms/setup.md)

## Usage Guidelines for AI

1. **Framework packages preferred**: in Svelte 5 applications, install `@snowui-design-system/resource-svelte` (which installs `@snowui-design-system/resource-base` transitively); in React applications, install `@snowui-design-system/resource-react`.
2. **Direct asset & resolver usage**: use `resolveIcon(name, { collection, weight })` from `@snowui-design-system/resource-base` or subpath exports under `@snowui-design-system/resource-base/assets/*` when framework-agnostic SVG/bitmap metadata is needed.
3. **Attribution & license compliance**: retain [PACKAGE_LICENSE.md](./PACKAGE_LICENSE.md) and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) when distributing bundled assets.
