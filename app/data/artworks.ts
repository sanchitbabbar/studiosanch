export interface PrintSize {
  id: string;
  dimensions: string;
  price: number;
  recommended: string;
  availability?: 'in-stock' | 'sold-out' | 'limited';
}

export interface PrintQuality {
  id: string;
  name: string;
  description: string;
  priceMultiplier: number;
}

export interface Design {
  id: string;
  title: string;
  descriptionFr: string;
  descriptionEn: string;
  basePrice: number;
  image: string;
  thumbnail?: string;
  displayImage?: string;
  unframedImage?: string;
  colourBranding?: { width: number; height: number; background?: boolean };
  year: string;
  technique: string;
  techniqueEn?: string;
  sizes: PrintSize[];
  qualities: PrintQuality[];
  availablePieces?: number;
}

const printSizes: PrintSize[] = [
  {
    id: 'small',
    dimensions: '50 × 70 cm',
    price: 4850,
    recommended: 'Perfect for intimate spaces and private collections'
  },
  {
    id: 'medium',
    dimensions: '70 × 100 cm',
    price: 8062,
    recommended: 'Ideal for living rooms and galleries'
  },
  {
    id: 'large',
    dimensions: '100 × 140 cm',
    price: 15427,
    recommended: 'Statement piece for grand spaces'
  },
  {
    id: 'grand',
    dimensions: '120 × 160 cm',
    price: 21663,
    recommended: 'Masterpiece scale for luxury residences'
  }
];

const printQualities: PrintQuality[] = [
  {
    id: 'premium',
    name: 'Premium Archival',
    description: 'Museum-quality Hahnemühle Photo Rag 308gsm, 100+ years longevity',
    priceMultiplier: 1
  },
  {
    id: 'platinum',
    name: 'Platinum Edition',
    description: 'Exceptional Hahnemühle German Etching 310gsm, hand-finished with protective coating',
    priceMultiplier: 1.5
  }
];

const catalogueDesigns: Design[] = [
  {
    "id": "leden",
    "title": "L'Éden",
    "descriptionFr": "Au milieu d’un monde en fracture, rien ne parlait au cœur. Par habitude, s'éloignant du tumulte, l'encre s'est déposée sur le papier—pour faire frémir des roses plutôt que des tempêtes.",
    "descriptionEn": "Amidst the fracturing of the world, nothing spoke to the heart. As ever, turning away from the noise, one surrendered ink upon paper—hoping to sough roses, rather than storms.",
    "image": "/images/art-prints/leden.webp",
    "year": "2026",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    "basePrice": 4850,
    "availablePieces": 5,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: 'celle-qui-voit-la-reine',
    title: 'Celle Qui Voit la Reine',
    descriptionFr: "Sans jamais chercher de couronne, elle porte le cœur ouvert de celle qui sait en chacun une reine.",
    descriptionEn: "Without ever seeking a crown, she carries the open heart of one who knows a queen resides in everyone.",
    image: '/images/art-prints/celle-qui-voit-la-reine.webp',
    displayImage: '/images/art-prints/celle-qui-voit-la-reine-display.webp',
    thumbnail: '/images/art-prints/celle-qui-voit-la-reine-thumbnail.webp',
    year: '2026',
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities,
  },
  {
    id: 'la-ou-lon-arrive',
    title: "Là où l'on arrive",
    descriptionFr: "Le cœur savait où commencer, mais ni elle ni moi ne sentions où l'on arriverait. Le reste est au regard.",
    descriptionEn: 'The heart knew where to begin, but neither she nor I sensed where we would arrive. The rest belongs to the viewer.',
    image: '/images/art-prints/la-ou-lon-arrive.webp',
    displayImage: '/images/art-prints/la-ou-lon-arrive-display.webp',
    thumbnail: '/images/art-prints/la-ou-lon-arrive-thumbnail.webp',
    colourBranding: { width: 7442, height: 10524 },
    year: '2026',
    technique: 'Mixed media sur papier',
    techniqueEn: 'Mixed media on paper',
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities,
  },
  {
    id: '1',
    title: "Murmure des Pétales",
    descriptionFr: "Une composition fluide et délicate qui saisit l'essence éphémère des pétales murmurants en mouvement. Les nuances douces et les formes organiques évoquent une atmosphère d'élégance intemporelle où chaque regard découvre une nouvelle impression de sérénité.",
    descriptionEn: "A fluid and delicate composition capturing the ephemeral essence of whispering petals in motion. The soft tones and organic forms create an atmosphere of timeless elegance and serenity.",
    image: "/images/art-prints/murmure-des-petales-final-signed.webp",
    year: "2024",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    // Custom sizes with first size (small) unavailable
    sizes: [
      {
        id: 'xs',
        dimensions: '40 × 60 cm',
        price: 4850,
        recommended: 'Framed in black · 70% UV anti-reflective glass',
        availability: 'in-stock' as const
      },
      { ...printSizes[0], availability: 'sold-out' as const },
      { ...printSizes[1], availability: 'sold-out' as const },
      { ...printSizes[2], availability: 'sold-out' as const },
      { ...printSizes[3], availability: 'sold-out' as const },
    ],
    qualities: printQualities,
    availablePieces: 1,
  },
  {
    id: 'le-songe-oublie',
    displayImage: '/images/art-prints/le-songe-oublie-display.webp',
    title: 'Le songe oublié',
    descriptionFr: "L’encre a laissé naître celle-ci, parce que je n’aimais pas voir un cœur faire des compromis avec son désir de liberté et de création, comme celle qui m’a donné la vie avait dû le faire.",
    descriptionEn: "The ink gave life to this one because I didn’t like seeing her heart compromise its desire for freedom and creativity, much like the one who gave me life had to.",
    image: '/images/art-prints/le-songe-oublie.webp',
    thumbnail: '/images/art-prints/le-songe-oublie-thumbnail-clean.webp',
    year: '2026',
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: 'elle-sait',
    displayImage: '/images/art-prints/elle-sait-display.webp',
    title: 'Elle sait',
    descriptionFr: "Ce creux où sa peau et son intime ne font qu’un.",
    descriptionEn: "That center where her skin and her innermost self are one.",
    image: '/images/art-prints/elle-sait.webp',
    thumbnail: '/images/art-prints/elle-sait-thumbnail-clean.webp',
    year: '2026',
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: "telle-que-mon-coeur-la-voit",
    title: "Telle que mon cœur la voit",
    descriptionFr: "C’est ainsi que je rêvais de la regarder.\n\nLorsque le dernier trait s’est posé, les larmes ont coulé longuement, toutes seules, comme une source qu’on avait longtemps oubliée. Puis, dans le calme qui a suivi, une pensée s’est invitée, légère mais profonde : dans ce grand monde où l’on compte et où l’on bâtit des empires de pierre, de métal et de chiffres, je me demandais si l’on saurait respecter et recueillir la féminité, sans jamais la repousser, l’étouffer, ni la contracter.",
    descriptionEn: "That is how I dreamed of seeing her.\n\nWhen the final stroke settled, the tears flowed on their own, softly and for a long time, like a spring long forgotten. Then, in the quiet that followed, a curiosity arose, light yet profound: in this vast world where empires of stone, metal, and figures are built, I wondered if the hearts within it knew how to respect and gently hold femininity, without pushing, stifling, or contracting her down.",
    image: "/images/art-prints/telle-que-mon-coeur-la-voit.webp",
    displayImage: "/images/art-prints/telle-que-mon-coeur-la-voit-display.webp",
    thumbnail: "/images/art-prints/telle-que-mon-coeur-la-voit-thumbnail.webp",
    year: "2026",
    technique: "Tirage d’art · Dessin à la main",
    techniqueEn: "Fine art print · Hand drawing",
    colourBranding: { width: 6614, height: 9354 },
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities,
  },
  {
    id: 'evanescence',
    displayImage: '/images/art-prints/evanescence-display-branded.webp',
    title: 'Évanescence',
    descriptionFr: "À mesure que se dissipent les voiles du passé et les murmures de l’esprit, elle épouse son origine. Sa sensualité ne doit rien au regard du monde — elle naît au centre de son cœur, telle une clarté nue qui affleure doucement à la surface. Délivrée de tout poids, elle rayonne du dedans, pure et insaisissable.",
    descriptionEn: "As the veils of the past and the murmurs of the mind dissolve, she embraces her origin. Her sensuality owes nothing to the gaze of the world—it is born at the center of her heart, like a bare clarity rising softly to the surface. Freed from all weight, she radiates from within, pure and elusive.",
    image: '/images/art-prints/evanescence.webp',
    thumbnail: '/images/art-prints/evanescence-thumbnail.webp',
    year: '2026',
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: '2',
    title: "La première onde",
    descriptionFr: "Une expression fluide du souffle et du mouvement, où les gestes dansent en harmonie perpétuelle. Cette œuvre capture l'essence du flot continu de la vie, un rythme qui fait écho à la caresse discrète des vagues, au passage éternel du temps, et au pouls de l'existence même. Une ondulation qui résonne avec le battement du cœur, source de tout. Les formes ne s'effacent jamais, mais se transforment sans fin au cours de leur voyage à travers l'espace.",
    descriptionEn: "A flowing expression of breath and movement, where gestures dance in perpetual harmony. This work captures the essence of life's continuous flow, a rhythm mirroring the quiet caress of waves, the eternal passage of time, and the pulse of existence itself. A pulse echoing the very rhythm of the heart, the source of all. The forms never truly end, but transform endlessly on their journey through space.",
    image: "/images/art-prints/la-premiere-onde-signed-v2.webp",
    year: "2024",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    // Custom sizes with third size (large) unavailable
    sizes: [
      {
        id: 'xs',
        dimensions: '40 × 60 cm',
        price: 4850,
        recommended: 'Framed in black · 70% UV anti-reflective glass',
        availability: 'in-stock' as const
      },
      { ...printSizes[0], availability: 'sold-out' as const },
      { ...printSizes[1], availability: 'sold-out' as const },
      { ...printSizes[2], availability: 'sold-out' as const },
      { ...printSizes[3], availability: 'sold-out' as const },
    ],
    qualities: printQualities,
    availablePieces: 1,
  },
  {
    id: 'lecho-de-sanch',
    displayImage: '/images/art-prints/lecho-de-sanch-display.webp',
    title: 'L’écho de Sanch',
    descriptionFr: "Elle, et son cœur — ce confident silencieux qui n’a jamais eu besoin de preuves, parce qu’au fond, il sait toujours.",
    descriptionEn: "She, and her heart—that silent confidant that has never needed proof, because within, it always knows.",
    image: '/images/art-prints/lecho-de-sanch-branded.webp',
    thumbnail: '/images/art-prints/lecho-de-sanch-thumbnail-clean.webp',
    year: '2025',
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: 'locean-de-sanch',
    displayImage: '/images/art-prints/locean-de-sanch-display.webp',
    title: 'Au cœur de son océan',
    descriptionFr: "Au creux de ses horizons s’ouvre une immensité que rien ne saurait contenir. Ses vagues portent l’invisible, de la plus tendre caresse à la plus souveraine des marées. Il connaît le courage des abysses, la grâce des courants, et l’art de se déployer sans jamais perdre son centre. Libre et insondable, il demeure, immuable.",
    descriptionEn: "In the depth of her horizons opens an immensity nothing could ever contain. Its waves carry the unseen, from the quietest caress to the most sovereign of tides. It knows the courage of the depths, the grace of the currents, and the art of unfolding without ever losing its center. Free and unfathomable, it remains, immutable.",
    image: '/images/art-prints/locean-de-sanch.webp',
    thumbnail: '/images/art-prints/locean-de-sanch-thumbnail-clean.webp',
    year: '2026',
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: 'lencre-et-sa-trace',
    title: 'L’encre et sa trace',
    descriptionFr: 'Il vient un moment où le cœur, ayant porté sa langueur bien trop longtemps, ne trouve plus d’espace dans son esseulement, se frayant doucement un chemin à travers les doigts, vers le papier pour y déposer sa trace, telles des gouttes de pluie sur une fenêtre.',
    descriptionEn: 'There comes a time when the heart, having carried its languor for far too long, finds no more room within its space, gently making its way through the fingertips, toward the paper by leaving its trace, like raindrops on a pane.',
    image: '/images/art-prints/lencre-et-sa-trace.webp',
    thumbnail: '/images/art-prints/lencre-et-sa-trace-thumbnail.webp',
    year: '2026',
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: 'instar',
    title: "Instar",
    descriptionEn: "Present now in this moment—breathing, vulnerable, efflorescing like a flower, sharing life... Is what is shared felt deep within, yet what makes a sudden fog appear, luring towards past or future to compare or define? Does yielding to that sway mean crushing the blossoming rose right in front, or admiring a fallen leaf which is not even here? The curiosity in the source remains open, continuing for the feminine to be.",
    descriptionFr: "Présente ici, en cet instant—respirante, vulnérable, s’épanouissant comme une fleur, offrant la vie… Ce qui est partagé est-il ressenti au plus profond, et pourtant, qu’est-ce qui fait apparaître une brume soudaine, attirant vers le passé ou l’avenir pour comparer ou définir ? Glisser dans ce penchant signifie-t-il écraser la rose en fleur juste devant soi, ou admirer une feuille morte qui n’est même pas là ? Demeure au cœur la curiosité ouverte, pour que le féminin continue d’être.",
    image: "/images/art-prints/instar-branded.svg",
    year: "2025",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    sizes: printSizes,
    qualities: printQualities,
    availablePieces: 3,
  },
  {
    "id": "le-sillage-epure",
    "title": "Le Sillage Épuré",
    "descriptionFr": "Le masque tombe, le regard se dénude. Un souffle exhalé jusqu’à l'essence pure, où tout se fond en une seule onde harmonieuse.",
    "descriptionEn": "The mask shed, the gaze bare. Exhaled to absolute essence, forming a cohesive wave.",
    "image": "/images/art-prints/le-sillage-epure.webp",
    "year": "2026",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    "basePrice": 4850,
    "availablePieces": 5,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: "au-fil-de-ses-moi",
    title: "Au fil de ses moi",
    descriptionFr: "Trois ondes d’un même océan, parmi tant d’autres — ce qu’elle a traversé, ce qu’elle habite, ce qu’elle accueille.\nFaçonnée par le temps et les sens, fière de chaque empreinte.",
    descriptionEn: "Three waves of the same ocean, among so many others — what she has moved through, what she inhabits, what she welcomes.\nFormed by time and the senses, proud of every imprint.",
    image: "/images/art-prints/au-fil-de-ses-moi.webp",
    displayImage: "/images/art-prints/au-fil-de-ses-moi-display.webp",
    thumbnail: "/images/art-prints/au-fil-de-ses-moi-thumbnail.webp",
    year: "2026",
    technique: "Tirage d’art · Mixed media sur papier",
    techniqueEn: "Fine art print · Mixed media on paper",
    colourBranding: { width: 10524, height: 7442, background: false },
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities,
  },
  {
    id: 'leffluve',
    title: 'L’Effluve',
    descriptionFr: 'Le Sillage de la sensibilité',
    descriptionEn: 'The whisper of sensitivity',
    image: '/images/art-prints/leffluve.webp',
    year: '2026',
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    availablePieces: 3,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: '4',
    title: "L'Onde Intérieure",
    descriptionFr: "Une onde douce de sensations, où chaque expression s'écoule du cœur avec une aisance délicate. Les émotions se déploient et ondulent — tendres, libérées, révélant la richesse de son monde intérieur. Elle habite pleinement sa sensibilité, s'exprimant librement, sans chercher l'approbation d'autrui. Embrassant sa propre essence, caressant tout ce qu'elle traverse.",
    descriptionEn: "A gentle wave of feeling, where each expression flows from the heart with quiet ease. Emotions unfurl and ripple — tender, liberated, revealing the richness of her inner world. She inhabits her sensitivity fully, expressing herself freely, without seeking approval. Embracing her own essence, caressing all she moves through.",
    image: "/images/art-prints/londe-interieure.jpg",
    year: "2025",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    sizes: [
      {
        id: 'xs',
        dimensions: '40 × 60 cm',
        price: 4850,
        recommended: 'Framed in black · 70% UV anti-reflective glass',
        availability: 'in-stock' as const,
      },
      ...printSizes,
    ],
    qualities: printQualities,
    availablePieces: 3,
  },
  {
    id: "une-ode-silencieuse",
    unframedImage: "/images/art-prints/une-ode-silencieuse-unframed-centered.webp",
    title: "Une ode silencieuse",
    descriptionFr: "L’encre a coulé comme une ode silencieuse à la féminité que je vois si souvent retenue d’occuper pleinement sa juste place — y compris ce qui donne la vie — et à toutes celles qui ont mis de côté leurs propres désirs, leurs rêves et leur sensualité afin que l’ombre d’autrui ne soit jamais dérangée. Un murmure presque naïf : depuis quand la lumière doit se replier sur elle-même, ou un rêve demander la permission de fleurir. Je confie cette œuvre au regard des vies qu’elle croisera, en espérant qu’elle enhardisse la lumière féminine en leur cœur, ainsi que le monde à venir, à rayonner avec courage et grâce sans plier face à ce qui tente de les éteindre.",
    descriptionEn: "Ink drawn as a quiet ode to the femininity I so often see held back from fully occupying its space—including what gives us life—and to all who set aside their own desire, dream, and sensuality so that another’s shadow might never be disturbed. An almost naive murmur: since when must light shrink inward, or a dream ask permission to bloom. I entrust this work to the gaze of the lives it meets, hoping it emboldens the feminine light in their heart, and the world ahead, to radiate in courage and grace without bending to what tries to dim them.",
    image: "/images/art-prints/une-ode-silencieuse.webp",
    displayImage: "/images/art-prints/une-ode-silencieuse-display.webp",
    thumbnail: "/images/art-prints/une-ode-silencieuse-gallery.webp",
    year: "2025",
    technique: "Tirage d’art · Dessin à la main",
    techniqueEn: "Tirage d’art · Dessin à la main",
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities,
  },
  {
    "id": "lombre-de-la-rose",
    "title": "L’Ombre de la Rose",
    "descriptionFr": "Une traversée silencieuse où l'encre cherche la grâce du geste. Même dans l’ombre, le féminin trouve sa lumière. Éclos sous le souffle d'un contour, l'éphémère se dépose au cœur de la matière pour offrir une sérénité intemporelle.",
    "descriptionEn": "A silent journey where ink seeks the grace of gesture. Even in shadow, the feminine finds her light. Unfolding under the breath of a contour, the ephemeral rests within the heart of matter to offer timeless serenity.",
    "image": "/images/art-prints/lombre-de-la-rose.webp",
    "year": "2024",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    "basePrice": 4850,
    "availablePieces": 3,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: '3',
    title: "Pétale de Sanch",
    descriptionFr: "Une expression d'élégance naturelle où les pétales dansent ensemble dans un instant de grâce parfaite. Cette œuvre révèle la beauté intrinsèque des formes organiques qui flottent telles des silhouettes délicates à travers une palette de tons subtils et de traits fluides.",
    descriptionEn: "An expression of natural elegance where petals dance with one another in a moment of perfect grace. This work explores the intrinsic beauty of organic forms as they float like delicate silhouettes through a palette of subtle tones and fluid strokes.",
    image: "/images/art-prints/petale-de-sanch.jpg",
    year: "2024",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    // Custom sizes with first two sizes (small & medium) unavailable
    sizes: [
      {
        id: 'xs',
        dimensions: '40 × 60 cm',
        price: 4850,
        recommended: 'Framed in black · 70% UV anti-reflective glass',
        availability: 'in-stock' as const
      },
      { ...printSizes[0], availability: 'sold-out' as const },
      { ...printSizes[1], availability: 'sold-out' as const },
      { ...printSizes[2], availability: 'sold-out' as const },
      { ...printSizes[3], availability: 'sold-out' as const },
    ],
    qualities: printQualities,
    availablePieces: 1,
  },
  {
    id: '6',
    displayImage: '/images/art-prints/6-display.webp',
    title: "Le Souffle de Sanch",
    descriptionFr: "Avant l'aurore et la tendresse de l'aube — la première onde du cœur à l'inspiration, l'écho à l'expiration. Entre retenir et lâcher prise, masculin ou féminin s'épanouissent au cœur : doux mais ferme, sensible, élégamment neutre. C'est la sensation qui sculpte perception et réaction, jusqu'à l'intimité d'un souffle — le souffle de Sanch.",
    descriptionEn: "Before dawn and in the tenderness of first light — the heart's first breath rises with the inhale, echoing softly with the exhale. Between holding on and letting go, masculine and feminine blossom within the heart: gentle yet firm, sensitive, elegantly neutral. It is sensation that shapes perception and response, leading to the intimacy of a delicate breath — the breath of Sanch.",
    image: "/images/art-prints/le-souffle-de-sanch.jpg",
    year: "2025",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    sizes: [
      {
        id: 'framed-60x80',
        dimensions: '60 × 80 cm',
        price: 7250,
        recommended: 'Framed in black · 70% UV anti-reflective glass',
        availability: 'limited' as const
      },
      ...printSizes,
    ],
    qualities: printQualities,
    availablePieces: 2,
  },
  {
    id: '5',
    displayImage: '/images/art-prints/5-display.webp',
    title: "The Silent Secret",
    descriptionFr: "Un secret silencieux qui raconte, sans mot, la grâce et la délicatesse de celle qui la porte.",
    descriptionEn: "A whispered secret that reveals, without words, the elegance and the sensitivity of the one who treads in it.",
    image: "/images/art-prints/le-secret-silencieux.jpg",
    year: "2024",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    // Custom sizes with first size (small) unavailable
    sizes: [
      {
        ...printSizes[0], // small
        availability: 'sold-out'
      },
      printSizes[1], // medium
      printSizes[2], // large
      printSizes[3], // grand
    ],
    qualities: printQualities,
    availablePieces: 2,
  },
  {
    id: 'celle-qui-est',
    displayImage: '/images/art-prints/celle-qui-est-display.webp',
    title: 'Celle Qui Est',
    descriptionFr: "À l’aube de son éclosion, elle demeure à l’origine silencieuse de tout ce qui révèle le cœur.",
    descriptionEn: "At the dawn of her emergence, she remains at the quiet origin of all that reveals the heart.",
    image: '/images/art-prints/celle-qui-est.webp',
    thumbnail: '/images/art-prints/celle-qui-est-thumbnail-clean.webp',
    year: '2026',
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: '7',
    title: "Celle qui se connaît",
    descriptionFr: "Au creux d'elle-même, elle vit. Elle ne cherche pas de miroir, car son reflet est le vent, le soleil qui caresse les collines de son corps. Elle est la source, celle qui se nourrit de sa propre lumière, et son cœur, une fleur sauvage, s'ouvre sans bruit, sans attente, juste l'éclat pur de l'existence. Elle est un secret susurré par l'écho de ses propres sensations, celle qui se connaît.",
    descriptionEn: "Within her very heart, she lives an honest life. No looking glass she seeks, for her true visage is the very wind, the sun that does but kiss the gentle curves of her own form. She is the spring, the one who is nourished from her own inner light. And her heart, a wild bloom, does open, free of clamor or of need, a simple, pure, and glorious flash of being. She is a secret, whispered by the echo of her own body's softest voices, the one who knows herself.",
    image: "/images/art-prints/celle-qui-se-connait-final.webp",
    year: "2025",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    // Custom sizes with first size (small) unavailable
    sizes: [
      {
        ...printSizes[0], // small
        availability: 'sold-out'
      },
      printSizes[1], // medium
      printSizes[2], // large
      printSizes[3], // grand
    ],
    qualities: printQualities,
    availablePieces: 2,
  },
  {
    id: '8',
    title: "Deepa",
    descriptionEn: "Deepa comes from the Sanskrit word Diˉˉpa, meaning \"lamp,\" \"light,\" or \"radiance.\" More profoundly, it carries the name of the quiet strength—the very source of light—who kindled me into this world, gifting me the chance to embrace the sheer wonder of existence. For me, this artwork offers a glimpse of the fact that there is nothing more illuminating than the authentic light and blossoming of the feminine that comes entirely from the inside. This radiance—the true warmth, strength, and beauty of a human—is a self-sustaining source, never granted or defined by external forces.",
    descriptionFr: "Deepa vient du mot sanskrit Dipa, qui signifie « lampe », « lumière », ou « éclat ». C'est aussi le nom d'une force douce et courageuse — celle qui m'a allumé au monde, offrant la chance d'en goûter la beauté. Pour moi, cette œuvre évoque une vérité simple : rien n'éclaire plus que la lumière authentique, celle qui naît du cœur même du féminin. Cette clarté — chaleur, force et beauté d'un être humain — brille d'elle-même, sans jamais dépendre de ce qui vient de l'extérieur.",
    image: "/images/art-prints/Deepa.webp",
    year: "2025",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    sizes: printSizes,
    qualities: printQualities,
    availablePieces: 4,
  },
  {
    id: '9',
    title: "Le Regard Du Cœur",
    descriptionEn: "This work is an expression of the anchored and centered gaze that emerges directly from one's own loving heart. It is the natural result of being profoundly connected to this inner core. This connection instantly aligns the human living within their body, allowing them to flow through the world without a trace of doubt. Their certainty is not derived from external validation, but rather from the unwavering awareness of their own worth, which enables them to be fully and confidently connected to the world around them.",
    descriptionFr: "Cette œuvre est l'expression du regard—stable et compatissant—qui émerge directement du propre cœur aimant d'une personne. C'est le résultat naturel d'être profondément connectée à cette source intérieure. Cette connexion aligne instantanément la personne vivant dans son corps, lui permettant d'évoluer dans le monde sans aucun doute. Sa certitude ne provient pas d'une validation externe, mais de la connaissance inébranlable de sa propre valeur, ce qui lui permet d'être pleinement et en toute confiance reliée au monde qui l'entoure.",
    image: "/images/art-prints/le-regard-du-coeur.webp",
    year: "2025",
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: 4850,
    sizes: [
      {
        id: 'xs',
        dimensions: '40 × 60 cm',
        price: 4850,
        recommended: 'Framed in black · 70% UV anti-reflective glass',
        availability: 'in-stock' as const,
      },
      ...printSizes,
    ],
    qualities: printQualities,
    availablePieces: 4,
  },
  {
    id: 'deesse-suave',
    displayImage: '/images/art-prints/deesse-suave-display.webp',
    title: 'Déesse suave',
    descriptionFr: "Son élan se devine à peine, comme le souffle d’une étoffe sur la peau. Elle sait sa lumière, autant qu’elle révère celle des autres.",
    descriptionEn: "Her pulse is barely sensed, like the breath of fabric against her skin. She knows her light, just as she reveres that of others.",
    image: '/images/art-prints/deesse-suave.webp',
    thumbnail: '/images/art-prints/deesse-suave-thumbnail.webp',
    year: '2026',
    technique: 'Tirage d’art · Dessin à la main',
    techniqueEn: 'Tirage d’art · Dessin à la main',
    basePrice: printSizes[0].price,
    availablePieces: 5,
    sizes: printSizes,
    qualities: printQualities
  },
  {
    id: "insolence-divine",
    title: "Insolence Divine",
    descriptionFr: "",
    descriptionEn: "",
    image: "/images/art-prints/insolence-divine.webp",
    displayImage: "/images/art-prints/insolence-divine-display.webp",
    thumbnail: "/images/art-prints/insolence-divine-thumbnail.webp",
    year: "2026",
    technique: "Mixed media sur papier",
    techniqueEn: "Mixed media on paper",
    basePrice: printSizes[0].price, availablePieces: 5, sizes: printSizes, qualities: printQualities,
  },
];

// Keep every existing size, price and framed availability intact.
export const designs: Design[] = catalogueDesigns.map((design) => {
  const hasFramedEdition = design.sizes.some((size) => size.recommended.startsWith('Framed'));
  const printOnly: PrintSize = {
    id: 'print-40x60',
    dimensions: '40 × 60 cm',
    price: 4475,
    recommended: 'Distinctive presence',
    availability: hasFramedEdition ? 'sold-out' : 'in-stock',
  };
  return {
    ...design,
    basePrice: hasFramedEdition ? design.basePrice : printOnly.price,
    sizes: [printOnly, ...design.sizes],
  };
});
