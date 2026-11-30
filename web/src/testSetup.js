import "@testing-library/jest-dom/vitest";
import { afterEach } from "vitest";

// The Real-or-mock modal remembers "Got it" in sessionStorage: start every test with it open again.
afterEach(() => { try { sessionStorage.clear(); } catch { /* none */ } });

// Some Node versions expose a half-working global localStorage that shadows jsdom's; use a plain in-memory one.
if (typeof globalThis.localStorage?.clear !== "function") {
  const store = new Map();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), clear: () => store.clear() },
  });
}

// The vendored floating-dialog suite renders real components; without cleanup each
// test's DOM piles onto the next and half the suite fails.
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";
afterEach(() => { cleanup(); });
