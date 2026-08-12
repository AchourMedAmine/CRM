import { ActivityEvent } from '../data/mockData';

const typeIcons: Record<string, { emoji: string; color: string }> = {
  lead: { emoji: '👤', color: '#6366F1' },
  message: { emoji: '💬', color: '#3B82F6' },
  meeting: { emoji: '📅', color: '#10B981' },
  escalation: { emoji: '⚠️', color: '#F59E0B' },
  deal: { emoji: '🎉', color: '#22C55E' },
};

export default function ActivityFeed({ events }: { events: ActivityEvent[] }) {
  return (
    <div className="activity-feed">
      <h3 className="activity-feed-title">Recent Activity</h3>
      <div className="activity-list">
        {events.map((event) => {
          const { color } = typeIcons[event.type];
          return (
            <div key={event.id} className="activity-item">
              <div className="activity-dot" style={{ background: color }} />
              <div className="activity-content">
                <p className="activity-text">{event.text}</p>
                <span className="activity-time">{event.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
