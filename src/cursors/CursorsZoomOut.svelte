<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import CursorsZoomOutSrc from '../../assets/cursors/cursors-zoom-out.svg';
  let { size = 32, width, height, alt = "CursorsZoomOut", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  let imageSrc = $derived(CursorsZoomOutSrc);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>