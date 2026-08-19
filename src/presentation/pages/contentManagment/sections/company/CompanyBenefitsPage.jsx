import { createElement, useState } from "react";
import {
  FiAward,
  FiBriefcase,
  FiCheckCircle,
  FiGlobe,
  FiMapPin,
  FiShield,
  FiStar,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from "react-icons/fi";
import { ContentTextField } from "../../components/shared/ContentFields";

const BENEFIT_ICONS = {
  direct_contact: FiUsers,
  wide_reach: FiGlobe,
  business_opportunities: FiBriefcase,
  location: FiMapPin,
  growth: FiTrendingUp,
  quality: FiAward,
  featured: FiStar,
  security: FiShield,
  speed: FiZap,
};

function benefitIcon(iconName) {
  return BENEFIT_ICONS[iconName] || FiCheckCircle;
}

export default function CompanyBenefitsPage({ benefits, editing, onChange }) {
  const [openIconPicker, setOpenIconPicker] = useState(null);
  const items = Array.isArray(benefits?.cp_benefits_list)
    ? benefits.cp_benefits_list
    : [];

  function updateBenefit(index, field, value) {
    onChange({
      ...benefits,
      cp_benefits_list: items.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      ),
    });
  }

  return (
    <div className="company-page-form">
      <ContentTextField
        label="Section Title"
        value={benefits?.cp_why_participate_title}
        editing={editing}
        onChange={(value) =>
          onChange({ ...benefits, cp_why_participate_title: value })
        }
      />

      <div className="company-list-heading">
        <h4>Benefits</h4>
        <p>Each benefit contains an icon, title and description.</p>
      </div>

      <div className="company-benefits-list">
        {items.map((benefit, index) => {
          const Icon = benefitIcon(benefit.icon);

          return (
            <article
              key={`benefit-${index}`}
              className={`company-benefit-card ${editing ? "editing" : ""}`}
            >
              {!editing && (
                <span className="company-benefit-icon">
                  <Icon />
                </span>
              )}

              <div className="company-benefit-content">
                {editing ? (
                  <>
                    <label>
                      <span>Title</span>
                      <input
                        value={benefit.title || ""}
                        placeholder="Enter benefit title"
                        onChange={(event) =>
                          updateBenefit(index, "title", event.target.value)
                        }
                      />
                    </label>

                    <label>
                      <span>Description</span>
                      <textarea
                        value={benefit.desc || ""}
                        placeholder="Enter benefit description"
                        onChange={(event) =>
                          updateBenefit(index, "desc", event.target.value)
                        }
                      />
                    </label>

                    <div className="company-icon-field">
                      <span>Icon</span>
                      <button
                        type="button"
                        className="company-icon-trigger"
                        onClick={() =>
                          setOpenIconPicker(
                            openIconPicker === index ? null : index
                          )
                        }
                      >
                        <Icon />
                        <strong>
                          {(benefit.icon || "direct_contact").replaceAll("_", " ")}
                        </strong>
                      </button>

                      {openIconPicker === index && (
                        <div className="company-icon-picker">
                          {Object.entries(BENEFIT_ICONS).map(
                            ([iconName, iconOption]) => (
                              <button
                                key={iconName}
                                type="button"
                                className={
                                  benefit.icon === iconName ? "active" : ""
                                }
                                title={iconName.replaceAll("_", " ")}
                                onClick={() => {
                                  updateBenefit(index, "icon", iconName);
                                  setOpenIconPicker(null);
                                }}
                              >
                                {createElement(iconOption)}
                              </button>
                            )
                          )}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      className="company-remove-item"
                      onClick={() =>
                        onChange({
                          ...benefits,
                          cp_benefits_list: items.filter(
                            (_, itemIndex) => itemIndex !== index
                          ),
                        })
                      }
                    >
                      Remove Benefit
                    </button>
                  </>
                ) : (
                  <>
                    <h4>{benefit.title || "Untitled benefit"}</h4>
                    <p>{benefit.desc || "No description available."}</p>
                  </>
                )}
              </div>
            </article>
          );
        })}

        {!items.length && (
          <div className="company-empty-state">
            <p>No participation benefits found.</p>
          </div>
        )}
      </div>

      {editing && (
        <button
          type="button"
          className="company-add-item"
          onClick={() =>
            onChange({
              ...benefits,
              cp_benefits_list: [
                ...items,
                { title: "", desc: "", icon: "direct_contact" },
              ],
            })
          }
        >
          + Add Benefit
        </button>
      )}
    </div>
  );
}
