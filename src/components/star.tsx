/* The star of "per aspera ad astra": eight points, long on the compass
 * directions and short between, so it reads as a guiding star and not a sparkle. */
const STAR_POINTS = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 16; i++) {
    const angle = (Math.PI / 8) * i - Math.PI / 2;
    const r = i % 4 === 0 ? 11.5 : i % 2 === 0 ? 6.2 : 2.7;
    pts.push(`${(12 + r * Math.cos(angle)).toFixed(2)},${(12 + r * Math.sin(angle)).toFixed(2)}`);
  }
  return pts.join(' ');
})();

export function Star({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className={className}>
      <polygon points={STAR_POINTS} fill="currentColor" />
    </svg>
  );
}
