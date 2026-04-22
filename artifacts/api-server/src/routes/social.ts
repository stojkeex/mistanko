import { Router, type IRouter } from "express";
import { GetSocialStatsResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

type Stat = { followers: number | null; likes: number | null; videos: number | null };

let cache: { at: number; data: unknown } | null = null;
const CACHE_MS = 60_000;

async function fetchText(url: string, extraHeaders: Record<string, string> = {}): Promise<string | null> {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 8000);
    const res = await fetch(url, {
      headers: {
        "User-Agent": UA,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
        ...extraHeaders,
      },
      signal: ctrl.signal,
      redirect: "follow",
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    return await res.text();
  } catch {
    return null;
  }
}

async function fetchTikTok(): Promise<Stat> {
  const html = await fetchText("https://www.tiktok.com/@mistanko");
  if (!html) return { followers: null, likes: null, videos: null };
  const followers = html.match(/"followerCount":(\d+)/)?.[1];
  const hearts = html.match(/"heartCount":(\d+)/)?.[1];
  const videos = html.match(/"videoCount":(\d+)/)?.[1];
  return {
    followers: followers ? Number(followers) : null,
    likes: hearts ? Number(hearts) : null,
    videos: videos ? Number(videos) : null,
  };
}

function parseShortNumber(s: string): number | null {
  const m = s.trim().match(/^([\d,.]+)\s*([kKmMbB]?)$/);
  if (!m) return null;
  const n = parseFloat(m[1]!.replace(/,/g, ""));
  if (Number.isNaN(n)) return null;
  const suf = m[2]?.toLowerCase();
  if (suf === "k") return Math.round(n * 1_000);
  if (suf === "m") return Math.round(n * 1_000_000);
  if (suf === "b") return Math.round(n * 1_000_000_000);
  return Math.round(n);
}

async function fetchInstagram(): Promise<Stat> {
  const html = await fetchText("https://www.picuki.com/profile/mistanko");
  if (!html) return { followers: null, likes: null, videos: null };
  const nums = [...html.matchAll(/<span class="profile-stat-number">([^<]+)<\/span>/g)].map(
    (m) => m[1]!.trim(),
  );
  // Order on Picuki: posts | followers | following
  const posts = nums[0] ? parseShortNumber(nums[0]) : null;
  const followers = nums[1] ? parseShortNumber(nums[1]) : null;
  return { followers, likes: null, videos: posts };
}

async function fetchFanvue(): Promise<Stat> {
  // Fanvue is an SPA with no public follower count in initial HTML;
  // their API requires auth. We surface nulls so the UI can show "—".
  return { followers: null, likes: null, videos: null };
}

router.get("/social/stats", async (_req, res) => {
  const now = Date.now();
  if (cache && now - cache.at < CACHE_MS) {
    res.json(cache.data);
    return;
  }
  const [instagram, tiktok, fanvue] = await Promise.all([
    fetchInstagram(),
    fetchTikTok(),
    fetchFanvue(),
  ]);
  const data = GetSocialStatsResponse.parse({
    instagram,
    tiktok,
    fanvue,
    updatedAt: new Date().toISOString(),
  });
  cache = { at: now, data };
  res.json(data);
});

export default router;
