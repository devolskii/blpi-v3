import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url';

import { dataset, projectId } from '../env';

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset });

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source);
};

/** Pixel size read from the asset id, so the browser can reserve space before loading. */
export function imageSize(source: SanityImageSource): { width?: number; height?: number } {
  if (typeof source !== 'object' || !('asset' in source)) return {};
  const { asset } = source;
  const id = asset && ('_ref' in asset ? asset._ref : '_id' in asset ? asset._id : undefined);
  const match = typeof id === 'string' ? id.match(/-(\d+)x(\d+)-/) : null;
  if (!match) return {};
  const crop = 'crop' in source ? source.crop : undefined;
  return {
    width: Math.round(Number(match[1]) * (1 - (crop?.left ?? 0) - (crop?.right ?? 0))),
    height: Math.round(Number(match[2]) * (1 - (crop?.top ?? 0) - (crop?.bottom ?? 0))),
  };
}
