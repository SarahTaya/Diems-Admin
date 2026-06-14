import AcceptedCompaniesChart from "./AcceptedCompaniesChart";
import CompanySectorsChart from "./CompanySectorsChart";
import MostActiveCompanyChart from "./MostActiveCompanyChart";
import LocalForeignCompanies from "./LocalForeignCompanies";

export default function BottomSection() {
  return (
    <div className="bottom-section">
      <AcceptedCompaniesChart />
      <CompanySectorsChart />
      <MostActiveCompanyChart />
      <LocalForeignCompanies />
    </div>
  );
}