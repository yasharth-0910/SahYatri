// Records arrive newest first; draw oldest to newest.
export default function Sparkline({ records }) {
  const points = records.slice(0, 20).reverse();
  if (points.length < 2) return <div className="spark" />;
  const line = points
    .map((r, i) => `${(i / (points.length - 1)) * 100},${30 - Math.min(1, r.occupancy / r.capacity) * 28}`)
    .join(' ');
  return (
    <svg className="spark" viewBox="0 0 100 32" preserveAspectRatio="none" aria-hidden="true">
      <polygon points={`0,32 ${line} 100,32`} fill="currentColor" opacity="0.12" />
      <polyline points={line} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
