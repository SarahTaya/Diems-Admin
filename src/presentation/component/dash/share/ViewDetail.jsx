export default function ViewDetail({ row,
  onViewDetails,}){
    return(
        <div>
            <button
            
             type="button"
        className="action-btn details-btn"
        onClick={() => onViewDetails(row)}
      >
        View Details
            </button>
        </div>
    )
}