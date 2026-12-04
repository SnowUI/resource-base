# SnowUI Resources — AI Entry

`@snowui-design-system/resources` is the single unified Svelte resource package for SnowUI, shipping named Svelte components (icons, avatars, backgrounds, illustrations, cursors, emoji, logos), dynamic icon resolvers, processed SVG/bitmap assets (`./assets/*`), and icon collection metadata (`./metadata`).

## Documentation & License Entrypoints

- Package overview & quick start: [README.md](./README.md)
- Package license terms: [PACKAGE_LICENSE.md](./PACKAGE_LICENSE.md)
- Third-party asset attributions: [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)
- Machine-readable asset & component manifest: [RESOURCE_LICENSE_MANIFEST.json](./RESOURCE_LICENSE_MANIFEST.json)
- Named material catalog (JSON): https://snowui.dev/llms/resources.json
- Environment & material setup guide: https://snowui.dev/llms/en/setup.md (Chinese: https://snowui.dev/llms/setup.md)
- Full SnowUI AI documentation: https://snowui.dev/llms-en.txt (Chinese: https://snowui.dev/llms.txt)

## Usage Guidelines for AI

1. **Prefer named imports for tree-shaking**: import only the specific icons or materials needed (for example `import { FourLeafClover, AvatarByewind, Gradient01 } from '@snowui-design-system/resources'`) after verifying exact export names in https://snowui.dev/llms/resources.json. Avoid importing the full icon dictionary (`iconsByCollection`, `iconsByDefault`, or `createSnowUIComponentIconResolver`) into initial page shells when only a handful of icons are rendered.
2. **Direct asset URLs & metadata**: import raw image/SVG URLs from `@snowui-design-system/resources/assets/*` (for example `@snowui-design-system/resources/assets/backgrounds/gradient-01-1024.jpg`) or framework-agnostic icon resolution helpers from `@snowui-design-system/resources/metadata`.
3. **Coexisting with `@snowui-design-system/components`**: `@snowui-design-system/components` already ships built-in functional icons. If importing `Icon` or `IconProvider` from both packages in the same file, alias them explicitly to avoid symbol collisions.
4. **License compliance**: retain [PACKAGE_LICENSE.md](./PACKAGE_LICENSE.md) and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) when distributing bundled assets.
