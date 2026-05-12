import "../../../styles/request.css";

export default function ContentPanel({ children, className = "" }) {
  return (
    <div className={`content-panel ${className}`}>
      {children}
    </div>
  );
}