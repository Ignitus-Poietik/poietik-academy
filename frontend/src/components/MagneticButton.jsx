import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import "./MagneticButton.css";

function MagneticButton({
  as = "button",
  className = "",
  children,
  ...props
}) {
  const Tag = as;
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || shouldReduceMotion) return undefined;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return undefined;
    }

    const outerX = gsap.quickTo(outer, "x", {
      duration: 0.35,
      ease: "power3.out",
    });
    const outerY = gsap.quickTo(outer, "y", {
      duration: 0.35,
      ease: "power3.out",
    });
    const innerX = gsap.quickTo(inner, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    const innerY = gsap.quickTo(inner, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    const handleMove = (event) => {
      if (outer.disabled) return;
      const rect = outer.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;

      outerX(gsap.utils.clamp(-14, 14, nx * 28));
      outerY(gsap.utils.clamp(-10, 10, ny * 20));
      innerX(gsap.utils.clamp(-6, 6, nx * 12));
      innerY(gsap.utils.clamp(-4, 4, ny * 8));

      outer.style.setProperty("--mx", `${((nx + 0.5) * 100).toFixed(1)}%`);
      outer.style.setProperty("--my", `${((ny + 0.5) * 100).toFixed(1)}%`);
    };

    const handleLeave = () => {
      gsap.to(outer, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: "elastic.out(1, 0.55)",
        overwrite: "auto",
      });
      gsap.to(inner, {
        x: 0,
        y: 0,
        duration: 0.65,
        ease: "elastic.out(1, 0.55)",
        overwrite: "auto",
      });
    };

    outer.addEventListener("pointermove", handleMove);
    outer.addEventListener("pointerleave", handleLeave);

    return () => {
      outer.removeEventListener("pointermove", handleMove);
      outer.removeEventListener("pointerleave", handleLeave);
      gsap.killTweensOf([outer, inner]);
      gsap.set([outer, inner], { clearProps: "x,y,transform" });
    };
  }, [shouldReduceMotion]);

  return (
    <Tag ref={outerRef} className={`magnetic-btn ${className}`} {...props}>
      <span ref={innerRef} className="magnetic-btn-inner">
        {children}
      </span>
    </Tag>
  );
}

export default MagneticButton;
