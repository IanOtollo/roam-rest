/**
 * Tells `next/image` which file to use for each screen width. Photos in /public/images have
 * smaller copies (made by scripts/image-copies.mjs); wider screens get the untouched original.
 * Anything else (logos, admin uploads in Convex) is served as it is.
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("/images/") || width > 828) return src;
  return `/images/_w/${width > 480 ? 828 : 480}/${src.slice("/images/".length)}.webp`;
}

/** The same choices as a `srcset`, for preloading a photo before `next/image` shows it. */
export const imageSrcSet = (src: string) =>
  [480, 828, 1280].map((width) => `${imageLoader({ src, width })} ${width}w`).join(", ");
