import { FiRefreshCw } from "react-icons/fi";

export default function ContentState({ loading, message, onRetry }) {
  if (loading) {
    return (
      <div className="profile-state">
        <span className="profile-spinner" />
        <p>{message}</p>
      </div>
    );
  }

  return (
    <div className="profile-state error">
      <p>{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry}>
          <FiRefreshCw /> Try again
        </button>
      )}
    </div>
  );
}
