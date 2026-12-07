import Link from 'next/link';

export default function ServiceCard({ s }) {
  return (
    <div className="card">
      <Link href={`/services/${s.slug}/`} className="tilt">
        <img src={s.img} alt={`${s.title} image at Sadiq Digital X-Ray Clinic, Takht Bhai`} width="400" height="400" loading="lazy" className="thumb" />
        <h3>{s.title}</h3>
        <p>{s.short}</p>
        <span className="more">View details</span>
      </Link>
    </div>
  );
}
