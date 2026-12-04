<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import GrinningCatSrc from '../../assets/emoji/grinning-cat.svg';
  let { size = 32, width, height, alt = "GrinningCat", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  let imageSrc = $derived(GrinningCatSrc);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>