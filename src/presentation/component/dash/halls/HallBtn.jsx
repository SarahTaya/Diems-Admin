export default function HallBtn({type,onClick,children ,className=""}){
    return(
       <button
        type={type}
       className={`add-stalls-btn ${className}`}
        onClick={onClick}
        >
            {children}
        </button>
    )
}