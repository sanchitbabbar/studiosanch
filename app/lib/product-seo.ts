import type { Metadata } from 'next';
import type { AccessoryProduct } from '../data/accessories';
export const SITE_URL = 'https://studiosanch.com';
const hasFrenchProducts = false;
export const absoluteAsset = (path: string) => new URL(path, SITE_URL).href;
export const numericPrice = (price: string) => Number.parseFloat(price.replace(/[^0-9.,]/g, '').replace(',', '.'));
export const productAvailability = (product: AccessoryProduct) => product.comingSoon || product.stockStatus === 'out-of-stock'
  ? 'https://schema.org/OutOfStock' : product.stockStatus === 'pre-order' ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock';
export const productUrl = (product: AccessoryProduct, language: 'en' | 'fr' = 'en') => `${SITE_URL}${hasFrenchProducts && language === 'fr' ? '/fr' : ''}/product/${product.id}/`;
const productDescription = (product: AccessoryProduct, language: 'en' | 'fr') => [language === 'fr' ? product.descriptionFr || product.description : product.description, language === 'fr' ? product.longDescriptionFr || product.longDescription : product.longDescription].filter(Boolean).join(' ');
export function productMetadata(product: AccessoryProduct, language: 'en' | 'fr' = 'en'): Metadata {
  const name = language === 'fr' ? product.nameFr || product.name : product.name;
  const title = `${name} | SANCH`;
  const description = productDescription(product, language);
  const url = productUrl(product, language);
  return { title: { absolute: title }, description,
    ...(product.hidden || !Number.isFinite(numericPrice(product.price)) ? { robots: { index: false, follow: true, googleBot: { index: false, follow: true } } } : {}),
    alternates: { canonical: url, ...(hasFrenchProducts ? { languages: { en: productUrl(product), fr: productUrl(product, 'fr'), 'x-default': productUrl(product) } } : {}) },
    openGraph: { title, description, url, type: 'website', locale: language === 'fr' ? 'fr_FR' : 'en_GB', images: [{ url: absoluteAsset(product.image), alt: name }] },
    twitter: { card: 'summary_large_image', title, description, images: [absoluteAsset(product.image)] },
  };
}
export function productJsonLd(product: AccessoryProduct, language: 'en' | 'fr' = 'en') {
  const url = productUrl(product, language), price = numericPrice(product.price);
  const name = language === 'fr' ? product.nameFr || product.name : product.name;
  const features = language === 'fr' ? product.featuresFr || product.features : product.features;
  return { '@context': 'https://schema.org', '@type': 'Product', '@id': `${url}#product`, name,
    description: productDescription(product, language), url, sku: product.id,
    category: product.id === 'artbook-main' ? 'Art books' : product.id === 'velour-fur-scarf' ? 'Designer scarves' : product.categoryId,
    brand: { '@type': 'Brand', '@id': 'https://studiosanch.com/#brand', name: 'SANCH' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: [product.image, ...(product.additionalImages ?? [])].map((path, index) => ({ '@type': 'ImageObject', url: absoluteAsset(path), contentUrl: absoluteAsset(path), representativeOfPage: index === 0, creditText: 'Sanchit Babbar', creator: { '@type': 'Person', '@id': 'https://sanchitbabbar.com/#person', name: 'Sanchit Babbar' } })),
    ...(features?.length ? { additionalProperty: features.map(value => ({ '@type': 'PropertyValue', name: 'Feature', value })) } : {}),
    ...(Number.isFinite(price) ? { offers: { '@type': 'Offer', url, priceCurrency: 'EUR', price: price.toFixed(2), availability: productAvailability(product), itemCondition: 'https://schema.org/NewCondition', seller: { '@type': 'Organization', '@id': 'https://studiosanch.com/#organization', name: 'Studio Sanch', url: 'https://studiosanch.com/' } } } : {}),
  };
}
export function productBreadcrumbs(product: AccessoryProduct, language: 'en' | 'fr' = 'en') {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: language === 'fr' ? 'Accueil' : 'Home', item: `${SITE_URL}/` },
    { '@type': 'ListItem', position: 2, name: 'Collections', item: `${SITE_URL}/boutique/` },
    { '@type': 'ListItem', position: 3, name: language === 'fr' ? product.nameFr || product.name : product.name, item: productUrl(product, language) },
  ] };
}
