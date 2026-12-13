// Each event gets a stable accent colour from its title, so the same event always looks the same.
const accents = [
  { glow: '#c6f432', ink: '#c6f432' }, // lime
  { glow: '#38bdf8', ink: '#7dd3fc' }, // sky
  { glow: '#f97316', ink: '#fdba74' }, // orange
  { glow: '#a78bfa', ink: '#c4b5fd' }, // violet
  { glow: '#f43f5e', ink: '#fda4af' }, // rose
  { glow: '#2dd4bf', ink: '#5eead4' }, // teal
];

function hash(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h;
}

/** Generated cover art for an event: a dark tile with a coloured glow, a dot grid and the event name. */
export function EventBanner({ title, className = 'h-44' }: { title: string; className?: string }) {
  const n = hash(title);
  const { glow, ink } = accents[n % accents.length];
  const x = 55 + (n % 40);
  return (
    <div
      className={`relative isolate flex items-end overflow-hidden bg-[#0d0d0e] ${className}`}
      style={{ backgroundImage: `radial-gradient(70% 90% at ${x}% 0%, ${glow}55, transparent 70%)` }}
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(rgba(255,255,255,0.14)_1px,transparent_1px)] [background-size:1rem_1rem] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <svg aria-hidden className="absolute -right-6 -bottom-10 -z-10 size-48 opacity-25" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="48" stroke={ink} strokeWidth="0.6" />
        <circle cx="50" cy="50" r="34" stroke={ink} strokeWidth="0.6" />
        <circle cx="50" cy="50" r="20" stroke={ink} strokeWidth="0.6" />
      </svg>
      <p className="font-heading line-clamp-2 p-5 text-2xl leading-[1.1] font-bold tracking-tight text-white">{title}</p>
    </div>
  );
}
