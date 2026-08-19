import { ContentTextField } from "../../components/shared/ContentFields";

function boothFeatures(features) {
  if (Array.isArray(features)) return features;
  if (typeof features === "string" && features.trim()) return [features];
  return [];
}

export default function CompanyBoothsPage({ booths, editing, onChange }) {
  const items = Array.isArray(booths?.cp_booths_list)
    ? booths.cp_booths_list
    : [];

  function updateBooth(index, field, value) {
    onChange({
      ...booths,
      cp_booths_list: items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      ),
    });
  }

  return (
    <div className={`company-page-form ${editing ? "editing" : ""}`}>
      <ContentTextField
        label="Section Title"
        value={booths?.cp_booths_selection_title}
        editing={editing}
        onChange={(value) => onChange({ ...booths, cp_booths_selection_title: value })}
      />

      <div className="company-booths-list">
        {items.map((booth, index) => {
          const features = boothFeatures(booth.features);

          return (
            <article
              key={booth.id || index}
              className={`company-booth-card ${editing ? "editing" : ""}`}
            >
              <div className="company-booth-heading">
                <span>{String(index + 1).padStart(2, "0")}</span>
                {editing ? (
                  <label>
                    <span>Title</span>
                    <input
                      value={booth.title || ""}
                      placeholder="Enter booth title"
                      onChange={(event) =>
                        updateBooth(index, "title", event.target.value)
                      }
                    />
                  </label>
                ) : (
                  <h4>{booth.title || "Untitled booth"}</h4>
                )}
              </div>

              {editing ? (
                <>
                  <label className="company-booth-field">
                    <span>Description</span>
                    <textarea
                      value={booth.desc || ""}
                      placeholder="Enter booth description"
                      onChange={(event) =>
                        updateBooth(index, "desc", event.target.value)
                      }
                    />
                  </label>
                  <div className="company-booth-field">
                    <span>Features</span>
                    <span className="company-feature-editor">
                      {features.map((feature, featureIndex) => (
                        <span className="company-feature-row" key={featureIndex}>
                          <input
                            value={feature}
                            placeholder={`Feature ${featureIndex + 1}`}
                            onChange={(event) =>
                              updateBooth(
                                index,
                                "features",
                                features.map((item, itemIndex) =>
                                  itemIndex === featureIndex
                                    ? event.target.value
                                    : item
                                )
                              )
                            }
                          />
                          <button
                            type="button"
                            aria-label={`Remove feature ${featureIndex + 1}`}
                            title="Remove feature"
                            onClick={() =>
                              updateBooth(
                                index,
                                "features",
                                features.filter(
                                  (_, itemIndex) => itemIndex !== featureIndex
                                )
                              )
                            }
                          >
                            ×
                          </button>
                        </span>
                      ))}
                      <button
                        type="button"
                        className="company-add-feature"
                        onClick={() =>
                          updateBooth(index, "features", [...features, ""])
                        }
                      >
                        + Add Feature
                      </button>
                    </span>
                  </div>
                </>
              ) : <p>{booth.desc || "No description available."}</p>}

              {!editing && !!features.length && (
                <div className="company-booth-features">
                  <h5>Features</h5>
                  <ul>
                    {features.map((feature, featureIndex) => (
                      <li key={`${feature}-${featureIndex}`}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}
              {editing && (
                <button type="button" className="company-remove-item" onClick={() => onChange({ ...booths, cp_booths_list: items.filter((_, itemIndex) => itemIndex !== index) })}>Remove Booth</button>
              )}
            </article>
          );
        })}

        {!items.length && (
          <div className="company-empty-state">
            <p>No booth types found.</p>
          </div>
        )}
      </div>
      {editing && <button type="button" className="company-add-item" onClick={() => onChange({ ...booths, cp_booths_list: [...items, { title: "", desc: "", features: [] }] })}>+ Add Booth</button>}
    </div>
  );
}
