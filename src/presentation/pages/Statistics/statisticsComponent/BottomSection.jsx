import AcceptedCompaniesChart from "./AcceptedCompaniesChart";
import CompanySectorsChart from "./CompanySectorsChart";
import MostActiveCompanyChart from "./MostActiveCompanyChart";
import LocalForeignCompanies from "./LocalForeignCompanies";

export default function BottomSection({ statistics }) {
  return (
    <div className="bottom-section">
      <AcceptedCompaniesChart data={statistics?.companyAcceptanceRate} />
      <CompanySectorsChart data={statistics?.companiesSectors || []} />
      <MostActiveCompanyChart data={statistics?.mostActiveCompanies || []} />
      <LocalForeignCompanies data={statistics?.companiesTypeCount} />
    </div>
  );
}
