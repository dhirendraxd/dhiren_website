export const assetPath = (relativePath: string) => {
  // relativePath should be path under src/assets, e.g. 'tech-projects/hackathon.webp' or 'digital-marketing-icons/civic-tech.webp'
  const clean = relativePath.replace(/^\/+/, '').replace(/\\/g, '/');
  const normalized = clean.split('?')[0].split('#')[0];
  const webpPath = normalized.endsWith('.webp')
    ? normalized
    : normalized.replace(/\.[^.]+$/, '.webp');

  // In production, prefer optimized WebP copies under /optimized_images/
  if (import.meta.env.PROD) {
    return `/optimized_images/${webpPath}`;
  }

  return `/src/assets/${normalized}`;
};

export const responsiveAssetSrcSet = (relativePath: string) => {
  if (!import.meta.env.PROD) {
    return undefined;
  }

  const clean = relativePath.replace(/^\/+/, '').replace(/\\/g, '/');
  const webpPath = clean.endsWith('.webp')
    ? clean
    : clean.replace(/\.[^.]+$/, '.webp');
  const basePath = webpPath.replace(/\.webp$/, '');

  return [480, 768, 1024]
    .map((width) => `/optimized_images/${basePath}-${width}.webp ${width}w`)
    .join(', ');
};
