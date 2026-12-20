import { services, guides, areas } from '../lib/data';
export const dynamic = 'force-static';

export default function sitemap() {
  const base = 'https://www.sadiqxray.com';
  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/location/`, lastModified: new Date() },
    { url: `${base}/xray-price/`, lastModified: new Date() },
    ...services.map((s) => ({ url: `${base}/services/${s.slug}/`, lastModified: new Date() })),
    ...guides.map((g) => ({ url: `${base}/guides/${g.slug}/`, lastModified: new Date() })),
    ...areas.map((a) => ({ url: `${base}/areas/${a.slug}/`, lastModified: new Date() })),
  ];
}
