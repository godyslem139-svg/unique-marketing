import { ImageResponse } from 'next/og'

// Shared social preview card (og:image) for every page; the audit found none sitewide.
export const ogSize = { width: 1200, height: 630 }
export const ogAlt = 'UNIQUE Digital Agency: SEO, web design and digital marketing'

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #000000 0%, #0b1220 60%, #0f2a5c 100%)',
          color: '#ffffff',
        }}
      >
        <div style={{ fontSize: 34, color: '#22d3ee', letterSpacing: 6, marginBottom: 24 }}>
          UNIQUEE-WS.COM
        </div>
        <div style={{ fontSize: 92, fontWeight: 800, lineHeight: 1.05 }}>UNIQUE Digital Agency</div>
        <div style={{ fontSize: 40, color: '#cbd5e1', marginTop: 28 }}>
          SEO · AI Search (GEO) · Web Design · E-commerce
        </div>
        <div style={{ fontSize: 30, color: '#94a3b8', marginTop: 48 }}>
          Egypt · Saudi Arabia · UAE · Kuwait
        </div>
      </div>
    ),
    { ...ogSize }
  )
}
