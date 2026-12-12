let activeLenis = null;

export function registerLenis(instance) {
  activeLenis = instance || null;
}

export function scrollToTarget(selector) {
  if (!selector) return;
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (activeLenis && !reduceMotion) {
    activeLenis.scrollTo(selector, { offset: -70, duration: 1.1 });
    return;
  }

  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  }
}
