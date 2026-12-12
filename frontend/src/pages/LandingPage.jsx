import { useEffect, useState } from "react";
import {
  MdArrowForward,
  MdCheck,
  MdCode,
  MdCloudUpload,
  MdGroups,
  MdTerminal,
} from "react-icons/md";
import { motion, useReducedMotion } from "framer-motion";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";
import { getPublicCohorts } from "../lib/api";
import "./LandingPage.css";

const CURRICULUM_MODULES = [
  {
    name: "HTML",
    topic: "Semantic markup & accessibility",
    outcome:
      "Structure clean, accessible pages and forms that work reliably across browsers and devices.",
  },
  {
    name: "CSS",
    topic: "Layout systems & responsive UI",
    outcome:
      "Build disciplined interfaces with Flexbox, CSS Grid, design tokens, and mobile-first breakpoints.",
  },
  {
    name: "JavaScript",
    topic: "Application logic & APIs",
    outcome:
      "Write modular ES6+ code, manage interactive state, and connect frontends to live backend services.",
  },
  {
    name: "Git",
    topic: "Version control & branching",
    outcome:
      "Commit cleanly, manage feature branches, and resolve conflicts with confidence.",
  },
  {
    name: "GitHub",
    topic: "Pull requests, review & shipping",
    outcome:
      "Submit pull requests, iterate on direct mentor feedback, and deploy production code.",
  },
];

function LandingPage({ onNavigate }) {
  const [activeCohort, setActiveCohort] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (window.location.hash) {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    getPublicCohorts()
      .then((cohorts) => {
        if (!ignore && cohorts && cohorts.length > 0) {
          setActiveCohort(cohorts[0]);
        }
      })
      .catch(() => {
        // Keep fallback
      });

    return () => {
      ignore = true;
    };
  }, []);

  const reveal = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
  };

  return (
    <div className="public-page">
      <PublicHeader onNavigate={onNavigate} />
      <main>
        <section className="section-white landing-hero-section">
          <div className="shell">
            <div className="landing-hero">
              <motion.div
                className="hero-copy"
                variants={stagger}
                initial={shouldReduceMotion ? "visible" : "hidden"}
                animate="visible"
              >
                <motion.p className="kicker-label" variants={reveal}>
                  Poietik Academy by Ignitus Poietik
                </motion.p>
                <motion.h1 className="display-xl" variants={reveal}>
                  Forge production-grade engineering skills.
                </motion.h1>
                <motion.p className="lead-copy hero-lead" variants={reveal}>
                  A focused, hands-on academy for builders in Ghana. Learn the
                  tools, habits, and judgement that ship software people can
                  rely on.
                </motion.p>
                <motion.div className="hero-actions" variants={reveal}>
                  <button
                    className="btn-primary"
                    type="button"
                    onClick={() => onNavigate("/enroll")}
                  >
                    View open tracks <MdArrowForward />
                  </button>
                  <a className="btn-secondary" href="#curriculum">
                    Explore curriculum
                  </a>
                </motion.div>
              </motion.div>

              <motion.div
                className="hero-visual"
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="hero-frame">
                  <div className="hero-frame-bar">
                    <span className="hero-frame-file">
                      {activeCohort?.slug || "cohort-001"} / ship.js
                    </span>
                    <span className="hero-frame-location">Accra · Ghana</span>
                  </div>
                  <pre className="hero-frame-code">
                    <code>
                      <span className="code-kw">const</span>{" "}
                      <span className="code-id">builder</span> = {"{"}
                      {"\n"}
                      {"  "}craft: <span className="code-val">true</span>,{"\n"}
                      {"  "}review: <span className="code-val">true</span>,
                      {"\n"}
                      {"  "}ship: <span className="code-str">"to-prod"</span>
                      {"\n"}
                      {"}"};
                    </code>
                  </pre>
                  <div className="hero-frame-meta">
                    <div>
                      <span className="meta-label">Active intake</span>
                      <strong>{activeCohort?.title || "Cohort 001"}</strong>
                    </div>
                    <div>
                      <span className="meta-label">Format</span>
                      <strong>6–8 week live intensives</strong>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="trust-strip">
              <span>Built for Ghanaian builders</span>
              <span>6–8 week intensives</span>
              <span>Small cohorts · High signal</span>
            </div>
          </div>
        </section>

        <section className="section-paper tracks-section" id="tracks">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker-label">Tracks</p>
                <h2 className="display-lg">Choose your starting line.</h2>
              </div>
              <p className="lead-copy">
                Two practical tracks. One standard: you leave with work you can
                stand behind.
              </p>
            </div>

            <motion.div
              className="track-cards"
              variants={stagger}
              initial={shouldReduceMotion ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.article
                className="track-card track-light"
                variants={reveal}
              >
                <div className="track-card-top">
                  <div className="track-tags">
                    <span>6 weeks</span>
                    <span>Project-based</span>
                  </div>
                  <MdCode className="track-icon" />
                </div>
                <h3 className="display-md">Web Development Foundations</h3>
                <p className="track-desc">
                  Build a sturdy frontend foundation and learn the workflow
                  behind every reliable web product.
                </p>
                <ul>
                  <li>
                    <MdCheck /> HTML, CSS &amp; JavaScript
                  </li>
                  <li>
                    <MdCheck /> Git &amp; collaborative workflow
                  </li>
                  <li>
                    <MdCheck /> Your first deployed product
                  </li>
                </ul>
                <button
                  className="btn-primary track-cta"
                  type="button"
                  onClick={() => onNavigate("/enroll?track=foundations")}
                >
                  Explore track <MdArrowForward />
                </button>
              </motion.article>

              <motion.article
                className="track-card track-navy"
                variants={reveal}
              >
                <div className="track-card-top">
                  <div className="track-tags">
                    <span>8 weeks</span>
                    <span>Production workflow</span>
                  </div>
                  <MdTerminal className="track-icon" />
                </div>
                <h3 className="display-md">Full-Stack Development</h3>
                <p className="track-desc">
                  Turn ideas into dependable systems with APIs, databases,
                  interfaces, and production deployment.
                </p>
                <ul>
                  <li>
                    <MdCheck /> Django REST &amp; React
                  </li>
                  <li>
                    <MdCheck /> PostgreSQL &amp; Docker
                  </li>
                  <li>
                    <MdCheck /> Production deployment
                  </li>
                </ul>
                <button
                  className="btn-primary-on-dark track-cta"
                  type="button"
                  onClick={() => onNavigate("/enroll?track=fullstack")}
                >
                  Explore track <MdArrowForward />
                </button>
              </motion.article>
            </motion.div>
          </div>
        </section>

        <section className="section-white" id="curriculum">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker-label">WebTech curriculum</p>
                <h2 className="display-lg">
                  Built around real shipping tools.
                </h2>
              </div>
              <p className="lead-copy">
                Every foundational module connects directly to how modern web
                products are built and deployed.
              </p>
            </div>

            <div className="curriculum-ledger">
              {CURRICULUM_MODULES.map((mod) => (
                <div className="ledger-row" key={mod.name}>
                  <div className="ledger-module">{mod.name}</div>
                  <div className="ledger-topic">{mod.topic}</div>
                  <div className="ledger-outcome">{mod.outcome}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-paper" id="pedagogy">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker-label">How we teach</p>
                <h2 className="display-lg">Less watching. More building.</h2>
              </div>
              <p className="lead-copy">
                We built the classroom around the parts of engineering that
                tutorials skip.
              </p>
            </div>

            <motion.div
              className="pillar-grid"
              variants={stagger}
              initial={shouldReduceMotion ? "visible" : "hidden"}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.article className="pillar-card" variants={reveal}>
                <MdGroups className="pillar-icon" />
                <h3 className="display-md">Direct PR reviews</h3>
                <p>
                  Get thoughtful, one-on-one feedback on the code you actually
                  wrote.
                </p>
              </motion.article>

              <motion.article className="pillar-card" variants={reveal}>
                <MdCloudUpload className="pillar-icon" />
                <h3 className="display-md">Ship to production</h3>
                <p>
                  Deploy real projects and learn what happens after the
                  localhost screen.
                </p>
              </motion.article>

              <motion.article className="pillar-card" variants={reveal}>
                <MdTerminal className="pillar-icon" />
                <h3 className="display-md">No tutorial clones</h3>
                <p>
                  Make decisions, solve constraints, and leave with work that is
                  yours.
                </p>
              </motion.article>
            </motion.div>
          </div>
        </section>

        <section className="section-dark landing-cta" id="cohorts">
          <div className="shell landing-cta-inner">
            <p className="kicker-label">
              {activeCohort ? activeCohort.title : "Cohort 001"}
            </p>
            <h2 className="display-lg">Your next chapter starts here.</h2>
            <p className="lead-copy cta-lead">
              Understand a problem. Create a solution. Make an impact — apply to
              join the active cohort.
            </p>
            <button
              className="btn-primary-on-dark"
              type="button"
              onClick={() => onNavigate("/enroll")}
            >
              Apply for admission <MdArrowForward />
            </button>
          </div>
        </section>
      </main>
      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
}

export default LandingPage;
