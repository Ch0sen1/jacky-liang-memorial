import { describe, expect, it } from "vitest";
import { fallbackInfo, kindOf, slug, youtubeId } from "../src/lib/media";

describe("media URL helpers", () => {
  it("detects the kind of link", () => {
    expect(kindOf("https://www.youtube.com/watch?v=abc")).toBe("youtube");
    expect(kindOf("https://youtu.be/abc")).toBe("youtube");
    expect(kindOf("https://x.com/ABC7NY/status/1")).toBe("x");
    expect(kindOf("https://twitter.com/a/status/1")).toBe("x");
    expect(kindOf("https://www.instagram.com/p/DgnqohzS9_O/")).toBe("instagram");
    expect(kindOf("https://www.bbc.com/news/x")).toBe("article");
  });

  it("extracts YouTube ids from every URL shape", () => {
    expect(youtubeId("https://www.youtube.com/watch?v=em50awY6m4A")).toBe("em50awY6m4A");
    expect(youtubeId("https://www.youtube.com/shorts/MrsRZ0f9q7w")).toBe("MrsRZ0f9q7w");
    expect(youtubeId("https://youtu.be/KDlT455dMhI?t=3")).toBe("KDlT455dMhI");
    expect(youtubeId("https://www.youtube.com/embed/FP-FRZzVeMw")).toBe("FP-FRZzVeMw");
  });

  it("makes filesystem-safe slugs", () => {
    expect(slug("https://www.instagram.com/p/DgnqohzS9_O/")).toBe("www-instagram-com-p-DgnqohzS9-O");
  });

  it("falls back to a plain link", () => {
    expect(fallbackInfo("https://www.youtube.com/watch?v=abc")).toMatchObject({
      kind: "youtube",
      id: "abc",
      title: "https://www.youtube.com/watch?v=abc",
    });
  });
});
