export function isPngPath(src) {
  return /\.png$/i.test(getImageSrc(src) ?? "");
}

export function isJpegPath(src) {
  return /\.jpe?g$/i.test(getImageSrc(src) ?? "");
}

export function getImageSrc(entry) {
  if (!entry) return "";
  return typeof entry === "string" ? entry : entry.src;
}

export function getImageAlt(entry, fallback = "") {
  if (!entry) return fallback;
  return typeof entry === "string" ? fallback : entry.alt ?? fallback;
}

export function normalizeGallery(gallery = [], fallbackAlt = "") {
  return gallery.map((entry) =>
    typeof entry === "string" ? { src: entry, alt: fallbackAlt } : entry
  );
}
