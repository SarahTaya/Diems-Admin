import { FiUpload } from "react-icons/fi";

export function ContentTextField({
  label,
  value,
  editing = false,
  multiline = false,
  type = "text",
  onChange,
}) {
  return (
    <label className={`content-field ${multiline ? "multiline" : ""}`}>
      <span className="content-field-label">{label}</span>
      {editing ? (
        multiline ? (
          <textarea
            value={value || ""}
            onChange={(event) => onChange(event.target.value)}
          />
        ) : (
          <input
            type={type}
            value={value || ""}
            onChange={(event) => onChange(event.target.value)}
          />
        )
      ) : multiline ? (
        <p>{value || "Not available"}</p>
      ) : (
        <strong>{value || "Not available"}</strong>
      )}
    </label>
  );
}

export function ContentMediaField({
  label,
  icon,
  type,
  url,
  editing = false,
  accept,
  selectedFile,
  onSelect,
  preview = false,
}) {
  return (
    <div className="content-media-field">
      <span className="content-field-label">{label}</span>
      {preview && url ? (
        <a
          className="content-media-preview"
          href={url}
          target="_blank"
          rel="noreferrer"
          title={`Open ${label}`}
        >
          <img src={url} alt={label} />
        </a>
      ) : (
        <a
          className={`content-media-link ${url ? "" : "disabled"}`}
          href={url || undefined}
          target={url ? "_blank" : undefined}
          rel={url ? "noreferrer" : undefined}
          title={url ? `Open ${label}` : undefined}
        >
          <span>{icon}</span>
          <strong>{url || `${label} is not available`}</strong>
        </a>
      )}

      {editing && (
        <label className="content-upload-control">
          <span>{icon}</span>
          <div>
            <strong>{selectedFile?.name || `Choose new ${type}`}</strong>
            <small>
              {type === "image" ? "PNG, JPG or WEBP" : "MP4 or WEBM"}
            </small>
          </div>
          <FiUpload />
          <input
            type="file"
            accept={accept}
            onChange={(event) => onSelect(event.target.files?.[0] || null)}
          />
        </label>
      )}
    </div>
  );
}
