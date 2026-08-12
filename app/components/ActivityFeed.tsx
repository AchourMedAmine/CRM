import { ActivityEvent } from '../data/mockData';

const typeColors: Record<string, string> = {
  lead: '#6366F1',
  message: '#3B82F6',
  meeting: '#10B981',
  escalation: '#F59E0B',
  deal: '#22C55E',
};

export default function ActivityFeed({ events }: { events: ActivityEvent[] }) {
  return (
    <div className="activity-feed">
      <h3 className="activity-feed-title">Recent Activity</h3>
      <div className="activity-list">
        {events.map((event) => {
          const color = typeColors[event.type] ?? '#6366F1';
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
