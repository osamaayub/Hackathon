import { ImageResponse } from 'next/og';

export const alt = 'Hackathon: build, compete, ship it.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          color: '#fff',
          background: 'radial-gradient(circle at 85% 10%, #2f3d0a 0%, #0b0b0c 55%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#c6f432',
              color: '#0b0b0c',
              fontSize: 36,
              fontWeight: 800,
            }}
          >
            {'>_'}
          </div>
          <div style={{ fontSize: 40, fontWeight: 800 }}>hackathon.</div>
        </div>
        <div style={{ marginTop: 48, fontSize: 92, fontWeight: 800, lineHeight: 1.05 }}>Build. Compete. Ship it.</div>
        <div style={{ marginTop: 24, fontSize: 34, color: '#c6f432' }}>
          Join hackathons, form a team, and submit your project.
        </div>
      </div>
    ),
    size,
  );
}
