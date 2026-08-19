export default function ContentSection({ section, index, sectionRef, children }) {
  return (
    <section
      id={section.id}
      ref={sectionRef}
      className="content-management-section"
    >
      <div className="content-section-heading">
        <span>{String(index + 1).padStart(2, "0")}</span>
        <div>
          <h2>{section.label}</h2>
          <p>{section.description}</p>
        </div>
      </div>
      <div className="content-section-body">{children}</div>
    </section>
  );
}
