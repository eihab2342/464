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
    anchors: false,
    autoRaf: true,
  });
  return lenis;
}

/* Scroll to an element (its scroll-margin-top is respected) or a y position */
export function scrollToTarget(target, { immediate = false } = {}) {
  if (lenis) {
    lenis.resize(); // the page height changes once the content is loaded
    return lenis.scrollTo(target, { immediate, force: true, duration: 1.4 });
  }
  if (typeof target === "number") return window.scrollTo(0, target);
  target.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
}
