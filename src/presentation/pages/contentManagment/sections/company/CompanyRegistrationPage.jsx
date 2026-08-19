export default function CompanyRegistrationPage({ registration, editing, onChange }) {
  const terms = Array.isArray(registration?.cp_registration_terms)
    ? registration.cp_registration_terms
    : [];

  return (
    <div className="company-page-form">
      <div className="company-registration-list">
        {terms.map((term, index) => (
          <div className="company-registration-item" key={index}>
            <span>{index + 1}</span>
            {editing ? <input value={term} onChange={(event) => onChange({ ...registration, cp_registration_terms: terms.map((item, itemIndex) => itemIndex === index ? event.target.value : item) })} /> : <p>{term}</p>}
            {editing && <button type="button" className="company-remove-item" onClick={() => onChange({ ...registration, cp_registration_terms: terms.filter((_, itemIndex) => itemIndex !== index) })}>Remove</button>}
          </div>
        ))}

        {!terms.length && (
          <div className="company-empty-state">
            <p>No registration terms found.</p>
          </div>
        )}
      </div>
      {editing && <button type="button" className="company-add-item" onClick={() => onChange({ ...registration, cp_registration_terms: [...terms, ""] })}>+ Add Term</button>}
    </div>
  );
}
