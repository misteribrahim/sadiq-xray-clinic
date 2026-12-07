import { clinic, mapEmbed, mapLink, mapDirections } from '../lib/data';
export default function MapBlock() {
  return (
    <div className="mapwrap">
      <iframe title="Sadiq Digital X-Ray Clinic on Google Maps, Takht Bhai" src={mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      <div className="btns c">
        <a className="btn" href={mapDirections} target="_blank" rel="noopener noreferrer">Get directions</a>
        <a className="btn o" href={mapLink} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>
      </div>
      <p className="mut mapaddr">{clinic.fullAddress}</p>
    </div>
  );
}
