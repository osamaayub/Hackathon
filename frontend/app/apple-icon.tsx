import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#c6f432' }}>
        <svg width="120" height="120" viewBox="0 0 64 64">
          <path d="M17 20 L31 32 L17 44" fill="none" stroke="#0b0b0c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="34" y="40" width="15" height="7" rx="3.5" fill="#0b0b0c" />
        </svg>
      </div>
    ),
    size,
  );
}
