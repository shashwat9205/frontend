// src/components/LongevityRadarChart.jsx

const LongevityRadarChart = ({ subScores = [] }) => {
  if (!subScores || subScores.length === 0) return null;

  const size = 340;
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = 104;
  const count = subScores.length;
  const rings = [20, 40, 60, 80, 100];

  const getPoint = (index, value) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = (Math.max(0, Math.min(100, value)) / 100) * maxRadius;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const polygonPoints = subScores
    .map((s, idx) => {
      const pt = getPoint(idx, s.score);
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="w-full flex justify-center">
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="w-full max-w-[330px] h-auto overflow-visible"
        role="img"
        aria-label="Five Sub-scores Radar Chart"
      >
        {/* Concentric grid pentagons */}
        {rings.map((ring) => {
          const pts = subScores
            .map((_, idx) => {
              const p = getPoint(idx, ring);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(' ');
          return (
            <polygon
              key={ring}
              points={pts}
              fill="none"
              stroke="rgba(30, 80, 162, 0.12)"
              strokeWidth="1"
            />
          );
        })}

        {/* Axis lines */}
        {subScores.map((s, idx) => {
          const outer = getPoint(idx, 100);
          const labelPt = getPoint(idx, 128);
          return (
            <g key={s.key}>
              <line
                x1={cx}
                y1={cy}
                x2={outer.x}
                y2={outer.y}
                stroke="rgba(30, 80, 162, 0.14)"
                strokeWidth="1"
              />
              <text
                x={labelPt.x}
                y={labelPt.y}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-[#111827] font-bold text-[10px] uppercase tracking-wider"
              >
                {s.label}
              </text>
              <text
                x={labelPt.x}
                y={labelPt.y + 13}
                textAnchor="middle"
                dominantBaseline="middle"
                className="fill-[#1E50A2] font-extrabold text-[10px] font-mono"
              >
                {s.score}/100
              </text>
            </g>
          );
        })}

        {/* Score polygon */}
        <polygon
          points={polygonPoints}
          fill="rgba(30, 80, 162, 0.2)"
          stroke="#1E50A2"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />

        {/* Vertex dots */}
        {subScores.map((s, idx) => {
          const pt = getPoint(idx, s.score);
          return (
            <circle
              key={s.key}
              cx={pt.x}
              cy={pt.y}
              r="4"
              fill="#FFFFFF"
              stroke="#1E50A2"
              strokeWidth="2"
            />
          );
        })}
      </svg>
    </div>
  );
};

export default LongevityRadarChart;
