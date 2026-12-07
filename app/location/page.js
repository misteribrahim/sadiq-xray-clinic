import Link from 'next/link';
import Logo from '../../components/Logo';
import MapBlock from '../../components/MapBlock';
import { clinic } from '../../lib/data';

export const metadata = {
  title: 'Location & Directions | X-Ray Clinic in Takht Bhai, Mardan',
  description: 'Find Sadiq Digital X-Ray Clinic at Ashfaq Plaza, opposite Old MCB, Main Bazaar, Main Malakand Road, Takht Bhai 23160. Map, directions, timings and phone.',
  alternates: { canonical: '/location/' },
};

export default function Location() {
  return (
    <>
      <nav><Logo /><div><Link href="/#services">X-rays</Link><Link href="/">Home</Link></div></nav>
      <main className="locpage">
        <h1>Find us in Takht Bhai</h1>
        <p className="lead">{clinic.name} is in Ashfaq Plaza, opposite Old MCB on Main Bazaar, Main Malakand Road. Tap the map for live directions.</p>
        <MapBlock />
        <div className="facts">
          <div><small>Hours</small><b>{clinic.hours}</b></div>
          <div><small>Phone</small><b>{clinic.phone}</b></div>
        </div>
        <div className="btns c">
          <a className="btn" href={`tel:${clinic.phone.replace(/\s/g, '')}`}>Call {clinic.phone}</a>
          <a className="btn o" href={`https://wa.me/${clinic.whatsapp}`}>WhatsApp</a>
        </div>
      </main>
      <footer>© {new Date().getFullYear()} {clinic.name} · {clinic.doctor}</footer>
    </>
  );
}
