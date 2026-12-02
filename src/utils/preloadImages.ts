const preloadedUrls = new Set<string>();

export function preloadImages(urls: Array<string | undefined | null>): void {
  if (typeof window === 'undefined') return;

  for (const url of urls) {
    if (!url || preloadedUrls.has(url)) continue;
    preloadedUrls.add(url);
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
  }
}
