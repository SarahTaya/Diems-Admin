export default function ContentNavigation({ sections, activeSection, onSelect }) {
  return (
    <nav className="content-management-tabs" aria-label="Content sections">
      {sections.map((section) => (
        <button
          key={section.id}
          type="button"
          className={`content-management-tab ${
            activeSection === section.id ? "active" : ""
          }`}
          aria-current={activeSection === section.id ? "true" : undefined}
          onClick={() => onSelect(section.id)}
        >
          {section.label}
        </button>
      ))}
    </nav>
  );
}
