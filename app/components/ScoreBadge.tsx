import { Score } from '../data/mockData';

const scoreColors: Record<Score, { bg: string; text: string; dot: string }> = {
  Hot: { bg: 'rgba(239, 68, 68, 0.15)', text: '#F87171', dot: '#EF4444' },
  Warm: { bg: 'rgba(245, 158, 11, 0.15)', text: '#FBBF24', dot: '#F59E0B' },
  Cold: { bg: 'rgba(107, 114, 128, 0.15)', text: '#9CA3AF', dot: '#6B7280' },
};

export default function ScoreBadge({ score }: { score: Score }) {
  const c = scoreColors[score];
  return (
    <span className="score-badge" style={{ background: c.bg, color: c.text }}>
      <span className="score-dot" style={{ background: c.dot }} />
      {score}
    </span>
  );
}
