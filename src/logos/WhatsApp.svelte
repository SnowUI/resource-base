<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import WhatsAppSrc from '../../assets/logos/whats-app.svg';
  let { size = 32, width, height, alt = "WhatsApp", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  let imageSrc = $derived(WhatsAppSrc);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>