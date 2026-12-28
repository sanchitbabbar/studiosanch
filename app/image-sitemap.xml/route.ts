import { originalArtworks } from '../data/originalArtworks';
import { originalPaths } from '../lib/original-seo';
import { designs } from '../data/artworks';
import { artworkPaths } from '../lib/artwork-seo';
import { accessoryProducts } from '../data/accessories';
import { absoluteAsset, numericPrice, SITE_URL } from '../lib/product-seo';

export const dynamic = 'force-static';

const xml = (value: string) => value.replace(/[<>&'\"]/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[char]!));

export function GET() {
  const originals = originalArtworks.flatMap((work, index) => Object.values(originalPaths(index)).map(url => `<url><loc>${xml(url)}</loc><image:image><image:loc>${xml(absoluteAsset(work.image))}</image:loc><image:title>${xml(work.title)}</image:title></image:image></url>`)).join('');
  const artworkUrls = designs.flatMap((work) => {
    const paths = artworkPaths(work.id);
    return (['en', 'fr'] as const).map((lang) => `<url><loc>${xml(paths[lang])}</loc><image:image><image:loc>${xml(absoluteAsset(work.image))}</image:loc><image:title>${xml(work.title)}</image:title></image:image></url>`);
  }).join('');
  const urls = accessoryProducts.filter((product) => !product.hidden && Number.isFinite(numericPrice(product.price))).map((product) => {
    const images = [product.image, ...(product.additionalImages ?? [])].map((image) => `
    <image:image><image:loc>${xml(absoluteAsset(image))}</image:loc><image:title>${xml(product.name)}</image:title><image:caption>${xml(product.description)}</image:caption></image:image>`).join('');
    return `<url><loc>${SITE_URL}/product/${product.id}/</loc>${images}</url>`;
  }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}${artworkUrls}${originals}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
