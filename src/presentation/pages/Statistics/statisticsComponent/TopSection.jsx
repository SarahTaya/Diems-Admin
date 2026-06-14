import TopCard from "./TopCard";
import '../statisticsStyle/statistic.css'
import cardicon1 from '../../../../image/ticket.png'
import cardicon2 from '../../../../image/visitor.png'
import cardicon3 from '../../../../image/routine.png'
export default function TopSection(){
    return(
        <div  className="first-section">
            <div>
 <TopCard
 icon={cardicon1}
 title1="Booking tickets number"
 title2="145,000 tickets"
 ></TopCard>
            </div>

             <div>
 <TopCard
 icon={cardicon2}
 title1="Average hourly entry rate"
 title2="145,000 tickets"
 ></TopCard>
            </div>

             <div>
 <TopCard
 icon={cardicon3}
 title1="daily event number"
 title2="145,000 tickets"
 ></TopCard>
            </div>
           
           

        </div>
    )
}