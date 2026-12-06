import { minifluxFetch, type MinifluxFeed } from "./miniflux";

function extractXHandle(feedUrl: string): { source: "rsshub" | "fxtwitter"; handle: string } | null {
  const m1 = feedUrl.match(/\/twitter\/user\/([^/?#]+)/i);
  if (m1?.[1]) {
    return { source: "rsshub", handle: m1[1].replace(/^@/, "") };
  }
  const m2 = feedUrl.match(/^https?:\/\/(?:www\.)?fxtwitter\.com\/([^/?#]+)\/feed\.xml/i);
  if (m2?.[1]) {
    return { source: "fxtwitter", handle: m2[1].replace(/^@/, "") };
  }
  return null;
}

async function isValidRssEndpoint(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; RSSHome/1.0)",
      },
    });
    if (!res.ok) return false;
    const text = await res.text();
    const head = text.slice(0, 600).toLowerCase();
    return head.includes("<rss") || head.includes("<feed") || head.includes("<?xml");
  } catch {
    return false;
  }
}

async function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function refreshBrokenFeedsSafely(): Promise<{
  retried: number;
  recovered: number;
  switched: number;
  stillBroken: number;
}> {
  const feeds = await minifluxFetch<MinifluxFeed[]>("/v1/feeds");
  const broken = feeds.filter(
    (f) => !f.disabled && (f.parsing_error_count || 0) > 0
  );

  if (broken.length === 0) {
    return { retried: 0, recovered: 0, switched: 0, stillBroken: 0 };
  }

  let recovered = 0;
  let switched = 0;
  let stillBroken = 0;

  // Quét từng cặp (concurrency = 2) để không làm quá tải RSSHub / fxtwitter
  for (let i = 0; i < broken.length; i += 2) {
    const batch = broken.slice(i, i + 2);
    await Promise.all(
      batch.map(async (feed) => {
        try {
          await minifluxFetch(`/v1/feeds/${feed.id}/refresh`, { method: "PUT" });
          recovered++;
          return;
        } catch {
          // Thử fallback giữa RSSHub nội bộ và fxtwitter nếu là kênh X
          const xInfo = extractXHandle(feed.feed_url);
          if (xInfo) {
            const altUrl =
              xInfo.source === "fxtwitter"
                ? `http://rsshub:1200/twitter/user/${xInfo.handle}`
                : `https://fxtwitter.com/${xInfo.handle}/feed.xml`;

            const altOk = await isValidRssEndpoint(altUrl);
            if (altOk) {
              try {
                await minifluxFetch(`/v1/feeds/${feed.id}`, {
                  method: "PUT",
                  body: JSON.stringify({ feed_url: altUrl }),
                });
                await minifluxFetch(`/v1/feeds/${feed.id}/refresh`, {
                  method: "PUT",
                });
                switched++;
                recovered++;
                return;
              } catch {
                // fallback refresh failed
              }
            }
          }
          stillBroken++;
        }
      })
    );

    if (i + 2 < broken.length) {
      await sleep(250);
    }
  }

  return {
    retried: broken.length,
    recovered,
    switched,
    stillBroken,
  };
}
