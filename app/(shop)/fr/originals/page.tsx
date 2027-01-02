import AuctionSearchEntry from '../../../components/AuctionSearchEntry';
import { originalCollectionMetadata, originalCollectionSchema } from '../../../lib/original-seo';
export const metadata=originalCollectionMetadata('fr');
export default function Page(){return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(originalCollectionSchema('fr')).replace(/</g,'\\u003c')}} /><AuctionSearchEntry language="fr" collection /></>;}
