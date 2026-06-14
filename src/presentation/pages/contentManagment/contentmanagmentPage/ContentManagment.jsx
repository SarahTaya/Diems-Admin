import DashboardSectionLayout from "../../../component/dash/templates/RequestSection";
import LeftSectionContent from "../contentManagmentComponent/LeftSectionContent";
import RightSectionContent from "../contentManagmentComponent/RightSectionContent";
import '../contentstyle/content.css'
export default function ContentManagmet(){
    return(
        <DashboardSectionLayout
        showContentPanel={false}
        title="Content Managment"
        >

<div className="main-contentManagment">
<LeftSectionContent></LeftSectionContent>
<RightSectionContent></RightSectionContent>
</div>

        </DashboardSectionLayout>
    )
}