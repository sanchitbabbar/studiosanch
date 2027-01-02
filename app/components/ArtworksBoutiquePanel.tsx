'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { originalArtworks as acquisitionArtworks } from '../data/originalArtworks';
import AuctionInterestForm from './AuctionInterestForm';
import AcquisitionInvitations from './AcquisitionInvitations';
import OriginalArtworkImage, { warmOriginalImage } from './OriginalArtworkImage';
import FramingPreview from './FramingPreview';
import styles from './ArtworksBoutiquePanel.module.css';

const originalArtworkSlugs = ['celle-qui-se-connait', 'deepa', 'instar', 'murmure-des-petales', 'la-premiere-onde', 'la-ou-lon-arrive', 'au-fil-de-ses-moi', 'lombre-de-la-rose', 'deesse-suave', 'au-coeur-de-son-ocean', 'le-songe-oublie', 'londe-interieure', 'leden', 'celle-qui-est', 'insolence-divine'];



const originalSelectionOrder = acquisitionArtworks.map((artwork, index) => ({ artwork, index })).sort((a, b) => a.artwork.minimumProposal - b.artwork.minimumProposal);

function originalPreview(index: number): string {
  const artwork = acquisitionArtworks[index];
  return ('previewImage' in artwork && artwork.previewImage) || `/images/auctions/${originalArtworkSlugs[index]}-preview.webp`;
}

function warmOriginalPreviews() {
  acquisitionArtworks.forEach((_, index) => warmOriginalImage(originalPreview(index)));
  warmOriginalImage(originalSelectionOrder[0].artwork.image);
}

interface Props {
  language: string;
  galleryHref: string;
  initialAuction?: boolean;
  initialOriginalsList?: boolean;
  initialArtwork?: number;
  initialPrintNotice?: boolean;
  onBack: () => void;
  onClose: () => void;
}

export default function ArtworksBoutiquePanel({ language, galleryHref, initialAuction = false, initialOriginalsList = false, initialArtwork = 0, initialPrintNotice = false, onBack, onClose }: Props) {
  const [selectedArtwork, setSelectedArtwork] = useState(initialArtwork);
  const auctionArtwork = acquisitionArtworks[selectedArtwork];
  const [leaving, setLeaving] = useState(false);
  const [showAuctions, setShowAuctions] = useState(initialAuction || initialOriginalsList);
  const [showAuctionDetail, setShowAuctionDetail] = useState(initialAuction && !initialOriginalsList);
  const [showInterest, setShowInterest] = useState(false);
  const [showPrintNotice, setShowPrintNotice] = useState(initialPrintNotice);
  const french = language === 'fr';
  const ArtworkHeading = initialAuction ? 'h1' : 'h2';
  useEffect(() => {
    if (showAuctions && !showAuctionDetail && !showInterest) warmOriginalPreviews();
  }, [showAuctions, showAuctionDetail, showInterest]);
  const origin = useRef<{ url: string; title: string } | null>(null);
  useEffect(() => {
    origin.current = { url: location.href, title: document.title };
    return () => { if (origin.current) document.title = origin.current.title; };
  }, []);
  useEffect(() => {
    if (!origin.current) return;
    if (showAuctionDetail) {
      const slug = originalArtworkSlugs[selectedArtwork];
      history.replaceState(history.state, '', `${french ? '/fr' : ''}/originals/${slug}/`);
      document.title = `${auctionArtwork.title} — ${french ? 'Œuvre originale' : 'Original artwork'}`;
    } else if (showAuctions) {
      history.replaceState(history.state, '', `${french ? '/fr' : ''}/originals/`);
      document.title = french ? 'Œuvres originales' : 'Original works';
    } else {
      history.replaceState(history.state, '', initialAuction ? '/boutique/' : origin.current.url);
      document.title = initialAuction ? (french ? "Œuvres Originales" : "Original artworks") : origin.current.title;
    }
  }, [showAuctionDetail, selectedArtwork, french, auctionArtwork.title, initialAuction, showAuctions]);



  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (showInterest) setShowInterest(false);
        else if (showAuctionDetail) setShowAuctionDetail(false);
        else if (showAuctions) setShowAuctions(false);
        else if (showPrintNotice) setShowPrintNotice(false);
        else leave(onClose);
      }
    };
    document.addEventListener('keydown', escape);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', escape);
    };
  }, [onClose, showAuctions, showAuctionDetail, showInterest, showPrintNotice]);

  const leave = (action: () => void) => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => { if (origin.current && !initialAuction) { history.replaceState(history.state, '', origin.current.url); document.title = origin.current.title; } action(); }, 550);
  };

  const back = () => showInterest ? setShowInterest(false) : showAuctionDetail ? setShowAuctionDetail(false) : showAuctions ? setShowAuctions(false) : showPrintNotice ? setShowPrintNotice(false) : leave(onBack);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }} className={styles.overlay} data-print-notice={showPrintNotice || undefined} role="dialog" aria-modal="true" aria-label={french ? 'Choisir une collection' : 'Choose a collection'}>
      <div className={styles.background} aria-hidden="true" />
      <motion.div layout transition={{ layout: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }} data-enquiry-card={showInterest || undefined} data-print-notice={showPrintNotice || undefined} className={`${styles.panel} ${showAuctionDetail && !showInterest ? styles.auctionPanel : ''}`}>
        <button type="button" autoFocus className={styles.back} onClick={back}>← {french ? 'Retour' : 'Back'}</button>
        <button type="button" className={styles.close} aria-label={french ? 'Fermer' : 'Close'} onClick={() => leave(onClose)}>×</button>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div className={styles.flowContent} key={showPrintNotice ? 'prints' : showInterest ? 'interest' : showAuctions ? showAuctionDetail ? 'artwork' : 'auction-preview' : 'choices'} initial={{ opacity: 0, filter: 'blur(10px)', y: 12 }} animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }} exit={{ opacity: 0, filter: 'blur(8px)', y: -6 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
        {showPrintNotice ? (
          <section className={styles.printNotice}>
            <FramingPreview french={french} />
            <div className={styles.printCopy}>
              <h2>{french ? 'Œuvres d’art' : 'Artworks'}</h2>
              <p>{french ? "Œuvres originales, reproduites avec une fidélité exceptionnelle sur papier d’art de qualité musée, préservant leur profondeur, leurs détails et leurs couleurs." : 'Original works, reproduced with exceptional fidelity on museum-grade archival paper, preserving their depth, detail, and colour.'}</p>
              <p className={styles.printNote}>{french ? "Les œuvres sont vendues sans cadre. Un encadrement professionnel d'archives est recommandé pour une conservation et une mise en valeur optimales." : 'Note: Prints are sold unframed. Professional archival framing is recommended for optimal preservation and display.'}</p>
              <a className={styles.collectionLink} href={`${galleryHref}${galleryHref.includes('?') ? '&' : '?'}from=fine-art-editions`}>{french ? 'Voir la Collection' : 'View Collection'}</a>
            </div>
          </section>
        ) : showInterest ? (
          <AuctionInterestForm key={auctionArtwork.title} language={language} artworkTitle={auctionArtwork.title} />
        ) : showAuctions && !showAuctionDetail ? (
          <AcquisitionInvitations titles={originalSelectionOrder.map(({ artwork }) => artwork.title)} french={french} onIntent={index => warmOriginalImage(originalSelectionOrder[index].artwork.image, 'high')} onSelect={index => { setSelectedArtwork(originalSelectionOrder[index].index); setShowAuctionDetail(true); }} />
        ) : showAuctions ? (
          <div className={styles.auctionPresentation}>
            <figure className={styles.auctionImage}>
              <OriginalArtworkImage key={auctionArtwork.title} src={auctionArtwork.image} preview={originalPreview(selectedArtwork)} alt={auctionArtwork.title} />
            </figure>
            <div className={styles.auctionDetails}>
              <p className={styles.auctionLabel}>{french ? 'Acquisition · Œuvre originale' : 'Acquisition · Original artwork'}</p>
              <ArtworkHeading tabIndex={-1} className={styles.auctionTitle}>{auctionArtwork.title}</ArtworkHeading>
              <p className={styles.auctionYear}>{auctionArtwork.year}</p>
              <p className={styles.medium}><span style={{ display: 'block' }}>{french ? 'Œuvre unique' : 'Original work'}</span>{french ? ('technique' in auctionArtwork ? auctionArtwork.technique : 'Encre sur papier') : ('techniqueEn' in auctionArtwork ? auctionArtwork.techniqueEn : 'Ink on paper')}{'dimensions' in auctionArtwork ? ` · ${auctionArtwork.dimensions}` : ''}<span className={styles.provenance}>{french ? 'Créée à la main à Montmartre, Paris.' : 'Created by hand in Montmartre, Paris.'}</span><span className={styles.authenticity}>{french ? 'Signée et datée · Certificat d’authenticité' : 'Signed & dated · Certificate of authenticity'}</span></p>
              <p className={styles.proposal}>{french ? 'Proposition — à partir de ' : 'Proposal — from '}{auctionArtwork.minimumProposal.toLocaleString(french ? 'fr-FR' : 'en-GB')} EUR</p>
              <p className={styles.poetry}>{french ? auctionArtwork.descriptionFr : auctionArtwork.descriptionEn}</p>
              <button type="button" className={styles.interestButton} onClick={() => setShowInterest(true)}>
                {french ? 'Exprimer mon intérêt' : 'Express interest'}
              </button>
            </div>
            <nav className={styles.relatedOriginals} aria-label={french ? 'Autres œuvres originales' : 'Other original artworks'}>
              <div className={styles.originalsRail}>
                {acquisitionArtworks.map((artwork, index) => index === selectedArtwork ? null : (
                  <a
                    key={artwork.title}
                    className={styles.originalPreview}
                    onPointerEnter={() => warmOriginalImage(artwork.image, 'high')}
                    onFocus={() => warmOriginalImage(artwork.image, 'high')}
                    onTouchStart={() => warmOriginalImage(artwork.image, 'high')}
                    href={`${french ? '/fr' : ''}/originals/${originalArtworkSlugs[index]}/`}
                    onClick={(event) => {
                      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                      event.preventDefault();
                      const overlay = event.currentTarget.closest(`.${styles.overlay}`);
                      setSelectedArtwork(index);
                      requestAnimationFrame(() => {
                        overlay?.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
                        overlay?.querySelector<HTMLElement>(`.${styles.auctionTitle}`)?.focus({ preventScroll: true });
                      });
                    }}
                  >
                    <span className={styles.originalFrame}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={'previewImage' in artwork ? artwork.previewImage : `/images/auctions/${originalArtworkSlugs[index]}-preview.webp`} alt="" width={420} height={420} loading="lazy" decoding="async" fetchPriority="low" />
                    </span>
                    <span>{artwork.title}</span>
                  </a>
                ))}
              </div>
            </nav>
          </div>
        ) : (
          <div className={styles.choices}>
            <a className={styles.choice} href={galleryHref} onClick={(event) => { event.preventDefault(); setShowPrintNotice(true); }}>{french ? 'Éditions d’Art' : 'Fine Art Editions'}</a>
            <span className={styles.separator} aria-hidden="true" />
            <a className={styles.choice} href={french ? '/fr/originals/celle-qui-se-connait/' : '/originals/celle-qui-se-connait/'} onPointerEnter={warmOriginalPreviews} onFocus={warmOriginalPreviews} onTouchStart={warmOriginalPreviews} onClick={(event) => { event.preventDefault(); setShowAuctions(true); }}>{french ? 'Œuvres Originales' : 'Originals'}</a>
          </div>
        )}
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
