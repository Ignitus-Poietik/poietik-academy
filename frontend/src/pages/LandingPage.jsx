import { useEffect, useState } from "react";
import { MdCheck, MdExpandMore } from "react-icons/md";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";
import HeroWorkbench from "../components/HeroWorkbench";
import ScrollSection from "../components/ScrollSection";
import { getPublicCohorts } from "../lib/api";
import "./LandingPage.css";

const WHATSAPP_INQUIRY_URL =
  "https://wa.me/233548136155?text=Hello%20Ignitus%20Poietik%2C%20I%20have%20an%20inquiry%20about%20joining%20Poietik%20Academy.";

const CURRICULUM_MODULES = [
  {
    name: "HTML",
    topic: "Semantic structure & accessibility",
    outcome:
      "Structure clean, accessible pages and forms that work reliably across browsers and devices.",
    practice:
      "Landmark hierarchies, accessible form validation, keyboard focus order, and clean document outlines without div soup.",
  },
  {
    name: "CSS",
    topic: "Layout systems & responsive UI",
    outcome:
      "Build disciplined interfaces with Flexbox, CSS Grid, design tokens, and mobile-first breakpoints.",
    practice:
      "Tokenized color/type scales, fluid typography with clamp(), asymmetrical grids, and strict responsive audits at 390px and 1440px.",
  },
  {
    name: "JavaScript",
    topic: "Application logic & APIs",
    outcome:
      "Write modular ES6+ code, manage interactive state, and connect frontends to live backend services.",
    practice:
      "Modular data flow, async fetch error states, client-side validation, and accessible interactive UI widgets.",
  },
  {
    name: "Git",
    topic: "Version control & branching",
    outcome:
      "Commit cleanly, manage feature branches, and resolve conflicts with confidence.",
    practice:
      "Atomic commit hygiene, branch isolation per feature, clean merges, and reading git diffs before pushing.",
  },
  {
    name: "GitHub",
    topic: "Pull requests, review & shipping",
    outcome:
      "Submit pull requests, iterate on direct instructor feedback, and deploy production code.",
    practice:
      "Writing clear PR descriptions, defending UI and code decisions in review, and deploying live builds.",
  },
];

const STANDARDS = [
  {
    title: "Line-by-line code review",
    body: "Every assignment is submitted as a pull request and reviewed live by practicing software professionals from Ignitus Poietik for layout precision, accessibility, and code clarity.",
  },
  {
    title: "Production deployment",
    body: "Localhost is not finished. Students configure environments, connect real PostgreSQL databases, handle edge cases, and ship live URLs people can actually use.",
  },
  {
    title: "Original systems, no clones",
    body: "No copy-pasted tutorial apps. You design layouts from real constraints, debug issues yourself, and graduate with public work you can explain in detail.",
  },
];

function LandingPage({ onNavigate }) {
  const [activeCohort, setActiveCohort] = useState(null);
  const [expandedModule, setExpandedModule] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.2,
  });
  const scaleX = shouldReduceMotion ? scrollYProgress : smoothProgress;

  useEffect(() => {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView({
          behavior: shouldReduceMotion ? "auto" : "smooth",
        });
      }
    }
  }, [shouldReduceMotion]);

  useEffect(() => {
    let ignore = false;
    getPublicCohorts()
      .then((cohorts) => {
        if (!ignore && cohorts && cohorts.length > 0) {
          setActiveCohort(cohorts[0]);
        }
      })
      .catch(() => {
        // Keep fallback copy when backend is unreachable
      });

    return () => {
      ignore = true;
    };
  }, []);

  const scrollToCurriculum = () => {
    const target = document.querySelector("#curriculum");
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <div className="public-page">
      <PublicHeader onNavigate={onNavigate} />

      <div className="reading-progress-track" aria-hidden="true">
        <motion.div
          className="reading-progress-fill"
          style={shouldReduceMotion ? undefined : { scaleX }}
        />
      </div>

      <main>
        {/* 1. Hero */}
        <section className="section-white hero-section" id="hero">
          <div className="shell">
            <div className="landing-hero">
              <div className="hero-copy">
                <p className="hero-provenance">
                  <span className="provenance-mark" aria-hidden="true" />
                  Poietik Academy · Live online, instructor-led
                </p>
                <h1 className="display-xl">
                  Learn to build interfaces and software that hold up in
                  production.
                </h1>
                <p className="lead-copy hero-lead">
                  Live, online software engineering cohorts led by practicing
                  professionals at Ignitus Poietik. Write real code, defend your
                  UI and architecture choices in review, and ship production
                  applications.
                </p>
                <div className="hero-actions">
                  <button
                    className="btn-primary"
                    type="button"
                    onClick={() => onNavigate("/enroll")}
                  >
                    Apply for admission
                  </button>
                  <button
                    className="btn-secondary"
                    type="button"
                    onClick={scrollToCurriculum}
                  >
                    Read the syllabus
                  </button>
                </div>
              </div>

              <HeroWorkbench
                activeCohort={activeCohort}
                onNavigate={onNavigate}
              />
            </div>

            <div className="hero-facts">
              <div className="hero-fact">
                <span className="fact-label">Format</span>
                <strong>100% online, live instructor-led sessions</strong>
              </div>
              <div className="hero-fact">
                <span className="fact-label">Instructors</span>
                <strong>Practicing software professionals, capped cohorts</strong>
              </div>
              <div className="hero-fact">
                <span className="fact-label">Outcome</span>
                <strong>Deployed software you built from scratch</strong>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Tracks */}
        <ScrollSection className="section-paper tracks-section" id="tracks">
          <div className="shell">
            <div className="tracks-layout">
              <div className="tracks-intro">
                <p className="kicker-label">Programmes</p>
                <h2 className="display-lg">
                  Two tracks. One engineering standard.
                </h2>
                <p className="lead-copy tracks-intro-copy">
                  Choose the entry point that fits where you are today. Both
                  tracks run live online with weekly shipping and direct code
                  review from practicing professionals.
                </p>
              </div>

              <div className="track-stack">
                <article className="track-panel track-light">
                  <div className="track-panel-header">
                    <h3 className="display-md">Web Development Foundations</h3>
                    <span className="track-duration-label">6 weeks</span>
                  </div>
                  <p className="track-desc">
                    Build a sturdy frontend foundation and learn the layout,
                    responsiveness, and browser discipline behind reliable web
                    interfaces.
                  </p>
                  <ul className="track-deliverables">
                    <li>
                      <MdCheck /> Semantic HTML, modern CSS Grid &amp;
                      responsive UI
                    </li>
                    <li>
                      <MdCheck /> Modular JavaScript and live API integration
                    </li>
                    <li>
                      <MdCheck /> Git workflow and your first production deploy
                    </li>
                  </ul>
                  <button
                    className="btn-primary track-cta"
                    type="button"
                    onClick={() => onNavigate("/enroll?track=foundations")}
                  >
                    Apply for Foundations
                  </button>
                </article>

                <article className="track-panel track-navy">
                  <div className="track-panel-header">
                    <h3 className="display-md">Full-Stack Development</h3>
                    <span className="track-duration-label">8 weeks</span>
                  </div>
                  <p className="track-desc">
                    Turn ideas into dependable systems with relational
                    databases, REST APIs, modern React interfaces, and cloud
                    deployment.
                  </p>
                  <ul className="track-deliverables">
                    <li>
                      <MdCheck /> Django REST APIs and React interfaces
                    </li>
                    <li>
                      <MdCheck /> PostgreSQL schema design and Docker
                    </li>
                    <li>
                      <MdCheck /> Cloud deployment, authentication, and payments
                    </li>
                  </ul>
                  <button
                    className="btn-primary-on-dark track-cta"
                    type="button"
                    onClick={() => onNavigate("/enroll?track=fullstack")}
                  >
                    Apply for Full-Stack
                  </button>
                </article>
              </div>
            </div>
          </div>
        </ScrollSection>

        {/* 3. Interactive WebTech Curriculum */}
        <ScrollSection className="section-white" id="curriculum">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker-label">WebTech curriculum</p>
                <h2 className="display-lg">What you practice every week.</h2>
              </div>
              <p className="lead-copy">
                Select any module below to inspect the concrete drills and
                deliverables covered in live online sessions.
              </p>
            </div>

            <div className="curriculum-ledger">
              {CURRICULUM_MODULES.map((mod, idx) => {
                const isExpanded = expandedModule === idx;
                return (
                  <div
                    className={`ledger-item ${isExpanded ? "is-expanded" : ""}`}
                    key={mod.name}
                  >
                    <button
                      type="button"
                      className="ledger-trigger"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedModule(isExpanded ? -1 : idx)}
                    >
                      <span className="ledger-module">{mod.name}</span>
                      <span className="ledger-topic">{mod.topic}</span>
                      <span className="ledger-outcome">{mod.outcome}</span>
                      <MdExpandMore
                        className={`ledger-chevron ${isExpanded ? "is-open" : ""}`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          className="ledger-detail"
                          initial={
                            shouldReduceMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            shouldReduceMotion
                              ? undefined
                              : { height: 0, opacity: 0 }
                          }
                          transition={{
                            duration: 0.22,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <div className="ledger-detail-inner">
                            <span className="ledger-detail-label">
                              Live session practice
                            </span>
                            <p>{mod.practice}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollSection>

        {/* 4. Standards / How We Teach */}
        <ScrollSection className="section-paper" id="pedagogy">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker-label">How we teach</p>
                <h2 className="display-lg">
                  Built around the work tutorials leave out.
                </h2>
              </div>
              <p className="lead-copy">
                Live online sessions led by practicing professionals,
                structured around the standards real engineering teams expect.
              </p>
            </div>

            <div className="standards-grid">
              {STANDARDS.map((item) => (
                <article className="standard-column" key={item.title}>
                  <h3 className="display-md">{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </ScrollSection>

        {/* 5. Active Cohort Admissions */}
        <ScrollSection className="section-dark admissions-band" id="cohorts">
          <div className="shell">
            <div className="admissions-grid">
              <div className="admissions-copy">
                <p className="kicker-label">
                  {activeCohort ? activeCohort.title : "Cohort 001"}
                </p>
                <h2 className="display-lg">
                  Build software you are proud to put your name on.
                </h2>
                <p className="lead-copy admissions-lead">
                  Understand a problem. Create a solution. Make an impact. Apply
                  to join the next live, instructor-led online cohort.
                </p>
              </div>

              <div className="admissions-card">
                <span className="admissions-card-label">Next online intake</span>
                <strong className="admissions-card-status">
                  {activeCohort
                    ? activeCohort.is_full
                      ? "Current intake full"
                      : `${activeCohort.remaining_seats} of ${activeCohort.max_capacity} seats remaining`
                    : "Applications open · live online cohort"}
                </strong>
                <p className="admissions-card-note">
                  {activeCohort
                    ? `Early-bird tuition: GH₵${activeCohort.early_bird_fee}. Verified admission unlocks your cohort group immediately.`
                    : "Reserve your place online via Paystack Mobile Money or card, with immediate onboarding confirmation."}
                </p>
                <div className="admissions-actions">
                  <button
                    className="btn-primary-on-dark"
                    type="button"
                    onClick={() => onNavigate("/enroll")}
                  >
                    Apply for admission
                  </button>
                  <a
                    className="btn-secondary-on-dark"
                    href={WHATSAPP_INQUIRY_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ask a question on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </ScrollSection>
      </main>

      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
}

export default LandingPage;
