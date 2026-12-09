import { describe, expect, it, vi } from "vitest";
import { counter } from "../src/scripts/lib/counter";

const respond = (status: number, body?: unknown) =>
  vi.fn(async () => new Response(body === undefined ? null : JSON.stringify(body), { status }));

describe("counter", () => {
  it("reads and increments", async () => {
    const f = respond(200, { value: 41 });
    expect(await counter("ns/flowers", false, f)).toBe(41);
    expect(f).toHaveBeenCalledWith("https://abacus.jasoncameron.dev/get/ns/flowers");
    await counter("ns/flowers", true, f);
    expect(f).toHaveBeenLastCalledWith("https://abacus.jasoncameron.dev/hit/ns/flowers");
  });

  it("treats a never-hit key (404) as zero", async () => {
    expect(await counter("ns/new", false, respond(404))).toBe(0);
  });

  it("rejects server errors and malformed bodies", async () => {
    await expect(counter("ns/x", false, respond(500))).rejects.toThrow(/HTTP 500/);
    await expect(counter("ns/x", false, respond(200, { nope: 1 }))).rejects.toThrow(/unexpected/);
  });
});
