import '../contentstyle/leftSection.css'
export default function Comunication(
    {icon,titleNumber,number}
){
    return(
        <div className="comunication-info">

             {icon && <img className="comunication-icon" src={icon}></img>}
             <div className="comunication-number">
                <h3>{titleNumber}</h3>
                <h2>{number}</h2>
             </div>
        </div>
    )
    
}