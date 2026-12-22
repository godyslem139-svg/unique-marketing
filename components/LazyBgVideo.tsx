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
export default function LazyBgVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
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
          src={src}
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
