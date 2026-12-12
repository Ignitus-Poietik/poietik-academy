import { useEffect, useState } from "react";
import { MdCheck } from "react-icons/md";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import "./HeroWorkbench.css";

const TABS = [
  { id: "layout", label: "Layout.css" },
  { id: "admissions", label: "Admissions.jsx" },
  { id: "deploy", label: "Deploy.log" },
];

const DEPLOY_STEPS = [
  { label: "ESLint checks passed", meta: "0 errors" },
  { label: "Production bundle built", meta: "0.78s" },
  { label: "PostgreSQL schema synced", meta: "Neon" },
  { label: "Live at poietik-academy.vercel.app", meta: "200 OK" },
];

function formatDate(value) {
  if (!value) return "Announced on open";
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function LayoutMorphPreview({ shouldReduceMotion }) {
  const [isGrid, setIsGrid] = useState(Boolean(shouldReduceMotion));

  useEffect(() => {
    if (shouldReduceMotion) return undefined;
    const timer = window.setTimeout(() => setIsGrid(true), 700);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  const blocks = [
    { name: "Header", role: "Shell" },
    { name: "Metrics", role: "Data" },
    { name: "Checkout", role: "Paystack" },
  ];

  return (
    <div className="studio-preview">
      <div className="studio-preview-bar">
        <span className="studio-preview-label">Rendered output</span>
        <button
          type="button"
          className="studio-toggle-btn"
          onClick={() => setIsGrid((prev) => !prev)}
        >
          {isGrid ? "3-col grid" : "Stacked"}
        </button>
      </div>

      <div className={`morph-canvas ${isGrid ? "is-grid" : "is-stack"}`}>
        {blocks.map((block, idx) => (
          <motion.div
            key={block.name}
            layout={!shouldReduceMotion}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className={`morph-tile ${idx === 2 ? "is-accent" : ""}`}
          >
            <span className="morph-tile-role">{block.role}</span>
            <strong>{block.name}</strong>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function DeployPreview({ shouldReduceMotion }) {
  return (
    <div className="studio-preview">
      <div className="studio-preview-bar">
        <span className="studio-preview-label">Production pipeline</span>
        <span className="studio-status-pill is-ok">200 OK</span>
      </div>

      <ul className="deploy-step-list">
        {DEPLOY_STEPS.map((step, idx) => (
          <motion.li
            key={step.label}
            className="deploy-step-row"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.28,
              delay: shouldReduceMotion ? 0 : 0.22 + idx * 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="deploy-step-name">
              <MdCheck aria-hidden="true" />
              {step.label}
            </span>
            <span className="deploy-step-meta">{step.meta}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function HeroWorkbench({ activeCohort, onNavigate }) {
  const [activeTab, setActiveTab] = useState("layout");
  const [autoCycle, setAutoCycle] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const maxCap = activeCohort?.max_capacity || 50;
  const remaining = activeCohort?.remaining_seats ?? maxCap;
  const filledCount = Math.max(0, maxCap - remaining);
  const filledPercent = Math.min(100, Math.round((filledCount / maxCap) * 100));

  const cohortTitle = activeCohort?.title || "Cohort 001";
  const cohortTrack = activeCohort?.track || "Web Development Foundations";
  const feeDisplay = activeCohort ? `GH₵${activeCohort.early_bird_fee}` : "Confirmed on open";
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
    if (shouldReduceMotion || !autoCycle || isPaused) return undefined;
    const timer = window.setInterval(() => {
      setActiveTab((prev) => {
        const idx = TABS.findIndex((t) => t.id === prev);
        return TABS[(idx + 1) % TABS.length].id;
      });
    }, 6000);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, autoCycle, isPaused]);

  const handleTabClick = (tabId) => {
    setAutoCycle(false);
    setActiveTab(tabId);
  };

  const codeByTab = {
    layout: [
      { key: ".grid-shell {", type: "rule" },
      { key: "  display: grid;", type: "prop" },
      { key: "  grid-template-columns: repeat(3, minmax(0, 1fr));", type: "accent" },
      { key: "  gap: 12px;", type: "prop" },
      { key: "}", type: "rule" },
    ],
    admissions: [
      { key: "<CohortCard", type: "rule" },
      { key: `  cohort="${cohortTitle}"`, type: "prop" },
      { key: '  format="Online · Instructor-led"', type: "accent" },
      { key: `  tuition="${feeDisplay}"`, type: "prop" },
      { key: "/>", type: "rule" },
    ],
    deploy: [
      { key: "$ npm run lint", type: "prop" },
      { key: "$ vite build", type: "prop" },
      { key: "$ python manage.py migrate", type: "prop" },
      { key: "$ vercel deploy --prod", type: "accent" },
    ],
  };

  const lines = codeByTab[activeTab];

  return (
    <div
      className="hero-studio"
      aria-label="Live code and interface preview"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      <div className="studio-bar">
        <div className="studio-tabs" role="tablist" aria-label="Studio files">
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`studio-tab ${isSelected ? "is-active" : ""}`}
                onClick={() => handleTabClick(tab.id)}
              >
                <span>{tab.label}</span>
                {isSelected && (
                  <motion.span
                    layoutId={shouldReduceMotion ? undefined : "studio-tab-line"}
                    className="studio-tab-line"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <span className="studio-live-label">Live preview</span>
      </div>

      <div className="studio-body">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            role="tabpanel"
            className="studio-panel"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="studio-code" aria-label="Source snippet">
              {lines.map((line, idx) => (
                <motion.div
                  key={line.key}
                  className={`studio-code-line is-${line.type}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: shouldReduceMotion ? 0 : idx * 0.11,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="studio-line-num">0{idx + 1}</span>
                  <code>
                    {line.key}
                    {idx === lines.length - 1 && !shouldReduceMotion && (
                      <span className="studio-caret" aria-hidden="true" />
                    )}
                  </code>
                </motion.div>
              ))}
            </div>

            {activeTab === "layout" && (
              <LayoutMorphPreview shouldReduceMotion={shouldReduceMotion} />
            )}

            {activeTab === "admissions" && (
              <div className="studio-preview">
                <div className="studio-preview-bar">
                  <span className="studio-preview-label">{cohortTrack}</span>
                  <span className={`studio-status-pill ${statusClass}`}>
                    {statusText}
                  </span>
                </div>

                <dl className="studio-intake-specs">
                  <div className="studio-spec-row">
                    <dt>Format</dt>
                    <dd>Online · Instructor-led</dd>
                  </div>
                  <div className="studio-spec-row">
                    <dt>Tuition</dt>
                    <dd>{feeDisplay}</dd>
                  </div>
                  <div className="studio-spec-row">
                    <dt>Start date</dt>
                    <dd>{formatDate(activeCohort?.registration_start)}</dd>
                  </div>
                  <div className="studio-spec-row">
                    <dt>Seats</dt>
                    <dd>
                      {activeCohort
                        ? `${remaining} of ${maxCap} left`
                        : "Small online cohort"}
                    </dd>
                  </div>
                </dl>

                {activeCohort && (
                  <div className="studio-capacity-bar">
                    <progress
                      className="studio-progress"
                      max={100}
                      value={filledPercent}
                      aria-label="Cohort seat fill percentage"
                    />
                  </div>
                )}

                <button
                  type="button"
                  className="btn-primary studio-cta"
                  onClick={() => onNavigate("/enroll")}
                >
                  Reserve a seat
                </button>
              </div>
            )}

            {activeTab === "deploy" && (
              <DeployPreview shouldReduceMotion={shouldReduceMotion} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default HeroWorkbench;
