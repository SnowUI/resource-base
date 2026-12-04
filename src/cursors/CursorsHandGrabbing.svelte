<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import CursorsHandGrabbingSrc from '../../assets/cursors/cursors-hand-grabbing.svg';
  let { size = 32, width, height, alt = "CursorsHandGrabbing", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  let imageSrc = $derived(CursorsHandGrabbingSrc);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>