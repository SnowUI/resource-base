<script lang="ts">
  import type { BackgroundProps } from '../lib/types';
import Illustration06Src from '../../assets/illustrations/illustration-06-320.png';
import Illustration06Src160 from '../../assets/illustrations/illustration-06-160.png';
import Illustration06Src640 from '../../assets/illustrations/illustration-06-640.png';
import Illustration06Src1024 from '../../assets/illustrations/illustration-06-1024.png';
  const Illustration06WidthMap = {
    160: Illustration06Src160,
    320: Illustration06Src,
    640: Illustration06Src640,
    1024: Illustration06Src1024,
  } as const;
  const Illustration06AvailableWidths = [160, 320, 640, 1024] as const;

  // 查找最接近的 3x 宽度
  const findClosestWidth = (target: number, available: readonly number[]): number => {
    if (available.length === 0) return target;
    const preferred = target * 3;
    let closest = available[0];
    let minDiff = Math.abs(preferred - closest);
    for (const width of available) {
      const diff = Math.abs(preferred - width);
      if (diff < minDiff) {
        minDiff = diff;
        closest = width;
      }
    }
    return closest;
  };
  let { width, height = 128, alt = "Illustration06", class: className = "", ...rest }: BackgroundProps = $props();
  let resolvedWidth = $derived(width ?? undefined);
  let resolvedHeight = $derived(height ?? 128);
  // 根据请求宽度选择资源；未传 width 时使用默认宽度选择最接近资源，渲染时保持宽度自适应
  let sourceWidth = $derived(resolvedWidth ?? 320);
  let closestWidth = $derived(findClosestWidth(sourceWidth, Illustration06AvailableWidths));
  let imageSrc = $derived(Illustration06WidthMap[closestWidth as keyof typeof Illustration06WidthMap] ?? Illustration06Src);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth ?? undefined}
  height={resolvedHeight}
  class={className}
  {...rest}
/>