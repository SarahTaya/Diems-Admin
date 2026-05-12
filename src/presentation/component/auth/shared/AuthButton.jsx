export default function AuthButton({type,onClick,children ,className=""}){
    return(
       <button
       className={`buttonl ${className}`}
        onClick={onClick}
        >
            {children}
        </button>
    )
}