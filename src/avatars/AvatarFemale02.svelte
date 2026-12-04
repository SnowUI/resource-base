<script lang="ts">
  import type { AvatarProps } from '../lib/types';
import AvatarFemale02Src from '../../assets/avatars/avatar-female-02-32.jpg';
import AvatarFemale02Src12 from '../../assets/avatars/avatar-female-02-12.jpg';
import AvatarFemale02Src16 from '../../assets/avatars/avatar-female-02-16.jpg';
import AvatarFemale02Src20 from '../../assets/avatars/avatar-female-02-20.jpg';
import AvatarFemale02Src24 from '../../assets/avatars/avatar-female-02-24.jpg';
import AvatarFemale02Src28 from '../../assets/avatars/avatar-female-02-28.jpg';
import AvatarFemale02Src36 from '../../assets/avatars/avatar-female-02-36.jpg';
import AvatarFemale02Src40 from '../../assets/avatars/avatar-female-02-40.jpg';
import AvatarFemale02Src48 from '../../assets/avatars/avatar-female-02-48.jpg';
import AvatarFemale02Src56 from '../../assets/avatars/avatar-female-02-56.jpg';
import AvatarFemale02Src60 from '../../assets/avatars/avatar-female-02-60.jpg';
import AvatarFemale02Src64 from '../../assets/avatars/avatar-female-02-64.jpg';
import AvatarFemale02Src72 from '../../assets/avatars/avatar-female-02-72.jpg';
import AvatarFemale02Src80 from '../../assets/avatars/avatar-female-02-80.jpg';
import AvatarFemale02Src84 from '../../assets/avatars/avatar-female-02-84.jpg';
import AvatarFemale02Src96 from '../../assets/avatars/avatar-female-02-96.jpg';
import AvatarFemale02Src120 from '../../assets/avatars/avatar-female-02-120.jpg';
import AvatarFemale02Src128 from '../../assets/avatars/avatar-female-02-128.jpg';
import AvatarFemale02Src144 from '../../assets/avatars/avatar-female-02-144.jpg';
import AvatarFemale02Src168 from '../../assets/avatars/avatar-female-02-168.jpg';
import AvatarFemale02Src192 from '../../assets/avatars/avatar-female-02-192.jpg';
import AvatarFemale02Src240 from '../../assets/avatars/avatar-female-02-240.jpg';
import AvatarFemale02Src256 from '../../assets/avatars/avatar-female-02-256.jpg';
import AvatarFemale02Src384 from '../../assets/avatars/avatar-female-02-384.jpg';
import AvatarFemale02Src512 from '../../assets/avatars/avatar-female-02-512.jpg';
import AvatarFemale02Src768 from '../../assets/avatars/avatar-female-02-768.jpg';
import AvatarFemale02Src1536 from '../../assets/avatars/avatar-female-02-1536.jpg';
  const AvatarFemale02SizeMap = {
    12: AvatarFemale02Src12,
    16: AvatarFemale02Src16,
    20: AvatarFemale02Src20,
    24: AvatarFemale02Src24,
    28: AvatarFemale02Src28,
    32: AvatarFemale02Src,
    36: AvatarFemale02Src36,
    40: AvatarFemale02Src40,
    48: AvatarFemale02Src48,
    56: AvatarFemale02Src56,
    60: AvatarFemale02Src60,
    64: AvatarFemale02Src64,
    72: AvatarFemale02Src72,
    80: AvatarFemale02Src80,
    84: AvatarFemale02Src84,
    96: AvatarFemale02Src96,
    120: AvatarFemale02Src120,
    128: AvatarFemale02Src128,
    144: AvatarFemale02Src144,
    168: AvatarFemale02Src168,
    192: AvatarFemale02Src192,
    240: AvatarFemale02Src240,
    256: AvatarFemale02Src256,
    384: AvatarFemale02Src384,
    512: AvatarFemale02Src512,
    768: AvatarFemale02Src768,
    1536: AvatarFemale02Src1536,
  } as const;
  const AvatarFemale02AvailableSizes = [12, 16, 20, 24, 28, 32, 36, 40, 48, 56, 60, 64, 72, 80, 84, 96, 120, 128, 144, 168, 192, 240, 256, 384, 512, 768, 1536] as const;

  // 查找最接近的 3x 尺寸
  const findClosestSize = (target: number, available: readonly number[]): number => {
    if (available.length === 0) return target;
    const preferred = target * 3;
    let closest = available[0];
    let minDiff = Math.abs(preferred - closest);
    for (const size of available) {
      const diff = Math.abs(preferred - size);
      if (diff < minDiff) {
        minDiff = diff;
        closest = size;
      }
    }
    return closest;
  };
  let { size = 32, width, height, alt = "AvatarFemale02", class: className = "", ...rest }: AvatarProps = $props();
  let resolvedWidth = $derived(size ?? width ?? 32);
  let resolvedHeight = $derived(size ?? height ?? 32);
  // 根据 size 选择对应尺寸的图片，如果没有精确匹配则使用最接近的尺寸
  let closestSize = $derived(findClosestSize(resolvedWidth, AvatarFemale02AvailableSizes));
  let imageSrc = $derived(AvatarFemale02SizeMap[closestSize as keyof typeof AvatarFemale02SizeMap] ?? AvatarFemale02Src);
</script>
<img
  src={imageSrc}
  alt={alt}
  width={resolvedWidth}
  height={resolvedHeight}
  class={className}
  {...rest}
/>