import { ImageResponse } from 'next/og'
import { siteConfig } from '@/lib/site'

export const runtime = 'edge'
export const alt = `${siteConfig.name} — Digital Transformation Consultancy`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#0a0b0a',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: '#f4f7f5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#10b981',
              fontSize: 34,
              fontWeight: 700,
            }}
          >
            H
          </div>
          <div style={{ color: '#f4f7f5', fontSize: 34, fontWeight: 600 }}>{siteConfig.name}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              color: '#10b981',
              fontSize: 24,
              fontWeight: 500,
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 999, background: '#10b981' }} />
            Digital Transformation Consultancy
          </div>
          <div
            style={{
              color: '#f4f7f5',
              fontSize: 68,
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              maxWidth: 900,
            }}
          >
            Transforming businesses through technology
          </div>
        </div>

        <div style={{ color: '#a2aaa5', fontSize: 26, maxWidth: 900 }}>
          Strategy · AI &amp; Automation · Software · Digital Presence · Support
        </div>
      </div>
    ),
    { ...size },
  )
}
