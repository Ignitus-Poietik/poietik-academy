import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./HeroSpiralStage.css";

function buildSpiralPath(
  cx = 280,
  cy = 280,
  rStart = 28,
  rEnd = 248,
  turns = 2.6,
  points = 160,
) {
  const cmds = [];
  for (let i = 0; i <= points; i += 1) {
    const t = i / points;
    const angle = t * turns * Math.PI * 2 - Math.PI / 2;
    const r = rStart + (rEnd - rStart) * t;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    cmds.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return cmds.join(" ");
}

const SPIRAL_PATH = buildSpiralPath();

function HeroSpiralStage() {
  const stageRef = useRef(null);
  const basePathRef = useRef(null);
  const pulsePathRef = useRef(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return undefined;

    const ctx = gsap.context(() => {
      const baseEl = basePathRef.current;
      const pulseEl = pulsePathRef.current;

      if (baseEl) {
        const len = baseEl.getTotalLength();
        gsap.fromTo(
          baseEl,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 1.6,
            ease: "power3.out",
          },
        );
      }

      if (pulseEl) {
        const len = pulseEl.getTotalLength();
        gsap.set(pulseEl, { strokeDasharray: `76 ${len}` });
        gsap.fromTo(
          pulseEl,
          { strokeDashoffset: 76 },
          {
            strokeDashoffset: -len,
            duration: 6.5,
            ease: "none",
            repeat: -1,
          },
        );
      }

      gsap.to(".spiral-ring-1", {
        rotation: 360,
        duration: 44,
        ease: "none",
        repeat: -1,
        svgOrigin: "280 280",
      });

      gsap.to(".spiral-ring-2", {
        rotation: -360,
        duration: 32,
        ease: "none",
        repeat: -1,
        svgOrigin: "280 280",
      });

      gsap.to(".spiral-ring-3", {
        rotation: 360,
        duration: 22,
        ease: "none",
        repeat: -1,
        svgOrigin: "280 280",
      });
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="hero-spiral-stage" aria-hidden="true">
      <svg
        className="hero-spiral-svg"
        viewBox="0 0 560 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="spiral-axes">
          <line x1="20" y1="280" x2="540" y2="280" />
          <line x1="280" y1="20" x2="280" y2="540" />
        </g>

        <g className="spiral-ring-1">
          <circle
            className="spiral-ring-dashed"
            cx="280"
            cy="280"
            r="244"
          />
          <circle className="spiral-node-navy" cx="280" cy="36" r="3.5" />
        </g>

        <g className="spiral-ring-2">
          <circle
            className="spiral-ring-hairline"
            cx="280"
            cy="280"
            r="182"
          />
          <circle className="spiral-node-flame" cx="462" cy="280" r="4" />
        </g>

        <g className="spiral-ring-3">
          <circle
            className="spiral-ring-dashed-tight"
            cx="280"
            cy="280"
            r="120"
          />
          <circle className="spiral-node-navy" cx="280" cy="400" r="3" />
        </g>

        <path
          ref={basePathRef}
          className="spiral-base"
          d={SPIRAL_PATH}
        />

        <path
          ref={pulsePathRef}
          className="spiral-pulse"
          d={SPIRAL_PATH}
        />
      </svg>
    </div>
  );
}

export default HeroSpiralStage;
