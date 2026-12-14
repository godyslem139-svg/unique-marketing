import { blogFeed } from '@/lib/feed'

// Refreshes every 10 minutes, like the blog pages
export const revalidate = 600

export function GET() {
  return blogFeed('en')
}
