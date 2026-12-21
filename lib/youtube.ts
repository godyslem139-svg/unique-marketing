// Server-side fetch of the channel's latest uploads.
// The media pages call this while rendering, so the video list and the
// descriptions that go with it are in the HTML that crawlers receive instead of
// only appearing after a client-side request to /api/youtube.

export interface VideoItem {
  id: string;
  title: string;
  published?: string;
  views?: string;
  thumbnail: string;
}

const CHANNEL_URL = "https://www.youtube.com/@unique_ws";

export async function fetchChannelVideos(): Promise<VideoItem[]> {
  try {
    // 1. Channel page, to read the channel id out of the markup
    const pageRes = await fetch(CHANNEL_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept-Language": "ar,en;q=0.9",
      },
      next: { revalidate: 3600 },
    });

    const html = await pageRes.text();
    const channelIdMatch =
      html.match(/"channelId":"(UC[a-zA-Z0-9_-]{22})"/) ||
      html.match(/<meta itemprop="identifier" content="(UC[a-zA-Z0-9_-]{22})">/);

    if (!channelIdMatch) return [];
    const channelId = channelIdMatch[1];

    // 2. Official RSS feed for the channel
    const rssRes = await fetch(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`,
      { next: { revalidate: 3600 } }
    );
    const xml = await rssRes.text();

    return xml
      .split("<entry>")
      .slice(1)
      .map((entry) => {
        const videoId = entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/)?.[1] || "";
        const rawTitle = entry.match(/<title>(.*?)<\/title>/)?.[1] || "";
        const title = rawTitle
          .replace(/&amp;/g, "&")
          .replace(/&quot;/g, '"')
          .replace(/&#39;/g, "'");
        const published = entry.match(/<published>(.*?)<\/published>/)?.[1] || "";
        const views = entry.match(/views="(\d+)"/)?.[1] || "0";

        return {
          id: videoId,
          title,
          published,
          views,
          thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
        };
      })
      .filter((v) => v.id);
  } catch {
    return [];
  }
}
