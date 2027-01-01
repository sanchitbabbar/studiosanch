import { designs } from '../data/artworks';
export const artworkOrigin = 'https://studiosanch.com';
export function artworkPaths(id: string) {
  return { en: `${artworkOrigin}/artworks/${id}/`, fr: `${artworkOrigin}/fr/oeuvres-d-art/${id}/` };
}
export function artworkMetadata(id: string, language: 'en' | 'fr') {
  const work = designs.find((item) => item.id === id)!;
  const workTitle = work.title;
  const paths = artworkPaths(id), description = language === 'fr' ? work.descriptionFr : work.descriptionEn;
  const title = `${workTitle} — ${language === 'fr' ? 'Art et poésie, éditions signées' : 'Art, poetry and signed editions'} | Sanchit Babbar`;
  return { title: { absolute: title }, description,
    alternates: { canonical: paths[language], languages: { en: paths.en, fr: paths.fr, 'x-default': paths.en } },
    openGraph: { title, description, url: paths[language], type: 'website' as const, locale: language === 'fr' ? 'fr_FR' : 'en_US', images: [{ url: new URL(work.image, artworkOrigin).href, alt: workTitle }] },
    twitter: { card: 'summary_large_image' as const, title, description, images: [new URL(work.image, artworkOrigin).href] },
  };
}
export function artworkSchema(id: string, language: 'en' | 'fr') {
  const work = designs.find((item) => item.id === id)!;
  const workTitle = work.title;
  const url = artworkPaths(id)[language];
  const artwork = { '@context': 'https://schema.org', '@type': 'VisualArtwork', '@id': `${url}#artwork`, url,
    name: workTitle, description: language === 'fr' ? work.descriptionFr : work.descriptionEn,
    ...(work.techniqueEn ? { artMedium: language === 'fr' ? work.technique : work.techniqueEn } : {}),
    image: new URL(work.image, artworkOrigin).href, dateCreated: work.year, inLanguage: language,
    creator: { '@type': 'Person', '@id': 'https://sanchitbabbar.com/#person', name: 'Sanchit Babbar', url: 'https://sanchitbabbar.com/' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
  return { '@context': 'https://schema.org', '@graph': [artwork, artworkProductSchema(id, language), { '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`, itemListElement: [
    { '@type': 'ListItem', position: 1, name: artworkOrigin.includes('studiosanch') ? 'Studio Sanch' : 'Sanchit Babbar', item: `${artworkOrigin}/` },
    { '@type': 'ListItem', position: 2, name: language === 'fr' ? 'Œuvres d’art' : 'Artworks', item: `${artworkOrigin}/artworks/` },
    { '@type': 'ListItem', position: 3, name: work.title, item: url },
  ] }] };
}

// Prices and availability come from the same catalogue used by the visible size selector.
export function printOfferSummary(work: typeof designs[number]) {
  const available = work.sizes.filter(size => size.availability !== 'sold-out');
  const sizes = available.length ? available : work.sizes;
  const multipliers = work.qualities.length ? work.qualities.map(quality => quality.priceMultiplier) : [1];
  const prices = sizes.flatMap(size => multipliers.map(multiplier => size.price * multiplier)).filter(Number.isFinite);
  return { lowPrice: Math.min(...prices).toFixed(2), highPrice: Math.max(...prices).toFixed(2), offerCount: prices.length,
    availability: work.availablePieces === 0 || !available.length ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock' };
}
export function artworkProductSchema(id: string, language: 'en' | 'fr') {
  const work = designs.find(item => item.id === id)!;
  const url = artworkPaths(id)[language];
  return { '@type': 'Product', '@id': `${url}#print`, name: work.title,
    description: language === 'fr' ? work.descriptionFr : work.descriptionEn, url, sku: `print-${id}`, category: 'Signed limited-edition fine art prints',
    image: new URL(work.displayImage || work.image, artworkOrigin).href,
    brand: { '@type': 'Brand', name: 'Sanchit Babbar' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    offers: { '@type': 'AggregateOffer', url, priceCurrency: 'EUR', ...printOfferSummary(work),
      seller: { '@type': 'Organization', '@id': 'https://studiosanch.com/#organization', name: 'Studio Sanch', url: 'https://studiosanch.com/' } },
    additionalProperty: [{ '@type': 'PropertyValue', name: 'Available sizes', value: work.sizes.filter(size => size.availability !== 'sold-out').map(size => size.dimensions).join(' · ') }],
  };
}
