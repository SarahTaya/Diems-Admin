import localIcon from "../../../../image/localIcon.png";
import foreignIcon from "../../../../image/foreignIcon.png";
import '../statisticsStyle/bottom.css'
export default function LocalForeignCompanies({ data }) {
  return (
    <div className="bottom-card local-foreign-card">
      <h2>Local and foreign Companies</h2>

      <div className="companies-count-row">
        <div className="company-count-box">
          <h3>Local</h3>
          <div className="company-icon-box">
            <img src={localIcon} alt="local" />
          </div>
          <strong>{data?.local ?? 0}</strong>
          <span>Company</span>
        </div>

        <div className="vertical-divider"></div>

        <div className="company-count-box">
          <h3>Foreign</h3>
          <div className="company-icon-box">
            <img src={foreignIcon} alt="foreign" />
          </div>
          <strong>{data?.foreign ?? 0}</strong>
          <span>Company</span>
        </div>
      </div>
    </div>
  );
}
