import { useState } from "react";
import TopSwitchTabs from "../../component/dash/share/TopSwitchTabs";
import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import '../../styles/request.css'
import '../../styles/companies.css'
import DataTable from "../../component/dash/share/DataTable";
import SearchInput from "../../component/dash/share/SearchInput";
import Lglogo from "../../../image/LG.png";
import samsungLogo from "../../../image/1.jpg";
import sungLogo from "../../../image/logoo.webp";
import { FcViewDetails } from "react-icons/fc";
import ViewDetail from "../../component/dash/share/viewDetail";
export default function Companies(){
function handleViewDetails(row) {
    console.log("View details:", row);
  }
    const columnsdata=[
        { key:"logo",title:"logo", className: "logo-column",
  render: (row) => (
    <div className="logo-cell">
      <img src={row.logo} alt={row.name} className="company-logo" />
    </div>
  ),},
         { key:"name", title:"Company Name"},
          { key:"Section",title:"Section"},
           { key:"Action",title:"Action",render:(row)=>(<ViewDetail
           row={row}
          onViewDetails={handleViewDetails}
           ></ViewDetail>)},
      
    ];
    const companiesData = [
    {
      id: 1,
      logo:samsungLogo,
      name: "Technology",
      Section: "Pending",
      Action: "2026-04-10",
    },
    {
      id: 2,
      logo: Lglogo,
      name: "Technology",
      Section: "expierd",
      Action: "2026-04-10",
    },
    {
      id: 3,
      logo: sungLogo,
      name: "Industry",
      Section: "Approved",
      Action: "2026-04-12",
    },
    {
      id: 4,
      logo: samsungLogo,
      name: "Technology",
      Section: "paid",
      Action: "2026-04-10",
    },
    {
      id: 5,
      logo: Lglogo,
      name: "Industry",
      Section: "rejected",
      Action: "2026-04-12",
    },
  ];
    const[activeItem,setactivItem]=useState("companies")
    return(



<DashboardSectionLayout
title="Joined Companies & Events"
topCenterContent={
    <TopSwitchTabs
    items={
        [
            { label: "companies", value: "companies" },
              { label: "Events", value: "Events" },
        ]
        
    }
    activeItem={activeItem}
    onChange={setactivItem}
    >

    </TopSwitchTabs>
}
>

    <div className="companies-content">
<div className="filter-area">
    <SearchInput
    label="Search by company name"
    placeholder="Search....."
    ></SearchInput>
</div>
<div className="table-details-area">
    <div className="company-table">
        <DataTable
        columns={columnsdata}
        data={companiesData}
        ></DataTable>
    </div>
     <div className="company-section">
        hhhh
     </div>
</div>
    </div>
</DashboardSectionLayout>
    )
    
}