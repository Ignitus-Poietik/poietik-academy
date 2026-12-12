import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import "./HeroWorkbench.css";

const TABS = [
  { id: "intake", label: "Next intake" },
  { id: "review", label: "Code review" },
  { id: "schedule", label: "Schedule" },
];

const SCHEDULE_ROWS = [
  { weeks: "Weeks 1–2", focus: "Semantic HTML & CSS Grid systems" },
  { weeks: "Weeks 3–4", focus: "JavaScript state & REST APIs" },
  { weeks: "Weeks 5–6", focus: "Git branches, PR reviews & deployment" },
  { weeks: "Weeks 7–8", focus: "Django, Postgres & production launch" },
];

function formatDate(value) {
  if (!value) return "Announced on open";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function HeroWorkbench({ activeCohort, onNavigate }) {
  const [activeTab, setActiveTab] = useState("intake");
  const cardRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = cardRef.current;
    if (!el || shouldReduceMotion) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return undefined;
    }

    const rotateX = gsap.quickTo(el, "rotateX", {
      duration: 0.4,
      ease: "power3.out",
    });
    const rotateY = gsap.quickTo(el, "rotateY", {
      duration: 0.4,
      ease: "power3.out",
    });

    const handleMove = (event) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      rotateY(nx * 6.4);
      rotateX(-ny * 5.2);
      el.style.setProperty("--spot-x", `${((nx + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--spot-y", `${((ny + 0.5) * 100).toFixed(1)}%`);
      el.dataset.hover = "true";
    };

    const handleLeave = () => {
      rotateX(0);
      rotateY(0);
      el.dataset.hover = "false";
    };

    el.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", handleLeave);

    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
      gsap.set(el, { clearProps: "rotateX,rotateY" });
    };
  }, [shouldReduceMotion]);

  const maxCap = activeCohort?.max_capacity || 50;
  const remaining = activeCohort?.remaining_seats ?? maxCap;
  const filledCount = Math.max(0, maxCap - remaining);
  const filledPercent = Math.min(100, Math.round((filledCount / maxCap) * 100));

  const statusText = !activeCohort
    ? "Upcoming intake"
    : activeCohort.is_full
      ? "Cohort full"
      : "Admissions open";

  const statusClass = !activeCohort
    ? "is-upcoming"
    : activeCohort.is_full
      ? "is-full"
      : "is-open";

  return (
    <div
      ref={cardRef}
      className="hero-workbench"
      data-hover="false"
      aria-label="Academy workbench preview"
    >
      <div className="workbench-header">
        <div className="workbench-tabs" role="tablist" aria-label="Preview views">
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`workbench-tab ${isSelected ? "is-active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {isSelected && (
                  <motion.span
                    layoutId={
                      shouldReduceMotion ? undefined : "workbench-tab-pill"
                    }
                    className="workbench-tab-indicator"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="workbench-tab-label">{tab.label}</span>
              </button>
            );
          })}
        </div>
        <span className="workbench-location">Live online</span>
      </div>

      <div className="workbench-body">
        <AnimatePresence mode="wait">
          {activeTab === "intake" && (
            <motion.div
              key="intake"
              role="tabpanel"
              className="workbench-panel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="workbench-intake-top">
                <div>
                  <h2 className="workbench-title">
                    {activeCohort?.title || "Cohort 001"}
                  </h2>
                  <p className="workbench-subtitle">
                    {activeCohort?.track || "Web Development Foundations"}
                  </p>
                </div>
                <span className={`workbench-status ${statusClass}`}>
                  {statusText}
                </span>
              </div>

              <dl className="workbench-specs">
                <div className="workbench-spec-row">
                  <dt>Format</dt>
                  <dd>Online · Instructor-led</dd>
                </div>
                <div className="workbench-spec-row">
                  <dt>Tuition</dt>
                  <dd>
                    {activeCohort
                      ? `GH₵${activeCohort.early_bird_fee}`
                      : "Confirmed at intake open"}
                  </dd>
                </div>
                <div className="workbench-spec-row">
                  <dt>Start date</dt>
                  <dd>{formatDate(activeCohort?.registration_start)}</dd>
                </div>
                <div className="workbench-spec-row">
                  <dt>Seat availability</dt>
                  <dd>
                    {activeCohort
                      ? `${remaining} of ${maxCap} available`
                      : "Small online cohort"}
                  </dd>
                </div>
              </dl>

              {activeCohort && (
                <div className="workbench-capacity-bar">
                  <progress
                    className="workbench-progress"
                    max={100}
                    value={filledPercent}
                    aria-label="Cohort seat fill percentage"
                  />
                </div>
              )}

              <div className="workbench-footer">
                <button
                  type="button"
                  className="btn-primary workbench-cta"
                  onClick={() => onNavigate("/enroll")}
                >
                  Reserve a seat
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === "review" && (
            <motion.div
              key="review"
              role="tabpanel"
              className="workbench-panel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="review-meta-row">
                <span className="review-pr-id">PR #14</span>
                <span className="review-pr-title">
                  Responsive checkout layout
                </span>
                <span className="review-file">PublicFlow.css</span>
              </div>

              <div className="review-diff" aria-label="CSS layout review diff">
                <div className="diff-line diff-removed">
                  <span>-</span>
                  <code>grid-template-columns: 420px 360px;</code>
                </div>
                <div className="diff-line diff-added">
                  <span>+</span>
                  <code>
                    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
                  </code>
                </div>
                <div className="diff-line diff-added">
                  <span>+</span>
                  <code>gap: clamp(24px, 4vw, 56px);</code>
                </div>
              </div>

              <div className="review-comment">
                <strong>Instructor review · Ignitus Poietik</strong>
                <p>
                  Avoid fixed pixel tracks here. Using <code>minmax(0, ...)</code>{" "}
                  prevents horizontal overflow at 960px and keeps the summary
                  card aligned to the grid.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === "schedule" && (
            <motion.div
              key="schedule"
              role="tabpanel"
              className="workbench-panel"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="schedule-header-note">
                Weekly live online sessions led by practicing professionals
              </div>
              <div className="schedule-list">
                {SCHEDULE_ROWS.map((item) => (
                  <div className="schedule-row" key={item.weeks}>
                    <span className="schedule-weeks">{item.weeks}</span>
                    <span className="schedule-focus">{item.focus}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default HeroWorkbench;
