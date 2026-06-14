import "../../../styles/request.css";
import logo from "../../../../image/logo.svg";
import ContentPanel from "../share/ContentPanel";

export default function DashboardSectionLayout({
  title,
  topCenterContent,
  rightContent,
  children,
  showContentPanel = true,
  className = "" 
}) {
  return (
    <div className="main-page">
      <div className="section-top">
        <div className="section-top-left">
          {title && <h1>{title}</h1>}
        </div>

        <div className="section-top-center">
          {topCenterContent}
        </div>

        <div className="section-top-right">
          {rightContent || <img src={logo} alt="logo" className="logo1" />}
        </div>
      </div>

       <div className={`body-section ${className}`}>
  {showContentPanel ? (
    <ContentPanel>
      {children}
    </ContentPanel>
  ) : (
    children
  )}
</div>
    </div>
  );
}