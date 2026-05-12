export default function SectorCard({ character, space, country }) {
  return (
    <div className="sector-card">
      <div className="sector-top">
        <span className="sector-country">{country}</span>
      </div>

      <div className="sector-middle">
        <span className="sector-space">{space}</span>
      </div>

      <div className="sector-bottom">
        <span className="sector-character">{character}</span>
      </div>
    </div>
  );
}