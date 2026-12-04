# SnowUI Resources

Unified Svelte components, processed SVG icons, avatars, backgrounds, illustrations, logos, and asset metadata for the SnowUI design system.

## Install

```sh
pnpm add @snowui-design-system/resources
```

## Use

```svelte
<script lang="ts">
  import { FourLeafClover, AvatarByewind, Gradient01 } from '@snowui-design-system/resources';
  import coverUrl from '@snowui-design-system/resources/assets/backgrounds/gradient-01-1024.jpg';
</script>

<FourLeafClover size={24} weight="bold" />
<AvatarByewind size={64} class="rounded-full" />
<Gradient01 width={1024} />
<img src={coverUrl} alt="Gradient cover" />
```

`Icon`, `IconProvider`, and `createSnowUIComponentIconResolver` are exported from the main entrypoint for dynamic collection resolution. Raw processed assets are exported under `@snowui-design-system/resources/assets/*`, and icon metadata/resolution helpers are exported under `@snowui-design-system/resources/metadata`.

## Develop

```sh
pnpm install
pnpm build
```

Original source files live in `raw-assets/`, processed outputs live in `assets/`, and generated Svelte components live in `src/`. See [PACKAGE_LICENSE.md](./PACKAGE_LICENSE.md) and [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) for license terms.
