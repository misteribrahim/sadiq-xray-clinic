import Link from 'next/link';
import { notFound } from 'next/navigation';
import Logo from '../../../components/Logo';
import { clinic, areas, services } from '../../../lib/data';

export function generateStaticParams() { return areas.map((a) => ({ slug: a.slug })); }
export function generateMetadata({ params }) {
  const a = areas.find((x) => x.slug === params.slug);
  if (!a) return { title: clinic.name };
  const title = `X-Ray Clinic near ${a.name}`;
  return { title, description: a.description, alternates: { canonical: `/areas/${a.slug}/` }, openGraph: { title, description: a.description, url: `/areas/${a.slug}/` } };
}
export default function AreaPage({ params }) {
  const a = areas.find((x) => x.slug === params.slug);
  if (!a) notFound();
  return (
    <>
      <nav><Logo /><div><Link href="/#services">All X-rays</Link><Link href="/location/">Location</Link><Link href="/#contact">Contact</Link></div></nav>
      <main className="detail">
        <div className="dtext">
          <Link href="/" className="back">Back to home</Link>
          <h1>Digital X-Ray for {a.name}</h1>
          <p className="lead">{a.intro}</p>
        </div>
        <div className="blocks">
          <article><h2>Why patients choose us</h2><ul>{a.points.map((x) => <li key={x}>{x}</li>)}</ul></article>
          <article><h2>Visit us</h2><p>{clinic.fullAddress}. Open {clinic.hours}. Call or WhatsApp {clinic.phone}.</p></article>
        </div>
        <div className="btns c">
          <a className="btn" href={`tel:${clinic.phone.replace(/\s/g, '')}`}>Call to book</a>
          <a className="btn o" href={`https://wa.me/${clinic.whatsapp}`}>WhatsApp</a>
        </div>
        <h2 className="oth">Our X-ray services</h2>
        <div className="chips">{services.map((x) => <Link key={x.slug} href={`/services/${x.slug}/`}>{x.title}</Link>)}</div>
      </main>
    </>
  );
}
