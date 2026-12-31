import AuctionSearchEntry from '../../../../components/AuctionSearchEntry';
import { originalMetadata, originalSchema } from '../../../../lib/original-seo';
export const metadata = originalMetadata(10, 'fr');
export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(originalSchema(10, 'fr')).replace(/</g, '\\u003c') }} /><AuctionSearchEntry language="fr" initialArtwork={10} /></>; }
