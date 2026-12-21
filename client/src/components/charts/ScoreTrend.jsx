// ScoreTrend — chronological interview-score sparkline.
// Pure presentation: renders exactly the points the analytics API returns.
// Colours are pulled from the product's brand palette (sage / ink / danger).
import { formatDate } from '../../utils/helpers';

export default function ScoreTrend({ points = [], height = 100, className, title }) {
  if (points.length === 0) return null;

  const maxScore = 100;
  const minScore = 0;
  const padX = 20;
  const padY = 16;
  const innerWidth = 400;
  const innerHeight = height - padY * 2;

  const pointsScaled = points.map((p) => ({
    ...p,
    overallScore: Math.max(minScore, Math.min(maxScore, p.overallScore)),
  }));

  const x = (i) =>
    (i / Math.max(points.length - 1, 1)) * innerWidth + padX;
  const y = (score) =>
    padY + ((maxScore - score) / (maxScore - minScore || 1)) * innerHeight;

  const path = pointsScaled
    .map((_, i) => (i === 0 ? 'M' : 'L'), x(i), y(_.overallScore))
    .join(' ');

  const min = Math.min(...pointsScaled.map((p) => p.overallScore));
  const max = Math.max(...pointsScaled.map((p) => p.overallScore));

  return (
    <svg
      viewBox={`0 0 ${innerWidth + padX * 2} ${height}`}
      role="img"
      aria-label={title
        ? `Score progression: ${title}`
        : `Score progression across ${points.length} interviews`}
    >
      {/* Grid lines at 25%, 50%, 75% */}
      {[0.25, 0.5, 0.75].map((fraction) => (
        <line
          key={fraction}
          x1={padX}
          x2={innerWidth + padX}
          y1={padY + fraction * innerHeight}
          y2={padY + fraction * innerHeight}
          stroke="#e2e8f0"
          strokeDasharray="2 4"
          strokeWidth="1"
        />
      ))}

      <path
        d={pointsScaled
          .map((_, i) => (i === 0 ? 'M' : 'L'), x(i), y(_.overallScore))
          .join(' ')}
        fill="none"
        stroke="#1e40af"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {pointsScaled.map((point, index) => (
        <g key={point.interviewId ?? index}>
          <circle
            cx={x(index)}
            cy={y(_.overallScore)}
            r="5"
            fill="#1e40af"
            stroke="#ffffff"
            strokeWidth="2"
          />
          <title>
            {`${formatDate(point.completedAt)} — ${point.overallScore}/100`}
          </title>
        </g>
      ))}
    </svg>
  );
}