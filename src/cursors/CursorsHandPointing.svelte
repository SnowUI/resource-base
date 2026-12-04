<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import CursorsHandPointingSrc from '../../assets/cursors/cursors-hand-pointing.svg';
  let { size = 32, width, height, alt = "CursorsHandPointing", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  let imageSrc = $derived(CursorsHandPointingSrc);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>