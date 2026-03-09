import React from "react";
import { getOptimizedSources, buildSrcSets } from "../../utils/getOptimizedSources";

/**
 * Example:
 * <OptimizedPicture
 *   src="assets/banner-bg2.jpg"
 *   alt="Hero"
 *   sizes="(max-width: 768px) 100vw, 1200px"
 *   width={1200}
 *   height={600}
 *   priority
 * />
 */
export default function OptimizedPicture({
  src,
  alt = "",
  sizes = "100vw",
  className,
  width,
  height,
  priority = false,
  style
}) {
  const item = getOptimizedSources(src);
  const loading = priority ? "eager" : "lazy";
  const decoding = priority ? "sync" : "async";
  const fetchpriority = priority ? "high" : "auto";

  if (!item.base) {
    // Fallback when manifest not built yet (dev first run)
    const fallback = src.startsWith("src/") ? src.replace(/^src\//, "/") : `/${src}`;
    return (
      <img
        src={fallback}
        alt={alt}
        className={className}
        loading={loading}
        decoding={decoding}
        fetchpriority={fetchpriority}
        width={width}
        height={height}
        style={style}
      />
    );
  }

  const largest = item.sizes[item.sizes.length - 1];
  const isPng = src.toLowerCase().endsWith(".png");
  const fallbackExt = isPng ? "png" : "jpg";
  const avifSet = buildSrcSets(item.base, item.sizes, "avif");
  const webpSet = buildSrcSets(item.base, item.sizes, "webp");
  const fallbackSet = buildSrcSets(item.base, item.sizes, fallbackExt);
  const fallbackSrc = `${item.base}-${largest}.${fallbackExt}`;

  return (
    <picture>
      <source type="image/avif" srcSet={avifSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSet} sizes={sizes} />
      <img
        src={fallbackSrc}
        srcSet={fallbackSet}
        sizes={sizes}
        alt={alt}
        className={className}
        loading={loading}
        decoding={decoding}
        fetchpriority={fetchpriority}
        width={width}
        height={height}
        style={style}
      />
    </picture>
  );
}
