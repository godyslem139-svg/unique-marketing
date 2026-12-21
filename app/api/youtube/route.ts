// app/api/youtube/route.ts
import { NextResponse } from "next/server";
import { fetchChannelVideos } from "@/lib/youtube";

export const revalidate = 3600; // تحديث الفيديوهات تلقائياً كل ساعة

export async function GET() {
  const videos = await fetchChannelVideos();
  if (videos.length === 0) {
    return NextResponse.json({ videos: [], error: "Failed to fetch YouTube videos" }, { status: 500 });
  }
  return NextResponse.json({ videos });
}
