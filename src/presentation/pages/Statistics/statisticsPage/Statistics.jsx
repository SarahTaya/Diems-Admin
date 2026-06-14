import DashboardSectionLayout from "../../../component/dash/templates/RequestSection";
import '../../Statistics/statisticsStyle/statistic.css'
import BottomSection from "../statisticsComponent/BottomSection";
import MiddleSection from "../statisticsComponent/MiddleSection";
import TopSection from "../statisticsComponent/TopSection";
export default function Statistics(){
    return(
        <DashboardSectionLayout
        showContentPanel={false}
        title="Fair Statistics"
        >

           <div className="main-statistics">
            <div>
                <TopSection></TopSection>
            </div>
              <div >
                <MiddleSection></MiddleSection>
              </div>
                <div >
                    <BottomSection></BottomSection>
                </div>
            </div> 
        </DashboardSectionLayout>
    )
}