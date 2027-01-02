'use client';
import { useRouter } from 'next/navigation';
import { useEntryLanguage } from '../lib/useEntryLanguage';
import ArtworksBoutiquePanel from './ArtworksBoutiquePanel';
export default function AuctionSearchEntry({ language, initialArtwork = 0, collection = false }: { language: 'en' | 'fr'; initialArtwork?: number; collection?: boolean }) {
  const router = useRouter();
  const { language: activeLanguage } = useEntryLanguage(language);
  const leave = () => router.push('/boutique/');
  return <ArtworksBoutiquePanel language={activeLanguage} initialAuction initialOriginalsList={collection} initialArtwork={initialArtwork} galleryHref={'/artworks/'} onBack={leave} onClose={leave} />;
}
