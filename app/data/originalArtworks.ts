import { designs } from './artworks';

// Originals are deliberately separate from the fine-art print catalogue.
const murmure = designs.find(item => item.title === 'Murmure des Pétales')!;

const premiere = designs.find(item => item.title === 'La première onde')!;

const arrive = designs.find(item => item.id === 'la-ou-lon-arrive')!;

const auFil = designs.find(item => item.id === 'au-fil-de-ses-moi')!;

const rose = designs.find(item => item.id === 'lombre-de-la-rose')!;

const deesse = designs.find(item => item.id === 'deesse-suave')!;
const ocean = designs.find(item => item.id === 'locean-de-sanch')!;

const songe = designs.find(item => item.id === 'le-songe-oublie')!;
const onde = designs.find(item => item.id === '4')!;

const eden = designs.find(item => item.id === 'leden')!;

const celleQuiEst = designs.find(item => item.id === 'celle-qui-est')!;

const insolence = designs.find(item => item.id === 'insolence-divine')!;

export const originalArtworks = [
  ...['Celle qui se connaît', 'Deepa'].map(title => {
    const artwork = designs.find(item => item.title === title)!;
    return { minimumProposal: title === 'Celle qui se connaît' ? 1600000 : 1000000, dimensions: '50 × 32.5 cm', title: artwork.title, year: artwork.year, descriptionEn: artwork.descriptionEn, descriptionFr: artwork.descriptionFr, image: title === 'Deepa' ? '/images/auctions/deepa-original.webp' : '/images/auctions/celle-qui-se-connait-original.webp' };
  }),
  {"minimumProposal": 1000000, "dimensions": "28 × 21.5 cm", "title": "Instar", "year": "2025", "descriptionEn": "Present now in this moment—breathing, vulnerable, efflorescing like a flower, sharing life... Is what is shared felt deep within, yet what makes a sudden fog appear, luring towards past or future to compare or define? Does yielding to that sway mean crushing the blossoming rose right in front, or admiring a fallen leaf which is not even here? The curiosity in the source remains open, continuing for the feminine to be.", "descriptionFr": "Présente ici, en cet instant—respirante, vulnérable, s’épanouissant comme une fleur, offrant la vie… Ce qui est partagé est-il ressenti au plus profond, et pourtant, qu’est-ce qui fait apparaître une brume soudaine, attirant vers le passé ou l’avenir pour comparer ou définir ? Glisser dans ce penchant signifie-t-il écraser la rose en fleur juste devant soi, ou admirer une feuille morte qui n’est même pas là ? Demeure au cœur la curiosité ouverte, pour que le féminin continue d’être.", "image": "/images/auctions/instar-original.webp"},
  {
    title: murmure.title,
    year: '2024',
    descriptionEn: murmure.descriptionEn,
    descriptionFr: murmure.descriptionFr,
    image: '/images/auctions/murmure-des-petales-original.webp?v=f8351c417791',
    minimumProposal: 1600000,
    dimensions: '28 × 21.5 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
  {
    title: premiere.title,
    year: premiere.year,
    descriptionEn: premiere.descriptionEn,
    descriptionFr: premiere.descriptionFr,
    image: '/images/auctions/la-premiere-onde-original.webp',
    minimumProposal: 1600000,
    dimensions: '28 × 21.5 cm',
  },
  {
    title: arrive.title, year: arrive.year,
    descriptionEn: arrive.descriptionEn, descriptionFr: arrive.descriptionFr,
    image: '/images/art-prints/la-ou-lon-arrive-display.webp',
    minimumProposal: 1600000, dimensions: '42 × 59.4 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
  {
    title: auFil.title, year: auFil.year,
    descriptionEn: auFil.descriptionEn, descriptionFr: auFil.descriptionFr,
    image: '/images/art-prints/au-fil-de-ses-moi-display.webp',
    minimumProposal: 260000, dimensions: '59.4 × 42 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
  {
    title: rose.title, year: rose.year,
    descriptionEn: rose.descriptionEn, descriptionFr: rose.descriptionFr,
    image: '/images/auctions/lombre-de-la-rose-original-no-logo.webp',
    previewImage: '/images/auctions/lombre-de-la-rose-preview-no-logo.webp',
    minimumProposal: 20000, dimensions: '28 × 21.5 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
  {
    title: deesse.title, year: '2026',
    descriptionEn: deesse.descriptionEn, descriptionFr: deesse.descriptionFr,
    image: '/images/auctions/deesse-suave-original-no-logo.webp',
    previewImage: '/images/auctions/deesse-suave-preview-no-logo.webp',
    minimumProposal: 60000, dimensions: '42 × 59.4 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
  {
    title: ocean.title, year: '2026',
    descriptionEn: ocean.descriptionEn, descriptionFr: ocean.descriptionFr,
    image: '/images/auctions/au-coeur-de-son-ocean-original-no-logo.webp',
    previewImage: '/images/auctions/au-coeur-de-son-ocean-preview-no-logo.webp',
    minimumProposal: 300000, dimensions: '42 × 59.4 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
  {
    title: songe.title, year: songe.year,
    descriptionEn: songe.descriptionEn, descriptionFr: songe.descriptionFr,
    image: '/images/auctions/le-songe-oublie-original-no-logo.webp',
    previewImage: '/images/auctions/le-songe-oublie-preview-no-logo.webp',
    minimumProposal: 300000, dimensions: '28 × 21.5 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
  {
    title: onde.title, year: onde.year,
    descriptionEn: onde.descriptionEn, descriptionFr: onde.descriptionFr,
    image: '/images/auctions/londe-interieure-original-no-logo.webp',
    previewImage: '/images/auctions/londe-interieure-preview-no-logo.webp',
    minimumProposal: 40000, dimensions: '28 × 21.5 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
  {
    title: eden.title, year: eden.year,
    descriptionEn: eden.descriptionEn, descriptionFr: eden.descriptionFr,
    image: '/images/auctions/leden-original-no-logo.webp',
    previewImage: '/images/auctions/leden-preview-no-logo.webp',
    minimumProposal: 1600000, dimensions: '28 × 21.5 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
  {
    title: celleQuiEst.title, year: celleQuiEst.year,
    descriptionEn: celleQuiEst.descriptionEn, descriptionFr: celleQuiEst.descriptionFr,
    image: '/images/auctions/celle-qui-est-original-no-logo.webp',
    previewImage: '/images/auctions/celle-qui-est-preview-no-logo.webp',
    minimumProposal: 80000, dimensions: '42 × 59.4 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
  {
    title: insolence.title, year: insolence.year,
    descriptionEn: insolence.descriptionEn, descriptionFr: insolence.descriptionFr,
    image: '/images/auctions/insolence-divine-original-no-logo.webp',
    previewImage: '/images/auctions/insolence-divine-preview-no-logo.webp',
    minimumProposal: 450000, dimensions: '42 × 59.4 cm',
    technique: 'Mixed media sur papier', techniqueEn: 'Mixed media on paper',
  },
];
