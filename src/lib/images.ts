import type { ImageMetadata } from 'astro';

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/*.{jpg,jpeg,png,webp}',
  { eager: true }
);

const imageMap = new Map<string, ImageMetadata>();

for (const [path, mod] of Object.entries(imageModules)) {
  const filename = path.split('/').pop() || '';
  const key = filename.replace(/\.(jpg|jpeg|png|webp)$/i, '');
  imageMap.set(key, mod.default);
}

export function getImage(key: string): ImageMetadata {
  const found = imageMap.get(key);
  if (found) return found;
  // Graceful fallback to land-01 if a key is ever missing
  const fallback = imageMap.get('land-01') || imageMap.values().next().value;
  if (!fallback) {
    throw new Error(`Image asset not found for key "${key}" and no fallback image exists in src/assets/images/`);
  }
  return fallback;
}

export function hasImage(key: string): boolean {
  return imageMap.has(key);
}
