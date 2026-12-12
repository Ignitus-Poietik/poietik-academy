import { useEffect, useRef, useState } from "react";
import { MdCheck, MdExpandMore } from "react-icons/md";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PublicHeader from "../components/PublicHeader";
import PublicFooter from "../components/PublicFooter";
import HeroSpiralStage from "../components/HeroSpiralStage";
import HeroWorkbench from "../components/HeroWorkbench";
import KineticHeading from "../components/KineticHeading";
import MagneticButton from "../components/MagneticButton";
import ScrollRail from "../components/ScrollRail";
import { getPublicCohorts } from "../lib/api";
import { registerLenis, scrollToTarget } from "../lib/smoothScroll";
import "./LandingPage.css";

gsap.registerPlugin(ScrollTrigger);

const RAIL_SECTIONS = [
  { id: "hero", code: "01", label: "Overview" },
  { id: "tracks", code: "02", label: "Tracks" },
  { id: "curriculum", code: "03", label: "Syllabus" },
  { id: "pedagogy", code: "04", label: "Standards" },
  { id: "cohorts", code: "05", label: "Intake" },
];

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
  const [activeSection, setActiveSection] = useState("hero");
  const pageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.2,
  });
  const scaleX = shouldReduceMotion ? scrollYProgress : smoothProgress;

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis = null;
    let onTick = null;
    let mounted = true;

    if (!reduceMotion) {
      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
      });
      registerLenis(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      onTick = (time) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      RAIL_SECTIONS.forEach(({ id }) => {
        const triggerEl = document.getElementById(id);
        if (!triggerEl) return;
        ScrollTrigger.create({
          trigger: triggerEl,
          start: "top 48%",
          end: "bottom 48%",
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        });
      });

      if (reduceMotion) return;

      const mm = gsap.matchMedia();

      // 1. Hero Mount Choreography
      const heroTl = gsap.timeline({ defaults: { ease: "power4.out" } });
      heroTl
        .from(".hero-provenance", { y: 14, opacity: 0, duration: 0.6 })
        .from(
          "[data-kinetic-heading='mount'] .kinetic-word",
          {
            yPercent: 115,
            rotateX: -24,
            opacity: 0,
            duration: 0.95,
            stagger: 0.05,
          },
          "-=0.4",
        )
        .from(".hero-lead", { y: 18, opacity: 0, duration: 0.68 }, "-=0.55")
        .from(".hero-actions", { y: 14, opacity: 0, duration: 0.58 }, "-=0.48")
        .fromTo(
          ".hero-workbench-enter",
          {
            y: 36,
            scale: 0.95,
            opacity: 0,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.9,
          },
          "-=0.72",
        )
        .from(
          ".hero-facts-rule",
          { scaleX: 0, transformOrigin: "left center", duration: 0.75 },
          "-=0.52",
        )
        .from(
          ".hero-fact",
          { y: 18, opacity: 0, duration: 0.55, stagger: 0.08 },
          "-=0.55",
        );

      // 2. Section Kinetic Headings
      gsap.utils
        .toArray("[data-kinetic-heading='scroll']")
        .forEach((heading) => {
          const words = heading.querySelectorAll(".kinetic-word");
          if (!words.length) return;
          gsap.from(words, {
            yPercent: 112,
            opacity: 0,
            duration: 0.85,
            ease: "power4.out",
            stagger: 0.045,
            scrollTrigger: {
              trigger: heading,
              start: "top 86%",
              once: true,
            },
          });
        });

      // 3. Tracks Curtain & Deliverables Stagger
      gsap.utils.toArray(".tracks-section .track-panel").forEach((panel) => {
        const items = panel.querySelectorAll(".track-deliverables li");
        const panelTl = gsap.timeline({
          scrollTrigger: {
            trigger: panel,
            start: "top 84%",
            once: true,
          },
        });
        panelTl.fromTo(
          panel,
          {
            y: 44,
            opacity: 0,
            clipPath: "inset(12% 0% 0% 0% round 12px)",
          },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            duration: 0.85,
            ease: "power4.out",
          },
        );
        if (items.length) {
          panelTl.from(
            items,
            {
              y: 12,
              opacity: 0,
              duration: 0.45,
              stagger: 0.055,
              ease: "power3.out",
            },
            "-=0.45",
          );
        }
      });

      // 4. Curriculum Laser Scan
      gsap.from(".curriculum-ledger .ledger-item", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.065,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".curriculum-ledger",
          start: "top 82%",
          once: true,
        },
      });
      gsap.from(".curriculum-ledger .ledger-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.75,
        stagger: 0.065,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".curriculum-ledger",
          start: "top 82%",
          once: true,
        },
      });

      // 5. Standards Hairline Draw
      gsap.from(".standards-grid .standard-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.8,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".standards-grid",
          start: "top 82%",
          once: true,
        },
      });
      gsap.from(".standards-grid .standard-column", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".standards-grid",
          start: "top 82%",
          once: true,
        },
      });

      // 6. Admissions Card Rise
      gsap.from(".admissions-card", {
        y: 34,
        opacity: 0,
        duration: 0.8,
        ease: "power4.out",
        scrollTrigger: {
          trigger: "#cohorts",
          start: "top 82%",
          once: true,
        },
      });

      // 7. Desktop-Only Scrubs & Scroll Velocity Physics
      mm.add("(min-width: 961px)", () => {
        gsap.to(".hero-copy", {
          y: -34,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        gsap.to(".hero-workbench-stage", {
          y: -64,
          scale: 0.98,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        gsap.to(".hero-spiral-stage", {
          rotation: 36,
          scale: 1.07,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.9,
          },
        });

        const heroSection = document.getElementById("hero");
        const spiralEl = document.querySelector(".hero-spiral-stage");
        let removeHeroPointer = null;
        if (
          heroSection &&
          spiralEl &&
          window.matchMedia("(hover: hover) and (pointer: fine)").matches
        ) {
          const sxTo = gsap.quickTo(spiralEl, "x", {
            duration: 0.65,
            ease: "power3.out",
          });
          const syTo = gsap.quickTo(spiralEl, "y", {
            duration: 0.65,
            ease: "power3.out",
          });
          const onHeroMove = (event) => {
            const rect = heroSection.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            const nx = (event.clientX - rect.left) / rect.width - 0.5;
            const ny = (event.clientY - rect.top) / rect.height - 0.5;
            sxTo(-nx * 36);
            syTo(-ny * 28);
          };
          const onHeroLeave = () => {
            sxTo(0);
            syTo(0);
          };
          heroSection.addEventListener("pointermove", onHeroMove);
          heroSection.addEventListener("pointerleave", onHeroLeave);
          removeHeroPointer = () => {
            heroSection.removeEventListener("pointermove", onHeroMove);
            heroSection.removeEventListener("pointerleave", onHeroLeave);
            gsap.set(spiralEl, { clearProps: "x,y" });
          };
        }

        gsap.fromTo(
          ".track-navy",
          { scale: 0.975, y: 18 },
          {
            scale: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".track-navy",
              start: "top 90%",
              end: "top 40%",
              scrub: 0.8,
            },
          },
        );

        gsap.fromTo(
          "#cohorts",
          { clipPath: "inset(0% 3.5% 0% 3.5% round 22px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: {
              trigger: "#cohorts",
              start: "top 92%",
              end: "top 34%",
              scrub: 0.9,
            },
          },
        );

        let idleTimer = null;
        const skewSetters = gsap.utils
          .toArray(".kinetic-velocity-surface")
          .map((surface) =>
            gsap.quickTo(surface, "skewY", {
              duration: 0.45,
              ease: "power3.out",
            }),
          );

        const handleVelocity = ({ velocity }) => {
          const clamped = gsap.utils.clamp(-1.4, 1.4, velocity * 0.055);
          skewSetters.forEach((setSkew) => setSkew(clamped));
          window.clearTimeout(idleTimer);
          idleTimer = window.setTimeout(() => {
            skewSetters.forEach((setSkew) => setSkew(0));
          }, 140);
        };

        const unsubscribeVelocity = lenis
          ? lenis.on("scroll", handleVelocity)
          : null;

        return () => {
          removeHeroPointer?.();
          if (typeof unsubscribeVelocity === "function") {
            unsubscribeVelocity();
          } else {
            lenis?.off?.("scroll", handleVelocity);
          }
          window.clearTimeout(idleTimer);
          gsap.set(".kinetic-velocity-surface", { clearProps: "skewY" });
        };
      });
    }, pageRef);

    document.fonts?.ready.then(() => {
      if (mounted) ScrollTrigger.refresh();
    });

    if (window.location.hash) {
      window.requestAnimationFrame(() => {
        if (mounted) scrollToTarget(window.location.hash);
      });
    }

    return () => {
      mounted = false;
      ctx.revert();
      if (onTick) gsap.ticker.remove(onTick);
      if (lenis) lenis.destroy();
      registerLenis(null);
    };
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
        // Keep fallback copy when backend is unreachable
      });

    return () => {
      ignore = true;
    };
  }, []);

  const scrollToCurriculum = () => {
    scrollToTarget("#curriculum");
  };

  return (
    <div ref={pageRef} className="public-page">
      <PublicHeader onNavigate={onNavigate} />

      <div className="reading-progress-track" aria-hidden="true">
        <motion.div
          className="reading-progress-fill"
          style={shouldReduceMotion ? undefined : { scaleX }}
        />
      </div>

      <ScrollRail
        sections={RAIL_SECTIONS}
        activeId={activeSection}
        onSelect={scrollToTarget}
      />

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
                <KineticHeading
                  as="h1"
                  className="display-xl"
                  trigger="mount"
                >
                  Learn to build interfaces and software that hold up in
                  production.
                </KineticHeading>
                <p className="lead-copy hero-lead">
                  Live, online software engineering cohorts led by practicing
                  professionals at Ignitus Poietik. Write real code, defend your
                  UI and architecture choices in review, and ship production
                  applications.
                </p>
                <div className="hero-actions">
                  <MagneticButton
                    className="btn-primary"
                    type="button"
                    onClick={() => onNavigate("/enroll")}
                  >
                    Apply for admission
                  </MagneticButton>
                  <MagneticButton
                    className="btn-secondary"
                    type="button"
                    onClick={scrollToCurriculum}
                  >
                    Read the syllabus
                  </MagneticButton>
                </div>
              </div>

              <div className="hero-visual-stage">
                <HeroSpiralStage />
                <div className="hero-workbench-stage">
                  <div className="hero-workbench-enter">
                    <HeroWorkbench
                      activeCohort={activeCohort}
                      onNavigate={onNavigate}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-facts">
              <span className="hero-facts-rule" aria-hidden="true" />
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
        <section className="section-paper tracks-section" id="tracks">
          <div className="shell">
            <div className="tracks-layout">
              <div className="tracks-intro">
                <p className="kicker-label">Programmes</p>
                <KineticHeading as="h2" className="display-lg">
                  Two tracks. One engineering standard.
                </KineticHeading>
                <p className="lead-copy tracks-intro-copy">
                  Choose the entry point that fits where you are today. Both
                  tracks run live online with weekly shipping and direct code
                  review from practicing professionals.
                </p>
              </div>

              <div className="track-stack kinetic-velocity-surface">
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
                  <MagneticButton
                    className="btn-primary track-cta"
                    type="button"
                    onClick={() => onNavigate("/enroll?track=foundations")}
                  >
                    Apply for Foundations
                  </MagneticButton>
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
                  <MagneticButton
                    className="btn-primary-on-dark track-cta"
                    type="button"
                    onClick={() => onNavigate("/enroll?track=fullstack")}
                  >
                    Apply for Full-Stack
                  </MagneticButton>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Interactive WebTech Curriculum */}
        <section className="section-white" id="curriculum">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker-label">WebTech curriculum</p>
                <KineticHeading as="h2" className="display-lg">
                  What you practice every week.
                </KineticHeading>
              </div>
              <p className="lead-copy">
                Select any module below to inspect the concrete drills and
                deliverables covered in live online sessions.
              </p>
            </div>

            <div className="curriculum-ledger kinetic-velocity-surface">
              {CURRICULUM_MODULES.map((mod, idx) => {
                const isExpanded = expandedModule === idx;
                return (
                  <div
                    className={`ledger-item ${isExpanded ? "is-expanded" : ""}`}
                    key={mod.name}
                  >
                    <span className="ledger-rule" aria-hidden="true" />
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
        </section>

        {/* 4. Standards / How We Teach */}
        <section className="section-paper" id="pedagogy">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="kicker-label">How we teach</p>
                <KineticHeading as="h2" className="display-lg">
                  Built around the work tutorials leave out.
                </KineticHeading>
              </div>
              <p className="lead-copy">
                Live online sessions led by practicing professionals,
                structured around the standards real engineering teams expect.
              </p>
            </div>

            <div className="standards-grid kinetic-velocity-surface">
              {STANDARDS.map((item) => (
                <article className="standard-column" key={item.title}>
                  <span className="standard-rule" aria-hidden="true" />
                  <h3 className="display-md">{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Active Cohort Admissions */}
        <section className="section-dark admissions-band" id="cohorts">
          <div className="shell">
            <div className="admissions-grid">
              <div className="admissions-copy">
                <p className="kicker-label">
                  {activeCohort ? activeCohort.title : "Cohort 001"}
                </p>
                <KineticHeading as="h2" className="display-lg">
                  Build software you are proud to put your name on.
                </KineticHeading>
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
                  <MagneticButton
                    className="btn-primary-on-dark"
                    type="button"
                    onClick={() => onNavigate("/enroll")}
                  >
                    Apply for admission
                  </MagneticButton>
                  <MagneticButton
                    as="a"
                    className="btn-secondary-on-dark"
                    href={WHATSAPP_INQUIRY_URL}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ask a question on WhatsApp
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
}

export default LandingPage;
