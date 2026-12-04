<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import AppleIntelligenceASrc from '../../assets/logos/apple-intelligence-a.svg';
  let { size = 32, width, height, alt = "AppleIntelligenceA", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  let imageSrc = $derived(AppleIntelligenceASrc);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>