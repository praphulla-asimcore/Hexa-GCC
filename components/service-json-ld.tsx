import { SITE_URL } from '@/lib/site';

// schema.org Service markup for a product, service or platform page.
export default function ServiceJsonLd({
  name,
  description,
  path,
  serviceType,
  offers,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
  offers?: string[];
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    serviceType,
    url: `${SITE_URL}${path}`,
    provider: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Hexa', url: SITE_URL },
    areaServed: ['Australia', 'United Kingdom', 'United States', 'Asia'],
    ...(offers?.length
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name,
            itemListElement: offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o } })),
          },
        }
      : {}),
  };
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
  );
}
