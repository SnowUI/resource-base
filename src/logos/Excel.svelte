<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import ExcelSrc from '../../assets/logos/excel.svg';
  let { size = 32, width, height, alt = "Excel", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  let imageSrc = $derived(ExcelSrc);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>