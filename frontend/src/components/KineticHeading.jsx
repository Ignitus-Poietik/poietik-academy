import "./KineticHeading.css";

function KineticHeading({
  as = "h2",
  className = "",
  trigger = "scroll",
  children,
}) {
  const Component = as;
  const text = typeof children === "string" ? children : "";
  const words = text.trim() ? text.trim().split(/\s+/) : [];

  return (
    <Component
      className={className}
      aria-label={text || undefined}
      data-kinetic-heading={trigger}
    >
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span className="kinetic-word-mask" aria-hidden="true">
            <span className="kinetic-word">{word}</span>
          </span>
          {idx < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Component>
  );
}

export default KineticHeading;
