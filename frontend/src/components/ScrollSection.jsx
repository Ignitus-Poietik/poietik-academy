import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import "./ScrollSection.css";

function ScrollSection({ id, className = "", children }) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(
    scrollYProgress,
    [0, 0.14, 0.86, 1],
    [0.28, 1, 1, 0.38],
  );

  return (
    <section ref={sectionRef} id={id} className={className}>
      <motion.div
        className="scroll-section-frame"
        style={shouldReduceMotion ? undefined : { opacity }}
      >
        {children}
      </motion.div>
    </section>
  );
}

export default ScrollSection;
