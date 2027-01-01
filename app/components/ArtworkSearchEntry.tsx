 'use client';
import { useRouter } from 'next/navigation';
import DesignGallery from './DesignGallery';
export default function ArtworkSearchEntry({ id, language }: { id: string; language: 'en' | 'fr' }) {
  const router = useRouter();
  return <DesignGallery isOpen initialDesignId={id} initialLanguage={language} onClose={() => router.push('/artworks/')} />;
}
