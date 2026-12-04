<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import ICloudSrc from '../../assets/logos/i-cloud.svg';
  let { size = 32, width, height, alt = "ICloud", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  let imageSrc = $derived(ICloudSrc);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>