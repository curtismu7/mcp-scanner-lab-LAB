// The header's Shelf link (owner, 2026-12-03): <ShelfLink/> inside TopMenu asks this lab's GET /api/shelf, which answers from SHELF_URL.
// The lab had neither the link nor the route, so the header had no way back to the Demo Shelf.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen, within } from "@testing-library/react";
import App from "../App.jsx";
import * as api from "../lib/api.js";

function stubShelf(shelf) {
  const fn = vi.fn(async (url) => ({ ok: url === "/api/shelf", status: url === "/api/shelf" ? 200 : 404, json: async () => (url === "/api/shelf" ? shelf : {}) }));
  vi.stubGlobal("fetch", fn);
  return fn;
}

describe("Shelf link in the header", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.spyOn(api, "getInfo").mockResolvedValue({ source: "mock", realAvailable: true, realReason: null, version: "v0.1.0", banner: "MOCK mode. SIMULATED.", categories: [] });
    vi.spyOn(api, "getFixtures").mockResolvedValue({ poisoned: {}, clean: {} });
  });
  afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

  it("shows exactly one Shelf link in the header, opening the Demo Shelf from /api/shelf in a new tab", async () => {
    stubShelf({ shelfUrl: "https://shelf.example:8443/demo-shelf" });
    render(<App />);
    const header = document.querySelector("header");
    const link = await within(header).findByRole("link", { name: "Shelf" });
    expect(link).toHaveAttribute("href", "https://shelf.example:8443/demo-shelf");
    expect(link).toHaveAttribute("target", "_blank");
    expect(within(header).getAllByRole("link", { name: "Shelf" })).toHaveLength(1);
  });

  it("without a shelf URL there is no link, never a broken one", async () => {
    const fn = stubShelf({ shelfUrl: null });
    render(<App />);
    await vi.waitFor(() => expect(fn.mock.calls.some(([u]) => u === "/api/shelf")).toBe(true));
    await act(async () => { await new Promise((r) => setTimeout(r, 30)); });
    expect(screen.queryByRole("link", { name: "Shelf" })).toBeNull();
  });
});
