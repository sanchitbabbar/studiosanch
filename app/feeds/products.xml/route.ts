import { accessoryProducts } from '../../data/accessories';
import { designs } from '../../data/artworks';
import { absoluteAsset, numericPrice, productAvailability, SITE_URL } from '../../lib/product-seo';
import { artworkPaths, printOfferSummary } from '../../lib/artwork-seo';
export const dynamic = 'force-static';
const xml = (value: string) => value.replace(/[<>&'"]/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' }[char]!));
export function GET() {
  const accessories = accessoryProducts.filter(product => !product.hidden && Number.isFinite(numericPrice(product.price))).map(product => `<item>
    <g:id>${xml(product.id)}</g:id><title>${xml(product.name)}</title><description>${xml([product.description, product.longDescription].filter(Boolean).join(' '))}</description>
    <link>${SITE_URL}/product/${product.id}/</link><g:image_link>${xml(absoluteAsset(product.image))}</g:image_link>
    ${(product.additionalImages || []).slice(0,10).map(image => `<g:additional_image_link>${xml(absoluteAsset(image))}</g:additional_image_link>`).join('')}
    <g:availability>${productAvailability(product).endsWith('OutOfStock') ? 'out_of_stock' : productAvailability(product).endsWith('PreOrder') ? 'preorder' : 'in_stock'}</g:availability>
    <g:price>${numericPrice(product.price).toFixed(2)} EUR</g:price><g:condition>new</g:condition><g:brand>SANCH</g:brand><g:product_type>${xml(product.categoryId)}</g:product_type>
  </item>`).join('');
  const prints = designs.map(work => { const offer = printOfferSummary(work); return `<item>
    <g:id>print-${xml(work.id)}</g:id><title>${xml(work.title)} — Signed fine art print</title><description>${xml(work.descriptionEn)}</description>
    <link>${xml(artworkPaths(work.id).en)}</link><g:image_link>${xml(absoluteAsset(work.displayImage || work.image))}</g:image_link>
    <g:availability>${offer.availability.endsWith('OutOfStock') ? 'out_of_stock' : 'in_stock'}</g:availability><g:price>${offer.lowPrice} EUR</g:price>
    <g:condition>new</g:condition><g:brand>Sanchit Babbar</g:brand><g:product_type>Fine art &gt; Signed limited-edition prints</g:product_type>
  </item>`; }).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss xmlns:g="http://base.google.com/ns/1.0" version="2.0"><channel><title>Studio Sanch</title><link>${SITE_URL}</link><description>Fine art editions and designer products by Sanchit Babbar</description>${accessories}${prints}</channel></rss>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
