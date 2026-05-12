export default function StallBadge({ name, character,bgColor }) {
  return (
    <div className="stall-badge"  style={{ backgroundColor: bgColor }}>
      <div>
 <span className="stall-name">{name}</span>
      </div>
      <div>
 <span className="stall-character">{character}</span>
      </div>
     

    </div>
  );
}