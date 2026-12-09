import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchLatestHashnodePosts } from "@/lib/hashnode";

afterEach(() => vi.unstubAllGlobals());

describe("fetchLatestHashnodePosts", () => {
  it("maps the latest Hashnode posts into portfolio articles", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        data: {
          user: {
            posts: {
              edges: [{
                node: {
                  title: "A new systems note",
                  url: "https://mahnoorzaffar.hashnode.dev/a-new-systems-note",
                  publishedAt: "2026-12-09T12:45:28.698Z",
                  readTimeInMinutes: 7,
                },
              }],
            },
          },
        },
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(fetchLatestHashnodePosts()).resolves.toEqual([{
      title: "A new systems note",
      href: "https://mahnoorzaffar.hashnode.dev/a-new-systems-note",
      date: "Dec 9, 2026",
      publishedAt: "2026-12-09T12:45:28.698Z",
      readTime: "7 min",
    }]);

    expect(fetchMock).toHaveBeenCalledWith(
      "https://gql-beta.hashnode.com/",
      expect.objectContaining({ method: "POST" }),
    );
  });

  it("rejects an unusable response so the UI can keep its fallback", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ data: { user: { posts: { edges: [] } } } }) }));
    await expect(fetchLatestHashnodePosts()).rejects.toThrow("Hashnode returned no posts");
  });
});
