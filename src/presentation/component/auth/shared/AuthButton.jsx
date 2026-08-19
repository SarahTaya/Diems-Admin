export default function AuthButton({type,onClick,children ,className="",disabled=false}){
    return(
       <button
       className={`buttonl ${className}`}
        type={type}
        disabled={disabled}
        onClick={onClick}
        >
            {children}
        </button>
    )
}
