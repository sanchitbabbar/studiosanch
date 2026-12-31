'use client';

import ArtworksBoutiquePanel from './ArtworksBoutiquePanel';
import ColourArtworkImage from './ColourArtworkImage';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { designs, type Design, type PrintSize, type PrintQuality } from '../data/artworks';
import SiteFooter from './site/SiteFooter';
import { useLanguage } from '../context/LanguageContext';

interface DesignGalleryProps {
  isOpen: boolean;
  onClose: () => void;
  initialDesignId?: string;
  initialLanguage?: 'en' | 'fr';
}

function artworkTitle(design: Design, _language: string) {
  return design.title;
}

function ArtworkViews({ design, language }: { design: Design; language: string }) {
  const [framed, setFramed] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const fr = language === 'fr';
  return (
    <div style={{ position: 'relative', overflow: 'hidden', height: '100%', display: 'grid', gridTemplateRows: 'minmax(0, 1fr) 44px', backgroundColor: framed ? '#fff' : '#000' }}>
      <div style={{ position: 'relative', minHeight: 0 }}>
      <motion.div
        className="absolute inset-0 flex"
        animate={{ x: framed ? '-100%' : '0%' }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative h-full w-full shrink-0">
          {design.id !== 'une-ode-silencieuse' && (
          <Image src={design.unframedImage ?? design.thumbnail ?? design.image} alt="" aria-hidden="true" fill sizes="(max-width: 768px) 95vw, 50vw" className="object-contain" />
          )}
          {design.colourBranding ? (
            <ColourArtworkImage src={design.displayImage ?? design.image} alt={artworkTitle(design, language)} dimensions={design.colourBranding} className="absolute inset-0 h-full w-full" style={{ opacity: imageReady ? 1 : 0 }} onLoad={() => setImageReady(true)} fallbackSrc={design.image} />
          ) : (
            <Image src={design.unframedImage ?? design.displayImage ?? design.image} alt={artworkTitle(design, language)} fill sizes="(max-width: 768px) 95vw, 50vw" className="object-contain" style={{ opacity: imageReady ? 1 : 0 }} onLoad={() => setImageReady(true)} onError={event => { event.currentTarget.src = design.image; setImageReady(true); }} priority />
          )}
        </div>
        <div
          className="relative flex h-full w-full shrink-0 items-center justify-center p-10 md:p-16"
          style={{
            background: 'transparent',
          }}
        >

          {design.colourBranding ? (
            <ColourArtworkImage
              src={design.displayImage ?? design.image}
              alt={`${artworkTitle(design, language)} — ${fr ? 'vue encadrée' : 'framed view'}`}
              dimensions={design.colourBranding}
              className="relative block border-[4px] md:border-[8px] border-solid border-[#171717]"
              style={{ width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: '100%', boxSizing: 'border-box', backgroundColor: '#171717', boxShadow: '-18px 24px 28px rgba(0,0,0,.28), -5px 8px 12px rgba(0,0,0,.12), 0 0 0 1px #303030' }}
            />
          ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={design.displayImage ?? design.image}
            alt={`${artworkTitle(design, language)} — ${fr ? 'vue encadrée' : 'framed view'}`}
            loading="lazy"
            className="relative block border-[4px] md:border-[8px] border-solid border-[#171717]"
            style={{
              width: 'auto',
              height: 'auto',
              maxWidth: '100%',
              maxHeight: '100%',
              boxSizing: 'border-box',
              backgroundColor: '#171717',
              boxShadow: '-18px 24px 28px rgba(0,0,0,.28), -5px 8px 12px rgba(0,0,0,.12), 0 0 0 1px #303030',
            }}
          />
          )}
        </div>
      </motion.div>
      </div>
      <div style={{ position: 'relative', zIndex: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, height: 44 }}>
        {[false, true].map(view => (
          <button
            key={String(view)}
            type="button"
            aria-label={view ? (fr ? 'Voir l’œuvre encadrée' : 'View framed artwork') : (fr ? 'Voir l’œuvre seule' : 'View artwork only')}
            aria-pressed={framed === view}
            onClick={event => { event.stopPropagation(); setFramed(view); }}
            className={`group flex h-5 items-center justify-center px-1 focus-visible:outline focus-visible:outline-1 ${framed ? 'focus-visible:outline-black/60' : 'focus-visible:outline-white/60'}`}
          >
            <span
              className={`block h-px transition-all duration-500 ease-out ${framed === view ? 'w-8' : 'w-4 group-hover:w-6'}`}
              style={{ display: 'block', flexShrink: 0, width: framed === view ? 32 : 16, height: 1, backgroundColor: framed ? (framed === view ? '#222222' : '#898680') : (framed === view ? '#eeeeee' : '#777777') }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function DesignGallery({ isOpen, onClose, initialDesignId, initialLanguage }: DesignGalleryProps) {
  const { language: savedLanguage, setLanguage: saveLanguage } = useLanguage();
  const language = initialLanguage || savedLanguage;
  const setLanguage = (next: string) => {
    if (initialDesignId && initialLanguage) {
      window.location.href = (next === 'fr' ? '/fr/oeuvres-d-art/' : '/artworks/') + initialDesignId + '/';
    } else { saveLanguage(next); }
  };
  const [selectedDesign, setSelectedDesign] = useState<Design | null>(() => designs.find((design) => design.id === initialDesignId) || null);
  const [selectedSize, setSelectedSize] = useState<PrintSize | null>(null);
  const [selectedQuality, setSelectedQuality] = useState<PrintQuality | null>(null);
  const [isCheckout, setIsCheckout] = useState(false);
  const [showArtworkSuccess, setShowArtworkSuccess] = useState(false);
  const [artworkSubmissionError, setArtworkSubmissionError] = useState(false);
  const [activeTab, setActiveTab] = useState<'gallery' | 'about'>('gallery');
  const [returnToPrintNotice, setReturnToPrintNotice] = useState(false);
  const closeGallery = () => {
    if (new URLSearchParams(window.location.search).get('from') === 'fine-art-editions') {
      setReturnToPrintNotice(true);
    } else { onClose(); }
  };


  const calculatePrice = useCallback(() => {
    if (!selectedDesign || !selectedSize || !selectedQuality) return null;
    return selectedSize.price * selectedQuality.priceMultiplier;
  }, [selectedDesign, selectedSize, selectedQuality]);

  const resetSelections = useCallback(() => {
    setSelectedDesign(null);
    setSelectedSize(null);
    setSelectedQuality(null);
    setIsCheckout(false);
  }, []);

  const handleCheckoutSuccess = useCallback((details: any) => {
    // Handle successful payment
    console.log('Payment successful', details);
    resetSelections();
  }, [resetSelections]);

  const handleCheckoutError = useCallback((error: any) => {
    // Handle payment error
    console.error('Payment error', error);
  }, []);



  return (
    <AnimatePresence mode="wait">
      {isOpen && (returnToPrintNotice ? <ArtworksBoutiquePanel language={language} initialPrintNotice galleryHref={'/artworks/'} onBack={onClose} onClose={onClose} /> : <motion.div
        key="gallery"
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] overflow-hidden"
      >
        {/* Backdrop with luxury blur effect */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 bg-black/90 backdrop-blur-sm"
          onClick={closeGallery}
        />

        {/* Main gallery container */}
        <div className="relative h-[100dvh] max-h-[100dvh] flex flex-col overflow-hidden">
          {/* Elegant header with gold accent */}
          <div className="relative border-b border-white/10 z-20">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="px-8 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between"
            >
              <div className="space-y-1 text-center md:text-left mb-4 md:mb-0">
                <h2 className="text-white/90 text-2xl md:text-3xl font-light tracking-[0.1em] mb-1">
                  {language === 'en' ? 'Artworks' : "Œuvres d'art"}
                </h2>
                <div className="flex items-center gap-2">
                  <div className="h-[1px] w-6 bg-white/30"></div>
                  <p className="text-white/60 font-light tracking-wider text-xs uppercase">
                    {language === 'en' ? 'Limited Edition • 5 Pieces' : 'Édition Limitée • 5 Œuvres'}
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-8 items-center">
                <div className="hidden md:flex space-x-6 items-center">
                  {/* Language Switcher */}
                  <div className="flex items-center space-x-3 mr-6 border-r border-white/10 pr-6">
                    <button
                      onClick={() => setLanguage('en')} 
                      className={`text-sm tracking-wide uppercase ${language === 'en' ? 'text-white/90' : 'text-white/40 hover:text-white/60'} transition-colors`}
                    >
                      <div className="flex flex-col items-center">
                        <span>EN</span>
                        {language === 'en' && <div className="h-[1px] w-4 bg-white/60 mt-1"></div>}
                      </div>
                    </button>
                    <div className="text-white/20 text-xs">|</div>
                    <button
                      onClick={() => setLanguage('fr')}
                      className={`text-sm tracking-wide uppercase ${language === 'fr' ? 'text-white/90' : 'text-white/40 hover:text-white/60'} transition-colors`}
                    >
                      <div className="flex flex-col items-center">
                        <span>FR</span>
                        {language === 'fr' && <div className="h-[1px] w-4 bg-white/60 mt-1"></div>}
                      </div>
                    </button>
                  </div>
                  
                  <button 
                    onClick={() => setActiveTab('gallery')}
                    className={`text-sm tracking-wide uppercase ${activeTab === 'gallery' ? 'text-white/90' : 'text-white/40 hover:text-white/60'} transition-colors`}
                  >
                    <div className="flex flex-col items-center">
                      <span>{language === 'en' ? 'Works' : 'Œuvres'}</span>
                      {activeTab === 'gallery' && <div className="h-[1px] w-8 bg-white/60 mt-1"></div>}
                    </div>
                  </button>
                  <button 
                    onClick={() => setActiveTab('about')}
                    className={`text-sm tracking-wide uppercase ${activeTab === 'about' ? 'text-white/90' : 'text-white/40 hover:text-white/60'} transition-colors`}
                  >
                    <div className="flex flex-col items-center">
                      <span>{language === 'en' ? 'About' : 'À Propos'}</span>
                      {activeTab === 'about' && <div className="h-[1px] w-8 bg-white/60 mt-1"></div>}
                    </div>
                  </button>
                </div>
                <button
                  onClick={() => activeTab === 'about' ? setActiveTab('gallery') : closeGallery()}
                  className="text-white/40 hover:text-white/70 transition-colors p-2 border border-white/10 rounded-full"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Mobile navigation - only visible on small screens */}
          <div className="md:hidden px-4 py-4 border-b border-white/10">
            <div className="flex justify-between items-center">
              {/* Mobile language switcher */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setLanguage('en')} 
                  className={`text-sm tracking-wide uppercase ${language === 'en' ? 'text-white/90' : 'text-white/40 hover:text-white/60'} transition-colors`}
                >
                  <div className="flex flex-col items-center">
                    <span>EN</span>
                    {language === 'en' && <div className="h-[1px] w-4 bg-white/60 mt-1"></div>}
                  </div>
                </button>
                <div className="text-white/20 text-xs">|</div>
                <button
                  onClick={() => setLanguage('fr')}
                  className={`text-sm tracking-wide uppercase ${language === 'fr' ? 'text-white/90' : 'text-white/40 hover:text-white/60'} transition-colors`}
                >
                  <div className="flex flex-col items-center">
                    <span>FR</span>
                    {language === 'fr' && <div className="h-[1px] w-4 bg-white/60 mt-1"></div>}
                  </div>
                </button>
              </div>
              
              {/* Mobile tab navigation */}
              <div className="flex space-x-4">
                <button 
                  onClick={() => setActiveTab('gallery')}
                  className={`text-sm tracking-wide uppercase ${activeTab === 'gallery' ? 'text-white/90' : 'text-white/40 hover:text-white/60'} transition-colors`}
                >
                  <div className="flex flex-col items-center">
                    <span>{language === 'en' ? 'Works' : 'Œuvres'}</span>
                    {activeTab === 'gallery' && <div className="h-[1px] w-8 bg-white/60 mt-1"></div>}
                  </div>
                </button>
                <button 
                  onClick={() => setActiveTab('about')}
                  className={`text-sm tracking-wide uppercase ${activeTab === 'about' ? 'text-white/90' : 'text-white/40 hover:text-white/60'} transition-colors`}
                >
                  <div className="flex flex-col items-center">
                    <span>{language === 'en' ? 'About' : 'À Propos'}</span>
                    {activeTab === 'about' && <div className="h-[1px] w-8 bg-white/60 mt-1"></div>}
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Main content area */}
          <div className="min-h-0 flex-1 overflow-y-auto">
            {activeTab === 'gallery' ? (
              <div className="px-4 md:px-8 py-6">
                {/* Gallery grid with elegant spacing and luxury aesthetic */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12 auto-rows-auto max-w-5xl mx-auto">
                  {designs.map((design, index) => (
                    <motion.div
                      key={design.id}
                      initial={{ opacity: 0, y: 40 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + index * 0.1, duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
                      className="group cursor-pointer"
                      onPointerEnter={() => { const image = new window.Image(); image.src = design.displayImage ?? design.image; }}
                      onFocus={() => { const image = new window.Image(); image.src = design.displayImage ?? design.image; }}
                      onTouchStart={() => { const image = new window.Image(); image.src = design.displayImage ?? design.image; }}
                      onClick={() => setSelectedDesign(design)}
                    >
                      <div className="relative aspect-[3/4] overflow-hidden border border-white/5 mb-4 shadow-md shadow-black/40 hover:shadow-lg hover:shadow-black/30 transition-shadow duration-300">
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10" />
                        {design.colourBranding ? (
                          <ColourArtworkImage src={design.thumbnail ?? design.image} alt={artworkTitle(design, language)} dimensions={design.colourBranding} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-105" />
                        ) : (
                        <Image
                          src={design.thumbnail ?? design.image}
                          alt={artworkTitle(design, language)}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          priority={index < 3} // Prioritize first 3 designs
                          loading={index < 3 ? 'eager' : 'lazy'} // Lazy load designs below the fold
                          className={`${['une-ode-silencieuse', 'lecho-de-sanch', 'evanescence', 'elle-sait', 'celle-qui-voit-la-reine'].includes(design.id) ? 'object-contain bg-black' : 'object-cover'} transition-all duration-700 ${design.id === 'le-sillage-epure' ? 'scale-[1.08] group-hover:scale-[1.13]' : ['une-ode-silencieuse', 'lecho-de-sanch', 'evanescence', 'elle-sait', 'celle-qui-voit-la-reine'].includes(design.id) ? '' : 'group-hover:scale-105'} ${design.id === '1' ? 'scale-[1.07]' : ''} ${design.id === 'lencre-et-sa-trace' ? 'origin-bottom-right object-bottom' : ''}`}
                          style={['celle-qui-est', 'le-songe-oublie', 'locean-de-sanch'].includes(design.id) ? {objectPosition: 'bottom', transformOrigin: 'bottom right'} : design.id === '1' ? {objectPosition: 'center'} : {}}
                        />
                        )}
                        <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                          <span className="text-white/80 text-sm tracking-wider">{language === 'en' ? 'Details' : 'Détails'}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-1 px-1">
                        <h3 className="text-white/90 text-lg font-light">{artworkTitle(design, language)}</h3>
                        <div className="flex justify-between items-center">
                          <p className="text-white/40 text-sm">{language === 'en' ? 'Artwork' : 'Œuvre d\'art'}, {design.year}</p>
                          <p className="text-white/70 text-sm">{language === 'en' ? `From €${design.basePrice}` : `À partir de €${design.basePrice}`}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="px-4 md:px-12 py-12 max-w-4xl mx-auto text-center">
                <h3 className="text-white/80 text-xl tracking-wider mb-8 font-light">
                  {language === 'en' ? 'Artistic Approach' : 'Démarche artistique'}
                </h3>
                {language === 'en' ? (
                  <>
                    <p className="text-white/70 leading-relaxed mb-6">
                      Through his art, Sanchit unfurls the dimensions of masculine and feminine beyond social conventions and gender assignments. His work questions identity constructs and the freedom to exist outside societal frameworks. Guided by a vision where the heart takes precedence over labels, he invites us to perceive the world not through rigid cultural filters, but from a space of sensitivity and purity. Inspired by his journey around the globe, he questions how human beings define themselves and interact, proposing an approach where the individual, in their entirety, becomes the expression of a culture in motion.
                    </p>
                    <p className="text-white/70 leading-relaxed mb-6">
                      His creative process relies on the body as the primary medium, a space where masculine and feminine energies intertwine. Classical dance, movement, and the activation of the senses are at the heart of his practice, allowing him to feel, transcribe, and bring his sensations to life. Each gesture, each line drawn on paper becomes an extension of this search for harmony, where visual art and movement blend in the expression of intimacy and sensuality. This exploration enables him to transform his heartfelt expressions into a living work of art in constant evolution.
                    </p>
                    <p className="text-white/70 leading-relaxed mb-8">
                      Through his art, Sanchit invites the audience to move beyond traditional frameworks and reconnect with a more fluid perception of ideologies. He shares a vision where feminine energy, essential to the experience of beauty and sensitivity, transcends gender and cultural expectations. His work encourages seeing bodies not as gendered entities, but as reflections of our own inner perceptions. The viewer is thus led to question their filters, to open themselves to a new reading of the living, and to explore their own capacity to welcome others from a space of heart rather than social conditioning.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-white/70 leading-relaxed mb-6">
                      Sanchit Babbar déploie, à travers son art, les dimensions du masculin et du féminin au-delà des conventions sociales et des assignations de genre. Son travail exalte les constructions identitaires et la liberté d’être en dehors des cadres imposés par la société. Porté par une vision où le cœur prime sur les étiquettes, il invite à percevoir le monde non plus à travers les prismes du conditionnement, mais à partir d’un espace de sensibilité et de grâce. Inspiré par son parcours entre l’Inde et le monde, il expose la manière dont les êtres humains se définissent et interagissent, proposant une approche où l’individu, dans sa totalité, devient l’expression d’une culture en mouvement.
                    </p>
                    <p className="text-white/70 leading-relaxed mb-6">
                      Son processus de création s’appuie sur le corps comme médium principal, un espace où s’entrelacent énergies masculines et féminines. La danse classique, le mouvement et l’activation des sens sont au cœur de sa pratique, lui permettant de ressentir, de transcrire et de donner vie à son ressenti. Chaque geste, chaque trait de crayon sur le papier devient une extension de cette recherche d’harmonie, où l’art visuel et le mouvement dialoguent dans une quête de liberté et d’expression authentique. Cette exploration lui permet de transformer son corps en une œuvre vivante, en constante évolution.
                    </p>
                    <p className="text-white/70 leading-relaxed mb-8">
                      À travers son art, Sanchit invite le public à dépasser les cadres traditionnels et à se reconnecter à une perception plus fluide de l’identité. Il partage une vision où l’énergie féminine, essentielle à l’expérience de la beauté et de la sensibilité, transcende les genres et les attentes culturelles. Son œuvre incite à voir les corps non pas comme des entités genrées, mais comme des reflets de nos propres perceptions intérieures. Le spectateur est ainsi amené à questionner ses filtres, à s’ouvrir à une nouvelle lecture du vivant et à explorer sa propre capacité à accueillir l’autre depuis un espace de cœur plutôt que de conditionnement social.
                    </p>
                  </>
                )}
                
                <div className="h-px w-12 bg-white/30 mx-auto mb-8"></div>
                
                <h3 className="text-white/80 text-xl tracking-wider mb-8 font-light">
                  {language === 'en' ? 'The Collection' : 'La Collection'}
                </h3>
                {language === 'en' ? (
                  <>
                    <p className="text-white/70 leading-relaxed mb-8">
                      Each piece in this exclusive collection is drawn from Sanchit Babbar's original creations. Limited to only 5 copies per design, these art prints are produced on the highest quality papers with archival inks guaranteeing exceptional longevity.
                    </p>
                    <p className="text-white/70 leading-relaxed mb-8">
                      A certificate of authenticity signed by the artist accompanies each print, attesting to its origin and rarity. The works are delivered unframed, allowing you to choose the frame that will best harmonize with your interior.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-white/70 leading-relaxed mb-8">
                      Chaque œuvre de cette collection exclusive est tirée des créations originales de Sanchit Babbar. Limitée à seulement 5 exemplaires par design, ces impressions d'art sont produites sur des papiers de la plus haute qualité avec des encres archivistiques garantissant une longévité exceptionnelle.
                    </p>
                    <p className="text-white/70 leading-relaxed mb-8">
                      Un certificat d'authenticité signé par l'artiste accompagne chaque tirage, attestant de son origine et de sa rareté. Les œuvres sont livrées non encadrées, vous permettant de choisir le cadre qui s'harmonisera le mieux avec votre intérieur.
                    </p>
                  </>
                )}
                <div className="h-px w-12 bg-white/30 mx-auto mb-8"></div>
                <p className="text-white/50 italic">
                  {language === 'en' 
                    ? 'For any questions regarding prints or for a custom order, please contact us directly.'
                    : 'Pour toute question concernant les impressions ou pour une commande personnalisée, veuillez nous contacter directement.'}
                </p>
              </div>
            )}
            <SiteFooter compact />
          </div>
        </div>

        {/* Product Details Modal with luxury aesthetics */}
        <AnimatePresence>
          {selectedDesign && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="fixed inset-0 z-[200] flex items-start md:items-center justify-center overflow-auto pt-0 md:pt-0"
                onClick={(e) => e.target === e.currentTarget && setSelectedDesign(null)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                  className="w-full max-w-5xl bg-black/95 backdrop-blur-sm border border-white/10 mx-4 my-4 md:my-0 overflow-hidden"
                >
                  <div className="relative grid grid-cols-1 md:grid-cols-2 h-full">
                    <button
                      onClick={() => setSelectedDesign(null)}
                      className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors p-2 border border-white/10 rounded-full bg-black/30 backdrop-blur-sm z-20"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                    {/* Left: Image with elegant overlay */}
                    <div className="relative h-[44svh] min-h-[280px] md:min-h-0 md:h-auto">
                      <div className="relative h-full w-full bg-transparent overflow-hidden">
                        <ArtworkViews key={selectedDesign.id} design={selectedDesign} language={language} />
                      </div>
                    </div>

                    {/* Right: Product details with luxury styling */}
                    <div className="p-6 md:p-10 space-y-6 md:space-y-8 overflow-y-auto max-h-[60vh] md:max-h-[90vh]">
                      {/* Product header */}
                      <div className="space-y-4 pb-4 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <div className="h-[1px] w-8 bg-white/60"></div>
                          <h5 className="text-white/80 uppercase tracking-widest text-xs font-light">
                            {language === 'en' ? 'Limited Edition' : 'Édition Limitée'}
                          </h5>
                        </div>
                        <h3 className="text-white/95 text-2xl md:text-3xl font-light tracking-wide">{artworkTitle(selectedDesign, language)}</h3>
                        <p className="text-white/60 tracking-wide leading-relaxed whitespace-pre-line">{language === 'en' ? selectedDesign.descriptionEn : selectedDesign.descriptionFr}</p>
                      </div>

                      {/* Product specs */}
                      <div className="space-y-6">
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div className="space-y-1">
                            <p className="text-white/40 uppercase tracking-wider text-xs">{language === 'en' ? 'Technique' : 'Technique'}</p>
                            <p className="text-white/80">{selectedDesign.techniqueEn ? (language === 'en' ? selectedDesign.techniqueEn : selectedDesign.technique) : (language === 'en' ? 'Tactile Monochromes' : 'Monochrome texturé')}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-white/40 uppercase tracking-wider text-xs">{language === 'en' ? 'Year' : 'Année'}</p>
                            <p className="text-white/80">{selectedDesign.year}</p>
                          </div>
                          <div className="space-y-1">
                            <p className="text-white/40 uppercase tracking-wider text-xs">{language === 'en' ? 'Edition' : 'Édition'}</p>
                            <p className="text-white/80">{language === 'en' ? 'Limited to 5' : 'Limitée à 5'}</p>
                          </div>
                        </div>
                      </div>

                      {/* Size Selection */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="text-white/80 text-xs uppercase tracking-[0.2em]">
                            {language === 'en' ? 'Select Size' : 'Choisir la Taille'}
                          </h4>
                          
                          {/* Limited Edition Status Indicator */}
                          <div className="flex items-center">
                            <div className="h-[3px] w-[3px] rounded-full mr-2 bg-teal-400" />
                            {selectedDesign.availablePieces === 0 ? (
                              <span className="text-[10px] tracking-[0.2em] uppercase font-light text-rose-400/90">
                                {language === 'en' ? 'No longer available' : "N'est plus disponible"}
                              </span>
                            ) : selectedDesign.availablePieces === 1 ? (
                              <span className="text-[10px] tracking-[0.2em] uppercase font-light text-amber-400/90">
                                {language === 'en' ? 'Only one left' : 'Plus qu\'un seul'}
                              </span>
                            ) : (
                              <span className="text-[10px] tracking-[0.2em] uppercase font-light text-teal-400/80">
                                {language === 'en' 
                                  ? `${selectedDesign.availablePieces} of 5 Left`
                                  : `${selectedDesign.availablePieces} sur 5 Restants`}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {selectedDesign.sizes.map((size) => {
                            const isSoldOut = size.availability === 'sold-out' || selectedDesign.availablePieces === 0;
                            return (
                              <button
                                key={size.id}
                                onClick={() => !isSoldOut && setSelectedSize(size)}
                                disabled={isSoldOut}
                                className={`p-4 border ${selectedSize?.id === size.id ? 'border-white/30 bg-black/40' : 'border-white/10'} 
                                  ${isSoldOut ? 'opacity-40 cursor-not-allowed' : 'hover:border-white/30'} transition-all duration-300 text-left flex justify-between`}
                              >
                                <div className="space-y-1">
                                  <div className="flex items-center gap-2">
                                    <span className="text-white/90 font-light">{size.dimensions}</span>
                                    {isSoldOut && (
                                      <span className="text-[10px] tracking-[0.2em] uppercase font-light text-rose-400/90">
                                        {language === 'en' ? 'Unavailable' : 'Indisponible'}
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-white/40 text-xs">
                                    {language === 'en' ? (
                                      size.recommended
                                    ) : (
                                      size.id === 'print-40x60' ? 'Une présence discrète' :
                                      size.id === 'framed-60x80' ? 'Encadrée en noir · verre antireflet UV 70 %' :
                                      size.id === 'xs' ? 'Encadrée en noir · verre antireflet UV 70 %' :
                                      size.id === 'small' ? 'Parfait pour les espaces intimes et collections privées' :
                                      size.id === 'medium' ? 'Idéal pour les salons et galeries' :
                                      size.id === 'large' ? 'Pièce d\'exception pour grands espaces' :
                                      'Format magistral pour résidences de luxe'
                                    )}
                                  </p>
                                </div>
                                <span className="text-white/70 font-light">€{size.price}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Quality Selection */}
                      <div className="space-y-3">
                        <h4 className="text-white/80 text-xs uppercase tracking-[0.2em] mb-3">
                          {language === 'en' ? 'Select Paper Quality' : 'Choisir la Qualité du Papier'}
                        </h4>
                        <div className="grid grid-cols-1 gap-2">
                          {selectedDesign.qualities.map((quality) => (
                            <button
                              key={quality.id}
                              onClick={() => selectedDesign.availablePieces > 0 && setSelectedQuality(quality)}
                              className={`p-4 border ${selectedQuality?.id === quality.id ? 'border-white/30 bg-black/40' : 'border-white/10'} ${selectedDesign.availablePieces > 0 ? 'hover:border-white/30' : 'opacity-40 cursor-not-allowed'} transition-all duration-300 text-left`}
                            >
                              <div className="flex justify-between items-start mb-1">
                                <span className="text-white/90 font-light">{language === 'en' ? quality.name : (quality.id === 'premium' ? 'Premium Archival' : 'Édition Platinum')}</span>
                                <span className="text-white/80 text-xs">
                                  {quality.priceMultiplier > 1 ? `+${(quality.priceMultiplier - 1) * 100}%` : (language === 'en' ? 'Standard' : 'Standard')}
                                </span>
                              </div>
                              <p className="text-white/40 text-xs">
                                {language === 'en' ? 
                                  quality.description : 
                                  (quality.id === 'premium' ? 
                                    'Qualité muséale Hahnemühle Photo Rag 308gsm, longévité de plus de 100 ans' : 
                                    'Exceptionnel Hahnemühle German Etching 310gsm, finition à la main avec revêtement protecteur'
                                  )
                                }
                              </p>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Purchase section */}
                      <div className="pt-6 border-t border-white/10 space-y-6">
                        <div className="flex justify-between items-end">
                          <div>
                            <p className="text-white/40 text-xs uppercase tracking-wider mb-1">
                              {language === 'en' ? 'Total Price' : 'Prix Total'}
                            </p>
                            <p className="text-white text-2xl font-light">
                              {calculatePrice() ? `€${calculatePrice()}` : '—'}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 text-white/40 text-xs">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-9.618 5.04L12 21l9.618-13.016z" />
                            </svg>
                            <span>{language === 'en' ? 'Certificate of authenticity' : "Certificat d'authenticité"}</span>
                          </div>
                        </div>
                        
                        {isCheckout ? (
                          <div className="space-y-6">
                            {showArtworkSuccess ? (
                              <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="py-6 flex flex-col items-center justify-center space-y-4"
                              >
                                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center">
                                  <svg className="w-7 h-7 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M5 13l4 4L19 7" />
                                  </svg>
                                </div>
                                <div className="text-center">
                                  <p className="text-white/80 text-sm tracking-wide font-light">Message sent successfully.</p>
                                  <p className="text-white/50 text-xs mt-1">We will contact you shortly to confirm your purchase.</p>
                                </div>
                              </motion.div>
                            ) : (
                              <form data-sanch-enquiry
                                action="https://formspree.io/f/mrpgkojw"
                                method="POST"
                                onSubmit={(e) => {
                                  e.preventDefault();
                                  setArtworkSubmissionError(false);
                                  const form = e.target as HTMLFormElement;
                                  const formData = new FormData(form);
                                  formData.append('artwork', `${selectedDesign?.title} - ${selectedSize?.dimensions || ''} - ${selectedQuality?.name || ''}`);
                                  formData.append('price', `€${calculatePrice()}`);
                                  formData.append('_subject', `Artwork Purchase Request: ${selectedDesign?.title}`);
                                  const emailValue = formData.get('email');
                                  if (emailValue && !formData.get('_replyto')) {
                                    formData.append('_replyto', emailValue.toString());
                                  }
                                  fetch(form.action, {
                                    method: 'POST',
                                    body: formData,
                                    headers: { Accept: 'application/json' },
                                  })
                                    .then((response) => {
                                      if (!response.ok) throw new Error('Submission failed');
                                      setShowArtworkSuccess(true);
                                      setTimeout(() => {
                                        setIsCheckout(false);
                                        setShowArtworkSuccess(false);
                                      }, 5000);
                                    })
                                    .catch(() => setArtworkSubmissionError(true));
                                }}
                                className="space-y-4"
                              >
                                <div className="space-y-5">
                                  <div className="sanch-enquiry-field flex flex-col border-b border-white/10 px-0 py-3">
                                    <span className="text-white/40 text-xs tracking-[0.2em] mb-2">{language === 'en' ? 'Full Name' : 'Nom Complet'}</span>
                                    <input
                                      type="text"
                                      name="name" placeholder={language === 'fr' ? 'Nom complet' : 'Full Name'}
                                      required
                                      className="text-white/90 text-xs tracking-[0.2em] bg-transparent border-none focus:outline-none w-full mt-1 caret-white"
                                    />
                                  </div>
                                  <div className="sanch-enquiry-field flex flex-col border-b border-white/10 px-0 py-3">
                                    <span className="text-white/40 text-xs tracking-[0.2em] mb-2">{language === 'en' ? 'Email Address' : 'Adresse Email'}</span>
                                    <input
                                      type="email"
                                      name="email" placeholder={language === 'fr' ? 'Adresse e-mail' : 'Email Address'}
                                      required
                                      className="text-white/90 text-xs tracking-[0.2em] bg-transparent border-none focus:outline-none w-full mt-1 caret-white"
                                    />
                                  </div>
                                  <div className="sanch-enquiry-field flex flex-col border-b border-white/10 px-0 py-3">
                                    <span className="text-white/40 text-xs tracking-[0.2em] mb-2">{language === 'en' ? 'Your Message' : 'Votre Message'}</span>
                                    <textarea
                                      name="message" placeholder={language === 'fr' ? 'Votre message' : 'Your Message'}
                                      required
                                      rows={2}
                                      defaultValue={language === 'en' ? `I'm interested in purchasing ${selectedDesign?.title} (${selectedSize?.dimensions || ''}, ${selectedQuality?.name || ''}) — €${calculatePrice()}.` : `Je souhaite acquérir ${selectedDesign?.title} (${selectedSize?.dimensions || ''}, ${selectedQuality?.name || ''}) — €${calculatePrice()}.`}
                                      className="text-white/90 text-xs leading-relaxed tracking-[0.05em] bg-transparent border-none focus:outline-none w-full resize-none mt-1"
                                    />
                                  </div>
                                </div>
                                <button
                                  type="submit"
                                  className="w-full px-4 py-1.5 relative group bg-transparent text-white/80 hover:text-white font-extralight text-[10px] tracking-[0.25em] uppercase transition-all duration-300 overflow-hidden focus:outline-none focus:ring-0 ring-0 no-ring"
                                  style={{ outline: 'none !important', boxShadow: 'none !important' }}
                                >
                                  <span className="relative z-10">{language === 'en' ? 'PLACE YOUR REQUEST' : 'ENVOYER MA DEMANDE'}</span>
                                  <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-transparent" />
                                  <div
                                    className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                    style={{ animation: 'artworkGradientSlide 2s linear infinite' }}
                                  />
                                  <style jsx>{`
                                    @keyframes artworkGradientSlide {
                                      0% { transform: translateX(-100%); }
                                      100% { transform: translateX(100%); }
                                    }
                                  `}</style>
                                </button>
                              </form>
                            )}
                            {artworkSubmissionError && <p role="status" className="text-[10px] text-center text-red-300/80">{language === 'en' ? 'Your request could not be sent. Please contact contact@studiosanch.com.' : 'Votre demande n’a pas pu être envoyée. Contactez contact@studiosanch.com.'}</p>}
                            <button 
                              onClick={() => { setIsCheckout(false); setShowArtworkSuccess(false); }}
                              className="w-full py-2 border border-white/20 text-white/60 hover:text-white hover:border-white/40 text-xs tracking-wider uppercase transition-colors"
                            >
                              {language === 'en' ? 'Back to selection' : 'Retour à la sélection'}
                            </button>
                          </div>
                        ) : (
                          <button
                            onClick={() => setIsCheckout(true)}
                            disabled={!selectedSize || !selectedQuality || selectedDesign.availablePieces === 0}
                            className={`w-full py-4 transition-all duration-300 ${selectedDesign.availablePieces === 0 ? 'bg-white/10 text-rose-400/70 cursor-not-allowed' : selectedSize && selectedQuality ? 'bg-white text-black hover:bg-white/90' : 'bg-white/10 text-white/30 cursor-not-allowed'}`}
                          >
                            <span className="text-sm tracking-[0.2em] uppercase font-light">
                              {selectedDesign.availablePieces === 0 ?
                                (language === 'en' ? 'No longer available' : "N'est plus disponible") :
                                selectedSize && selectedQuality ? 
                                  (language === 'en' ? 'Purchase Print' : 'Acheter le Tirage') : 
                                  (language === 'en' ? 'Select Options Above' : 'Sélectionner les Options')}
                            </span>
                          </button>
                        )}
                        
                        <p className="text-center text-white/40 text-xs">
                          {language === 'en' ? 'Unless specifically stated otherwise, all prints are shipped unframed and include a certificate of authenticity.' : 'Sauf mention contraire, tous les tirages sont livrés sans cadre et accompagnés d\'un certificat d\'authenticité.'}
                        </p>
                        <p className="text-center text-white/40 text-xs mt-1">
                          {language === 'en' ? 'Archival-Grade Framing is available upon request.' : "L'encadrement de qualité musée est disponible sur mesure."}
                        </p>
                        <p className="text-center text-white/40 text-xs mt-3 italic">
                          {language === 'en'
                            ? 'Fine art print: A numbered, limited-edition work, custom-printed, hand-signed, and inscribed with a personalized poetic dedication alongside. Pursuant to Article L.221-28 of the French Consumer Code, this bespoke creation is permanently excluded from the right of withdrawal, exchange, or refund.'
                            : "Tirage d'art : Édition limitée et numérotée, imprimée sur commande, signée à la main et parée d'une dédicace poétique nominative en accompagnement. Conformément à l'article L.221-28 du Code de la consommation, cette œuvre personnalisée est définitivement exclue du droit de rétractation, d'échange ou de remboursement."}
                        </p>
                        <p className="text-center text-white/40 text-xs mt-3 italic">
                          {language === 'en' ? 'Shipments within and outside France will incur additional delivery charges based on current FedEx or UPS rates.' : 'Les expéditions en France et à l’étranger entraînent des frais de livraison supplémentaires selon les tarifs FedEx ou UPS en vigueur.'}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
          )}
        </AnimatePresence>
      </motion.div>)}
    </AnimatePresence>
  );
}
