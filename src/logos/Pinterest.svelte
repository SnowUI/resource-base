<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import PinterestSrc from '../../assets/logos/pinterest.svg';
  let { size = 32, width, height, alt = "Pinterest", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  let imageSrc = $derived(PinterestSrc);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>