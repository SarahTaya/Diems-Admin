import DashboardSectionLayout from "../../../component/dash/templates/RequestSection";
import '../../Statistics/statisticsStyle/statistic.css'
import BottomSection from "../statisticsComponent/BottomSection";
import MiddleSection from "../statisticsComponent/MiddleSection";
import TopSection from "../statisticsComponent/TopSection";
import { useEffect, useState } from "react";
import { getDashboardStatistics } from "../../../../domain/statistics/StatisticsService";
import { showErrorToast } from "../../../../config/toastService";
export default function Statistics(){
    const [statistics, setStatistics] = useState(null);

    useEffect(() => {
        async function fetchStatistics() {
            try {
                setStatistics(await getDashboardStatistics());
            } catch (error) {
                showErrorToast(error.response?.data?.message || "Failed to fetch dashboard statistics");
            }
        }
        fetchStatistics();
    }, []);

    return(
        <DashboardSectionLayout
        showContentPanel={false}
        title="Fair Statistics"
        >

           <div className="main-statistics">
            <div>
                <TopSection statistics={statistics}></TopSection>
            </div>
              <div >
                <MiddleSection statistics={statistics}></MiddleSection>
              </div>
                <div >
                    <BottomSection statistics={statistics}></BottomSection>
                </div>
            </div> 
        </DashboardSectionLayout>
    )
}
