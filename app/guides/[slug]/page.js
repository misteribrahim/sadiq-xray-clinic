import Link from 'next/link';
import { notFound } from 'next/navigation';
import Logo from '../../../components/Logo';
import { clinic, guides, services } from '../../../lib/data';

export function generateStaticParams() { return guides.map((g) => ({ slug: g.slug })); }
export function generateMetadata({ params }) {
  const g = guides.find((x) => x.slug === params.slug);
  if (!g) return { title: clinic.name };
  return { title: g.title, description: g.description, alternates: { canonical: `/guides/${g.slug}/` }, openGraph: { title: g.title, description: g.description, url: `/guides/${g.slug}/` } };
}
export default function GuidePage({ params }) {
  const g = guides.find((x) => x.slug === params.slug);
  if (!g) notFound();
  const ld = { '@context': 'https://schema.org', '@type': 'MedicalWebPage', name: g.title, description: g.description, url: `${clinic.site}/guides/${g.slug}/`, provider: { '@id': `${clinic.site}/#clinic` }, ...(g.lang ? { inLanguage: g.lang } : {}) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav><Logo /><div><Link href="/#services">All X-rays</Link><Link href="/location/">Location</Link><Link href="/#contact">Contact</Link></div></nav>
      <main className="detail" lang={g.lang} dir={g.lang === 'ur' ? 'rtl' : undefined}>
        <div className="dtext">
          <Link href="/" className="back">Back to home</Link>
          <h1>{g.title}</h1>
          <p className="lead">{g.intro}</p>
        </div>
        <div className="blocks">
          {g.sections.map(([h, p]) => (<article key={h}><h2>{h}</h2><p>{p}</p></article>))}
        </div>
        <div className="btns c">
          <a className="btn" href={`tel:${clinic.phone.replace(/\s/g, '')}`}>{g.lang === 'ur' ? 'کال کریں' : 'Call to book'}</a>
          <a className="btn o" href={`https://wa.me/${clinic.whatsapp}`}>WhatsApp</a>
        </div>
        <h2 className="oth">{g.lang === 'ur' ? 'ہماری ایکسرے خدمات' : 'Our X-ray services'}</h2>
        <div className="chips">{services.map((x) => <Link key={x.slug} href={`/services/${x.slug}/`}>{x.title}</Link>)}</div>
        <h2 className="oth">{g.lang === 'ur' ? 'مزید رہنمائی' : 'More X-ray guides'}</h2>
        <div className="chips">{guides.filter((x) => x.slug !== g.slug).map((x) => <Link key={x.slug} href={`/guides/${x.slug}/`}>{x.title}</Link>)}</div>
      </main>
    </>
  );
}
