import { asset } from '$app/paths';
import type { AssetPath } from '$app/types';

/** URL of an image in static/images, with the base path applied. Pass a name without extension. */
export const imageUrl = (name: string, ext: 'jpg' | 'webp' = 'jpg') => asset(`images/${name}.${ext}` as AssetPath);
