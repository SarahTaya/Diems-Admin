import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TopSwitchTabs from "../../component/dash/share/TopSwitchTabs";
import DashboardSectionLayout from "../../component/dash/templates/RequestSection";
import '../../styles/request.css'
import '../../styles/companies.css'
import DataTable from "../../component/dash/share/DataTable";
import SearchInput from "../../component/dash/share/SearchInput";
import ViewDetail from "../../component/dash/share/ViewDetail";
import { getJoinedCompanies } from "../../../domain/companies/CompaniesService";
import { showErrorToast } from "../../../config/toastService";
import { requestNotificationToken } from "../../../infrastructure/firebase/notificationService";

export default function Companies(){
  const navigate = useNavigate();
  const [activeItem,setactivItem]=useState("companies")
  const [companiesData, setCompaniesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchValue, setSearchValue] = useState("");


  // ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ
  const handleEnableNotifications = async () => {
  const token = await requestNotificationToken();

  if (token) {
    console.log("FCM Token:", token);
    alert("تم تفعيل الإشعارات، التوكن موجود بالـConsole");
  } else {
    alert("فشل تفعيل الإشعارات، افتحي Console وشوفي الخطأ");
  }
};
// ظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظظ
  useEffect(() => {
    const timeoutId = setTimeout(() => {
    async function fetchJoinedCompanies() {
      setLoading(true);
      try {
        const companies = await getJoinedCompanies({
          search: searchValue.trim(),
        });
        setCompaniesData(companies);
      } catch (err) {
        showErrorToast(
          err.response?.data?.message || "Failed to fetch joined companies"
        );
      } finally {
        setLoading(false);
      }
    }

    fetchJoinedCompanies();
    }, 350);

    return () => clearTimeout(timeoutId);
  }, [searchValue]);

  function handleViewDetails(row) {
    navigate(`/dash/companies/${row.id}`);
  }

    const columnsdata=[
        { key:"logo",title:"logo", className: "logo-column",
  render: (row) => (
    <div className="logo-cell">
      <img src={row.logo} alt={row.name} className="company-logo" />
    </div>
  ),},
         { key:"name", title:"Company Name"},
          { key:"sectorName",title:"Section"},
          { key:"status",title:"Status", render:(row)=>(
            <span className={`company-status-badge ${row.status ? "active" : "inactive"}`}>
              {row.status ? "Active" : "Inactive"}
            </span>
          )},
           { key:"Action",title:"Action",render:(row)=>(<ViewDetail
           row={row}
          onViewDetails={handleViewDetails}
           ></ViewDetail>)},
      
    ];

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
    value={searchValue}
    onChange={(e) => setSearchValue(e.target.value)}
    ></SearchInput>

    {/* //<button type="button" onClick={handleEnableNotifications}>
//  تفعيل الإشعارات
///</button> */}
</div>
<div className="table-details-area">
    <div className="company-table">
        <DataTable
        columns={columnsdata}
        data={companiesData}
        loading={loading}
        ></DataTable>
    </div>
</div>
    </div>
</DashboardSectionLayout>
    )
    
}
