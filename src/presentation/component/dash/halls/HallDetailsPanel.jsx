import HallBtn from "./HallBtn";
import SectorCard from "./SectorCard";
import StallBadge from "./StallBadge";

export default function HallDetailPanel({
  sectors = [],
  onAddStall,
  onDeleteStall,
  onDetachSector,
}) {

  const stallColors = [
  "var(--color-chart-blue)",
  "var(--color-chart-mint)",
  "var(--color-chart-pink)",
  "var(--color-surface)",
  "var(--color-chart-purple)",
  "var(--color-chart-red)",
  
  
];
  return (
    <div className="halls-panel">
      <div className="halls-header">
        <p>Sector</p>
        <p>Stalls</p>
      </div>

      <div className="halls-content">
        {sectors.length > 0 ? (
          sectors.map((sector) => (
            <div key={sector.id} className="sector-row">
              <div className="sector-column">
                <SectorCard
                  name={sector.name}
                  onDetach={() => onDetachSector?.(sector)}
                />
              </div>

              <div className="stalls-column">
                <div className="stalls-list">
                  {sector.stalls?.map((stall, index) => (
                    <StallBadge
                      key={stall.id}
                      number={stall.number}
                      size={stall.size}
                      type={stall.type}
                      bgColor={stallColors[index % stallColors.length]}
                      onDelete={() => onDeleteStall?.(sector, stall)}
                    />
                  ))}
                </div>
                <HallBtn onClick={() => onAddStall?.(sector)}>
                  Add stalls
                </HallBtn>
                {/* <button className="add-stalls-btn">Add Stalls</button> */}
              </div>
            </div>
          ))
        ) : (
          <div className="empty-halls-panel">No sectors found</div>
        )}
      </div>

     
    </div>
  );
}
