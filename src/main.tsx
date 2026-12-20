import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

// Defensive shim: Framer Motion's scroll-reveal relies on IntersectionObserver.
// Every modern browser provides it; this keeps the app resilient if it is missing.
if (typeof IntersectionObserver === "undefined") {
  class IOShim {
    private cb: IntersectionObserverCallback;
    constructor(cb: IntersectionObserverCallback) {
      this.cb = cb;
    }
    observe(target: Element) {
      queueMicrotask(() => {
        const rect = target.getBoundingClientRect();
        this.cb(
          [{ isIntersecting: true, target, intersectionRatio: 1, time: 0, boundingClientRect: rect, intersectionRect: rect, rootBounds: null }],
          this as unknown as IntersectionObserver,
        );
      });
    }
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
  }
  Object.assign(globalThis, { IntersectionObserver: IOShim });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
