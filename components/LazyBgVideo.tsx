'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Background video that only loads when it is close to the viewport.
 *
 * The Sanity-driven city pages ship hero background videos straight from the
 * CMS. Several of them are tens of megabytes and the plain <video autoPlay>
 * downloaded every one of them on first paint, on mobile, before the visitor
 * had scrolled anywhere. This waits until the block is within a screen of the
 * viewport, then mounts the video with preload="none" so the browser fetches
 * only what it plays.
 */

// CMS background videos, re-encoded from 4K to 720p. The originals are kept in
// public/videos/original/ and in the CMS; these are the ones we ship.
const LOCAL_VIDEOS: Record<string, string> = {
  'e005511b12a9f839b604845d89f78b9817c5b1ba': '/videos/e005511b12a9f839b604845d89f78b9817c5b1ba.mp4',
  '8bf8807a70d20523386ee6785f9eb71adb7c3cf6': '/videos/8bf8807a70d20523386ee6785f9eb71adb7c3cf6.mp4',
  '3deba12d386c7f8ea268cb3fc8f49638cbaa3be8': '/videos/3deba12d386c7f8ea268cb3fc8f49638cbaa3be8.mp4',
}

function localise(src: string): string {
  for (const id of Object.keys(LOCAL_VIDEOS)) {
    if (src.includes(id)) return LOCAL_VIDEOS[id]
  }
  return src
}

export default function LazyBgVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const localSrc = localise(src)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === 'undefined') {
      setShow(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true)
          io.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="absolute inset-0 w-full h-full z-0 overflow-hidden">
      {show ? (
        <video
          src={localSrc}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          className={className}
        />
      ) : null}
      <div className="absolute inset-0 bg-black/60" />
    </div>
  )
}
