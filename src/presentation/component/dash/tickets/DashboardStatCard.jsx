export default function DashboardStatCard({title,children}){
    return(
        <div className="state-card">
<div className="state-card-title">{title}</div>
<div className="state-card-body">
    {children}
</div>
        </div>
    )
}