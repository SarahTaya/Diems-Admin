import '../statisticsStyle/topcard.css'
export default function TopCard({icon,title1,title2}){
    return(
        <div className="top-card-statistic">
<div className='card-icon'>
{icon&&(<img src={icon} alt=" logo1" className="icon"/>)}
</div>
<div className='card-content'>
{title1&&<h3>{title1}</h3>}
{title2&&<h4>{title2}</h4>}

</div>

        </div>
    )
}