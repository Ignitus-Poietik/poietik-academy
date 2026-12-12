import { useEffect, useRef, useState } from "react";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import MagneticButton from "./MagneticButton";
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

const SPRING_TRANSITION = {
  type: "spring",
  stiffness: 260,
  damping: 26,
  mass: 0.9,
};

function formatDate(value) {
  if (!value) return "Announced on open";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function HeroWorkbench({ activeCohort, onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const stageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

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

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % 3);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, isPaused]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el || shouldReduceMotion) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return undefined;
    }

    const rotateX = gsap.quickTo(el, "rotateX", {
      duration: 0.42,
      ease: "power3.out",
    });
    const rotateY = gsap.quickTo(el, "rotateY", {
      duration: 0.42,
      ease: "power3.out",
    });

    const handleMove = (event) => {
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      rotateY(nx * 16);
      rotateX(-ny * 12);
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

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % 3);
  const handlePrev = () => setActiveIndex((prev) => (prev + 2) % 3);

  const handleDragEnd = (_event, info) => {
    if (info.offset.x < -60 || info.velocity.x < -340) {
      handleNext();
    } else if (info.offset.x > 60 || info.velocity.x > 340) {
      handlePrev();
    }
  };

  const getSlotPose = (slot) => {
    if (slot === 0) {
      return {
        x: 0,
        y: 0,
        scale: 1,
        rotateZ: 0,
        rotateY: 0,
        opacity: 1,
        zIndex: 3,
      };
    }
    if (slot === 1) {
      return {
        x: 15,
        y: 16,
        scale: 0.945,
        rotateZ: 2,
        rotateY: -3,
        opacity: 0.94,
        zIndex: 2,
      };
    }
    return {
      x: 28,
      y: 30,
      scale: 0.89,
      rotateZ: 4,
      rotateY: -6,
      opacity: 0.78,
      zIndex: 1,
    };
  };

  const cards = [
    {
      id: "intake",
      themeClass: "deck-card-light",
      headerLabel: "Live online · Intake",
      renderBody: () => (
        <div className="workbench-panel">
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
            <MagneticButton
              type="button"
              className="btn-primary workbench-cta"
              onClick={(event) => {
                event.stopPropagation();
                onNavigate("/enroll");
              }}
            >
              Reserve a seat
            </MagneticButton>
          </div>
        </div>
      ),
    },
    {
      id: "review",
      themeClass: "deck-card-navy",
      headerLabel: "PR #14 · Live review",
      renderBody: () => (
        <div className="workbench-panel">
          <div className="review-meta-row">
            <span className="review-pr-id">PR #14</span>
            <span className="review-pr-title">Responsive checkout layout</span>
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
              prevents horizontal overflow at 960px and keeps the summary card
              aligned to the grid.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: "schedule",
      themeClass: "deck-card-paper",
      headerLabel: "Weekly build cadence",
      renderBody: () => (
        <div className="workbench-panel">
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
        </div>
      ),
    },
  ];

  return (
    <div
      className="hero-deck-shell"
      aria-label="Interactive academy workbench deck"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="deck-controls">
        <div
          className="workbench-tabs"
          role="tablist"
          aria-label="Preview views"
        >
          {TABS.map((tab, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`workbench-tab ${isSelected ? "is-active" : ""}`}
                onClick={() => setActiveIndex(idx)}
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

        <div className="deck-nav-arrows">
          <button
            type="button"
            className="deck-arrow-btn"
            aria-label="Previous card"
            onClick={handlePrev}
          >
            <MdChevronLeft />
          </button>
          <button
            type="button"
            className="deck-arrow-btn"
            aria-label="Next card"
            onClick={handleNext}
          >
            <MdChevronRight />
          </button>
        </div>

        {!shouldReduceMotion && (
          <div
            className={`deck-cycle-bar ${isPaused ? "is-paused" : ""}`}
            aria-hidden="true"
          >
            <span key={activeIndex} className="deck-cycle-fill" />
          </div>
        )}
      </div>

      <div ref={stageRef} className="deck-stage" data-hover="false">
        <div className="deck-stack">
          {cards.map((card, idx) => {
            const slot = (idx - activeIndex + 3) % 3;
            const isFront = slot === 0;
            const pose = getSlotPose(slot);

            return (
              <motion.article
                key={card.id}
                role="tabpanel"
                aria-hidden={!isFront}
                className={`deck-card ${card.themeClass} ${isFront ? "is-front" : "is-back"}`}
                initial={false}
                animate={pose}
                transition={
                  shouldReduceMotion ? { duration: 0 } : SPRING_TRANSITION
                }
                drag={isFront && !shouldReduceMotion ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.28}
                onDragEnd={isFront ? handleDragEnd : undefined}
                onClick={() => {
                  if (!isFront) setActiveIndex(idx);
                }}
              >
                <div className="deck-card-top">
                  <span className="deck-card-kicker">{card.headerLabel}</span>
                  <span className="deck-card-index">0{idx + 1} / 03</span>
                </div>
                <div className="workbench-body">{card.renderBody()}</div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default HeroWorkbench;
