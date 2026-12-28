import { accessoryProducts } from '../../../data/accessories';
import { productMetadata, productJsonLd, productBreadcrumbs } from '../../../lib/product-seo';
export function generateStaticParams() { return accessoryProducts.map(product => ({ id: product.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; const product = accessoryProducts.find(item => item.id === id);
  return product ? productMetadata(product) : {};
}
export default function ProductLayout({ children, params }: { children: React.ReactNode; params: Promise<{ id: string }> }) {
  return <ProductStructuredData params={params}>{children}</ProductStructuredData>;
}
async function ProductStructuredData({ children, params }: { children: React.ReactNode; params: Promise<{ id: string }> }) {
  const { id } = await params; const product = accessoryProducts.find(item => item.id === id);
  return <>{product && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([productJsonLd(product), productBreadcrumbs(product)]).replace(/</g, '\\u003c') }} />}{children}</>;
}
