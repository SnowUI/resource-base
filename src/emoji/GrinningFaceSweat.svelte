<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import GrinningFaceSweatSrc from '../../assets/emoji/grinning-face-sweat.svg';
  let { size = 32, width, height, alt = "GrinningFaceSweat", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  let imageSrc = $derived(GrinningFaceSweatSrc);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>