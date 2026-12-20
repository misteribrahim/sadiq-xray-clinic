import Link from 'next/link';
import Logo from '../../components/Logo';
import { clinic, services } from '../../lib/data';

export const metadata = {
  title: 'X-Ray Price in Takht Bhai and Mardan',
  description: 'Affordable digital X-ray prices in Takht Bhai: chest, skull, bone, backbone and joint X-ray at Sadiq Digital X-Ray Clinic. Call or WhatsApp for today\u2019s exact price.',
  alternates: { canonical: '/xray-price/' },
};
export default function PricePage() {
  return (
    <>
      <nav><Logo /><div><Link href="/#services">All X-rays</Link><Link href="/location/">Location</Link><Link href="/#contact">Contact</Link></div></nav>
      <main className="detail">
        <div className="dtext">
          <Link href="/" className="back">Back to home</Link>
          <h1>X-Ray Prices in Takht Bhai</h1>
          <p className="lead">Sadiq Digital X-Ray Clinic keeps digital X-ray affordable for families in Takht Bhai, Mardan and nearby areas. The exact price depends on the X-ray type and the number of views your doctor asks for.</p>
        </div>
        <div className="blocks">
          <article><h2>What affects the price?</h2><ul><li>The X-ray type (chest, bone, spine, skull or joint)</li><li>How many views (images) your doctor needs</li><li>Whether a printed film, digital copy or both are required</li></ul></article>
          <article><h2>Get today\u2019s exact price</h2><p>Call or WhatsApp us on {clinic.phone} and tell us which X-ray your doctor advised. We will confirm the price and time before you visit, so there are no surprises.</p></article>
          <article><h2>Same-day reports included</h2><p>Your digital film and report are prepared the same day, ready to share with your doctor.</p></article>
        </div>
        <div className="btns c">
          <a className="btn" href={`tel:${clinic.phone.replace(/\s/g, '')}`}>Call for price</a>
          <a className="btn o" href={`https://wa.me/${clinic.whatsapp}`}>WhatsApp</a>
        </div>
        <h2 className="oth">Our X-ray services</h2>
        <div className="chips">{services.map((x) => <Link key={x.slug} href={`/services/${x.slug}/`}>{x.title}</Link>)}</div>
      </main>
    </>
  );
}
