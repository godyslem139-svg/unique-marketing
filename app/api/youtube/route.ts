// app/api/youtube/route.ts
import { NextResponse } from "next/server";
import { fetchChannelVideos } from "@/lib/youtube";

export const revalidate = 3600; // تحديث الفيديوهات تلقائياً كل ساعة

export async function GET() {
  // An empty list is a normal answer here: the gallery keeps the baked-in videos.
  const videos = await fetchChannelVideos();
  return NextResponse.json({ videos });
}
