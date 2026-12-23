// Older database rows and saved carts point at /images/<name>.jpg.
// Those pictures now live as transparent cut-outs in /images/menu/<name>.webp.
const LEGACY = /^\/images\/(classic-burger|double-smash|crispy-chicken|loaded-fries|wings|soft-drinks)\.jpg$/;

export const FALLBACK_MENU_IMAGE = '/images/menu/classic-burger.webp';

export function menuImage(src?: string | null): string {
  if (!src) return FALLBACK_MENU_IMAGE;
  const match = src.match(LEGACY);
  return match ? `/images/menu/${match[1]}.webp` : src;
}

/** Cut-outs sit on the colour block; photos uploaded by the owner fill it. */
export function isCutout(src: string): boolean {
  return src.startsWith('/images/menu/');
}
