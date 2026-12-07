import Link from 'next/link';
import { notFound } from 'next/navigation';
import Logo from '../../../components/Logo';
import { clinic, services } from '../../../lib/data';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export function generateMetadata({ params }) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) return { title: clinic.name };
  const title = `${s.title} in Takht Bhai`;
  const description = `${s.intro} Available at ${clinic.name}, Ashfaq Plaza, Main Malakand Road, Takht Bhai. ${s.time}.`;
  return { title, description, alternates: { canonical: `/services/${s.slug}/` }, openGraph: { title, description, url: `/services/${s.slug}/`, images: [s.img] } };
}

export default function ServicePage({ params }) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) notFound();
  const ld = { '@context': 'https://schema.org', '@type': 'MedicalWebPage', name: s.title, description: s.intro, url: `${clinic.site}/services/${s.slug}/`, about: { '@type': 'MedicalTest', name: s.title }, provider: { '@id': `${clinic.site}/#clinic` } };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav>
        <Logo />
        <div><Link href="/#services">All X-rays</Link><Link href="/location/">Location</Link><Link href="/#contact">Contact</Link></div>
      </nav>
      <main className="detail">
        <div className="dviewer"><img src={s.img} alt={`${s.title} image at ${clinic.name}, Takht Bhai`} width="600" height="600" fetchPriority="high" /></div>
        <div className="dtext">
          <Link href="/#services" className="back">Back to all X-rays</Link>
          <h1>{s.title}</h1>
          <p className="lead">{s.intro}</p>
          <div className="facts">
            <div><small>Duration</small><b>{s.time}</b></div>
            <div><small>Done by</small><b>{clinic.doctor}</b></div>
          </div>
        </div>
        <div className="blocks">
          <article><h2>What it can show</h2><ul>{s.shows.map((x) => <li key={x}>{x}</li>)}</ul></article>
          <article><h2>When it is recommended</h2><p>{s.when}</p></article>
          <article><h2>How to prepare</h2><p>{s.prep}</p></article>
        </div>
        <div className="btns c">
          <a className="btn" href={`tel:${clinic.phone.replace(/\s/g, '')}`}>Call to book</a>
          <a className="btn o" href={`https://wa.me/${clinic.whatsapp}`}>WhatsApp</a>
        </div>
        <h2 className="oth">Other X-ray types</h2>
        <div className="chips">
          {services.filter((x) => x.slug !== s.slug).map((x) => <Link key={x.slug} href={`/services/${x.slug}/`}>{x.title}</Link>)}
        </div>
      </main>
      <footer>© {new Date().getFullYear()} {clinic.name} · {clinic.doctor}</footer>
    </>
  );
}
