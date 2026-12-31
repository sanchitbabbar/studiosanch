import AuctionSearchEntry from '../../../components/AuctionSearchEntry';
import { originalMetadata, originalSchema } from '../../../lib/original-seo';
export const metadata = originalMetadata(11, 'en');
export default function Page() { return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(originalSchema(11, 'en')).replace(/</g, '\\u003c') }} /><AuctionSearchEntry language="en" initialArtwork={11} /></>; }
