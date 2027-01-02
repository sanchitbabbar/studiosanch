import type { Metadata } from 'next';
import { originalArtworks } from '../data/originalArtworks';
const origin = 'https://studiosanch.com';
export const originalSlugs = ['celle-qui-se-connait', 'deepa', 'instar', 'murmure-des-petales', 'la-premiere-onde', 'la-ou-lon-arrive', 'au-fil-de-ses-moi', 'lombre-de-la-rose', 'deesse-suave', 'au-coeur-de-son-ocean', 'le-songe-oublie', 'londe-interieure', 'leden', 'celle-qui-est', 'insolence-divine'];
export function originalPaths(index: number) { return { en: `${origin}/originals/${originalSlugs[index]}/`, fr: `${origin}/fr/originals/${originalSlugs[index]}/` }; }
export function originalMetadata(index: number, language: 'en' | 'fr'): Metadata {
  const work = originalArtworks[index], french = language === 'fr', paths = originalPaths(index);
  const title = `${work.title} — ${french ? 'Œuvre originale' : 'Original artwork'} | Sanchit Babbar`;
  const description = `${work.title}, ${work.year}. ${work.dimensions}. ${french ? work.descriptionFr : work.descriptionEn}`;
  return { title: { absolute: title }, description,
    alternates: { canonical: paths[language], languages: { ...paths, 'x-default': paths.en } },
    openGraph: { title, description, url: paths[language], type: 'website', locale: french ? 'fr_FR' : 'en_GB', images: [{ url: new URL(work.image, origin).href, alt: work.title }] },
    twitter: { card: 'summary_large_image', title, description, images: [new URL(work.image, origin).href] },
  };
}
export function originalSchema(index: number, language: 'en' | 'fr') {
  const work = originalArtworks[index], url = originalPaths(index)[language];
  // The starting acquisition proposal is not a fixed retail price: never turn it into an Offer.
  return { '@context': 'https://schema.org', '@type': 'VisualArtwork', '@id': `${url}#original`, url,
    name: work.title, description: `${language === 'fr' ? work.descriptionFr : work.descriptionEn} (${work.dimensions})`, dateCreated: work.year, inLanguage: language,
    artMedium: 'technique' in work ? language === 'fr' ? work.technique : work.techniqueEn : language === 'fr' ? 'Encre sur papier' : 'Ink on paper',
    image: new URL(work.image, origin).href,
    creator: { '@type': 'Person', '@id': 'https://sanchitbabbar.com/#person', name: 'Sanchit Babbar', url: 'https://sanchitbabbar.com/' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
}

export const originalCollectionPaths = { en: `${origin}/originals/`, fr: `${origin}/fr/originals/` };
export function originalCollectionMetadata(language: 'en' | 'fr'): Metadata {
  const french = language === 'fr', url = originalCollectionPaths[language];
  const title = `${french ? 'Œuvres originales' : 'Original works'} | ${origin.includes('studiosanch') ? 'Studio Sanch' : 'Sanchit Babbar'}`;
  const description = french ? 'Les œuvres originales de Sanchit Babbar. Découvrez les œuvres et leurs propositions d’acquisition.' : 'Original artworks by Sanchit Babbar. Explore the works and their acquisition proposals.';
  return { title: { absolute: title }, description, alternates: { canonical: url, languages: { ...originalCollectionPaths, 'x-default': originalCollectionPaths.en } }, openGraph: { title, description, url, type: 'website', images: [{ url: new URL(originalArtworks[0].image, origin).href, alt: originalArtworks[0].title }] }, twitter: { card: 'summary_large_image', title, description } };
}
export function originalCollectionSchema(language: 'en' | 'fr') {
  const url = originalCollectionPaths[language];
  return { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${url}#collection`, url, name: language === 'fr' ? 'Œuvres originales' : 'Original works', inLanguage: language,
    mainEntity: { '@type': 'ItemList', itemListElement: originalArtworks.map((work, index) => ({ work, index })).sort((a,b) => a.work.minimumProposal-b.work.minimumProposal).map(({work,index}, position) => ({ '@type': 'ListItem', position: position+1, name: work.title, url: originalPaths(index)[language] })) } };
}
