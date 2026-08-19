export default function HallBtn({type,onClick,children ,className="", disabled = false}){
    return(
       <button
        type={type}
       className={`add-stalls-btn ${className}`}
        onClick={onClick}
        disabled={disabled}
        >
            {children}
        </button>
    )
}
