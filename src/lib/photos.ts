import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.jpg', { eager: true });

export function photo(file: string): ImageMetadata {
  const m = files[`../assets/photos/${file}.jpg`];
  if (!m) throw new Error(`Missing photo: src/assets/photos/${file}.jpg`);
  return m.default;
}
