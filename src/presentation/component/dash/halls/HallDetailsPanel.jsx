import HallBtn from "./HallBtn";
import SectorCard from "./SectorCard";
import StallBadge from "./StallBadge";

export default function HallDetailPanel({ sectors = [] }) {

  const stallColors = [
  "#4f7cff",
  "#c7d7ea",
  "#ff7f81",
  "white",
  "#8e7dff",
  "#e57373",
  
  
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
                  character={sector.character}
                  space={sector.space}
                  country={sector.country}
                />
              </div>

              <div className="stalls-column">
                <div className="stalls-list">
                  {sector.stalls?.map((stall, index) => (
                    <StallBadge
                      key={stall.id}
                      name={stall.name}
                      character={stall.character}
                       bgColor={stallColors[index % stallColors.length]}
                    />
                  ))}
                </div>
<HallBtn>Add stalls</HallBtn>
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