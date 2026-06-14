import localIcon from "../../../../image/localIcon.png";
import foreignIcon from "../../../../image/foreignIcon.png";
import '../statisticsStyle/bottom.css'
export default function LocalForeignCompanies() {
  return (
    <div className="bottom-card local-foreign-card">
      <h2>Local and foreign Companies</h2>

      <div className="companies-count-row">
        <div className="company-count-box">
          <h3>Local</h3>
          <div className="company-icon-box">
            <img src={localIcon} alt="local" />
          </div>
          <strong>350</strong>
          <span>Company</span>
        </div>

        <div className="vertical-divider"></div>

        <div className="company-count-box">
          <h3>Foreign</h3>
          <div className="company-icon-box">
            <img src={foreignIcon} alt="foreign" />
          </div>
          <strong>250</strong>
          <span>Company</span>
        </div>
      </div>
    </div>
  );
}