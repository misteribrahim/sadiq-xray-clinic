import Link from 'next/link';
import Logo from '../components/Logo';
import ServiceCard from '../components/ServiceCard';
import MapBlock from '../components/MapBlock';
import { clinic, services, faqs, mapLink, guides, areas } from '../lib/data';

const ld = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['MedicalClinic', 'LocalBusiness'], '@id': `${clinic.site}/#clinic`,
      name: clinic.name, url: clinic.site, telephone: clinic.phone, image: `${clinic.site}/images/chest-xray.jpg`, logo: `${clinic.site}/logo.svg`,
      priceRange: 'PKR', medicalSpecialty: 'Radiology', hasMap: mapLink,
      address: { '@type': 'PostalAddress', streetAddress: 'Ashfaq Plaza, Opposite Old MCB, Main Bazaar, Main Malakand Rd', addressLocality: 'Takht Bhai', addressRegion: 'Khyber Pakhtunkhwa', postalCode: '23160', addressCountry: 'PK' },
      openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '14:00', closes: '19:00' }],
      employee: { '@type': 'Person', name: clinic.doctor },
      availableService: services.map((s) => ({ '@type': 'MedicalTest', name: s.title })),
    },
    { '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav>
        <Logo />
        <div><a href="#services">Services</a><a href="#about">About</a><Link href="/location/">Location</Link><a href="#contact">Contact</a></div>
      </nav>

      <header className="hero">
        <div>
          <h1>Digital X-Ray Clinic<em>in Takht Bhai</em></h1>
          <p>Clear, fast digital imaging by {clinic.doctor}, with more than {clinic.years} years of experience in X-ray. Find us at Ashfaq Plaza, Main Malakand Road.</p>
          <div className="btns">
            <a className="btn" href="#contact">Book an X-ray</a>
            <Link className="btn o" href="/location/">View on map</Link>
          </div>
        </div>
        <div className="big"><div className="scan" /><img src="/images/chest-xray.jpg" alt="Digital chest X-ray image" width="520" height="520" fetchPriority="high" className="heroimg" /></div>
      </header>

      <div className="stats">
        <div><b>{clinic.years}</b><small>years of experience</small></div>
        <div><b>Digital</b><small>low-dose imaging</small></div>
        <div><b>Same day</b><small>reports and films</small></div>
      </div>

      <section id="services">
        <div className="hd"><h2>X-ray services in Takht Bhai</h2><p>Choose an X-ray type to see what it shows, when it is advised and how to prepare.</p></div>
        <div className="grid">{services.map((s) => <ServiceCard key={s.slug} s={s} />)}</div>
      </section>

      <section className="about" id="about">
        <div className="hd">
          <h2>Meet {clinic.doctor}</h2>
          <p>{clinic.doctor} has spent over two decades capturing precise X-ray images for patients and doctors in Takht Bhai, Mardan and nearby areas. At {clinic.name}, every image is taken with care, so your doctor gets a clear picture the first time.</p>
        </div>
        <ul><li>Careful positioning for sharp images</li><li>Digital films you can share with your doctor</li><li>Quick service for adults and children</li></ul>
      </section>

      <section className="seo">
        <h2>Why choose a digital X-ray clinic in Takht Bhai?</h2>
        <p>Digital X-ray gives sharper images than old film, uses a lower radiation dose and lets your doctor view results quickly. Sadiq Digital X-Ray Clinic serves patients from Takht Bhai, Mardan, Sheikh Maltoon, Jamal Garhi and surrounding villages who need a reliable X-ray near Main Malakand Road.</p>
        <p>We offer chest X-ray for cough, fever and breathing problems, skull X-ray after head injury, bone X-ray for fractures, backbone X-ray for neck and back pain, and hand and joint X-ray for wrist, knee and ankle problems. Bring your doctor&apos;s slip if you have one.</p>
      </section>

      <section id="location">
        <div className="hd"><h2>Our location</h2><p>{clinic.fullAddress}</p></div>
        <MapBlock />
      </section>

      <section className="faq">
        <h2>Frequently asked questions</h2>
        {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>

      <section className="faq">
        <h2>X-ray guides and areas we serve</h2>
        <p>Learn how to prepare for your X-ray, check prices, and find us from nearby areas:</p>
        <div className="chips">
          <Link href="/xray-price/">X-ray prices</Link>
          {guides.map((g) => <Link key={g.slug} href={`/guides/${g.slug}/`}>{g.title}</Link>)}
          {areas.map((a) => <Link key={a.slug} href={`/areas/${a.slug}/`}>X-ray near {a.name}</Link>)}
        </div>
      </section>

      <section className="contact" id="contact">
        <h2>Need an X-ray?</h2>
        <p className="mut">{clinic.address}<br />{clinic.hours}</p>
        <div className="btns c">
          <a className="btn" href={`tel:${clinic.phone.replace(/\s/g, '')}`}>Call {clinic.phone}</a>
          <a className="btn o" href={`https://wa.me/${clinic.whatsapp}`}>WhatsApp</a>
        </div>
      </section>
      <footer>© {new Date().getFullYear()} {clinic.name} · {clinic.doctor} · <Link href="/location/">Location</Link> · <a href="https://www.evernesty.online/" target="_blank" rel="noopener">Free Online Tools</a></footer>
    </>
  );
}
