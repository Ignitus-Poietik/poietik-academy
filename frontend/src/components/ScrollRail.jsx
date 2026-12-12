import "./ScrollRail.css";

function ScrollRail({ sections, activeId, onSelect }) {
  const isOnDark = activeId === "cohorts";

  return (
    <nav
      className={`scroll-rail ${isOnDark ? "is-on-dark" : ""}`}
      aria-label="Page sections"
    >
      {sections.map((section) => {
        const isActive = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            className={`scroll-rail-item ${isActive ? "is-active" : ""}`}
            aria-current={isActive ? "true" : undefined}
            onClick={() => onSelect(`#${section.id}`)}
          >
            <span className="scroll-rail-label">
              {section.code} {section.label}
            </span>
            <span className="scroll-rail-tick" aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
}

export default ScrollRail;
