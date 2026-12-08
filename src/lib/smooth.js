import Lenis from "lenis";
import "lenis/dist/lenis.css";

/* Smooth scrolling for the whole site (Lenis).
   Wheel/trackpad scrolling is eased; touch keeps the phone's own
   native momentum, which is already smooth and feels right. Users who
   ask for reduced motion get plain native scrolling. */
let lenis = null;

export function startSmoothScroll() {
  if (lenis || typeof window === "undefined") return lenis;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return null;
  lenis = new Lenis({
    lerp: 0.09,
    wheelMultiplier: 1,
    smoothWheel: true,
    syncTouch: false,
    anchors: true,
    autoRaf: true,
  });
  return lenis;
}

/* Scroll to an element (respecting its scroll-margin-top) or to a y position */
export function scrollToTarget(target, { immediate = false } = {}) {
  if (typeof target !== "number") {
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    if (lenis) return lenis.scrollTo(target, { offset: -margin, immediate, duration: 1.4 });
    return target.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
  if (lenis) return lenis.scrollTo(target, { immediate, force: true });
  window.scrollTo(0, target);
}
