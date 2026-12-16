// Replaces the website's src/main.jsx in the preview build (see build.mjs), so imports are relative to its src.
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { scrollToTarget, startSmoothScroll } from "./lib/smooth";

startSmoothScroll();

// Parts the editor can select: "company", "hero", or a project's slug
const partOf = (el) => {
  const section = el.closest("main section");
  return section ? section.id || "hero" : el.closest("header, footer") ? "company" : null;
};
const send = (message) => window.parent.postMessage(message, location.origin);

window.addEventListener("message", (e) => {
  if (e.origin !== location.origin || e.source !== window.parent || e.data.type !== "cms:scroll") return;
  scrollToTarget(document.getElementById(e.data.part) ?? 0);
});
document.addEventListener("click", (e) => {
  if (e.target.closest("a")) {
    e.preventDefault();
    e.stopPropagation();
  }
  const part = partOf(e.target);
  if (part) send({ type: "cms:select", part });
}, true);
document.addEventListener("dblclick", (e) => {
  const part = partOf(e.target);
  if (!part) return;
  if (e.target.tagName === "IMG") return send({ type: "cms:find", part, value: e.target.getAttribute("src").replace(/^\/preview/, "") });
  const el = e.target.closest("h1,h2,h3,p,a,button");
  if (el) send({ type: "cms:find", part, value: (el.getAttribute("aria-label") || el.textContent).trim() });
}, true);

const lang = new URLSearchParams(location.search).get("lang");
createRoot(document.getElementById("root")).render(
  <MemoryRouter initialEntries={[lang === "en" ? "/en" : "/"]}>
    <App />
  </MemoryRouter>,
);
