'use client';

import { brokers } from '../data/mockData';

const modeStyles: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  draft: { bg: 'rgba(245,158,11,0.15)', text: '#FBBF24', dot: '#F59E0B', label: 'Draft Mode' },
  auto: { bg: 'rgba(34,197,94,0.15)', text: '#4ADE80', dot: '#22C55E', label: 'Auto Mode' },
  human: { bg: 'rgba(99,102,241,0.15)', text: '#818CF8', dot: '#6366F1', label: 'Human Only' },
};

export default function BrokersPage() {
  return (
    <>
      <h1 className="page-title">Brokers</h1>
      <p className="page-subtitle">Team performance, AI mode status, and tone calibration</p>
      <div className="brokers-grid">
        {brokers.map((b) => {
          const mode = modeStyles[b.aiMode];
          return (
            <div key={b.id} className="broker-card">
              <div className="broker-header">
                <div className="broker-avatar">
                  <img src={b.avatar} alt={b.name} className="broker-avatar-img" />
                </div>
                <div>
                  <div className="broker-name">{b.name}</div>
                  <div className="broker-sectors">{b.sectors.join(' · ')}</div>
                </div>
              </div>
              <div className="broker-stats">
                <div className="broker-stat"><span className="value">{b.activeLeads}</span><span className="label">Active Leads</span></div>
                <div className="broker-stat"><span className="value">{b.meetingsToday}</span><span className="label">Meetings</span></div>
                <div className="broker-stat"><span className="value">{b.closedDeals}</span><span className="label">Deals Closed</span></div>
              </div>
              <div className="broker-details">
                <div className="broker-detail-row"><span className="label">Languages</span><span className="value">{b.languages.join(', ')}</span></div>
                <div className="broker-detail-row">
                  <span className="label">AI Mode</span>
                  <span className="ai-mode-badge" style={{ background: mode.bg, color: mode.text }}>
                    <span className="ai-mode-dot" style={{ background: mode.dot }} />
                    {mode.label}
                  </span>
                </div>
                <div className="broker-detail-row"><span className="label">Tone</span><span className="value">{b.tone}</span></div>
                <div>
                  <div className="broker-detail-row"><span className="label">Tone Calibration</span><span className="value">{b.toneCalibration}%</span></div>
                  <div className="tone-bar"><div className="tone-bar-fill" style={{ width: `${b.toneCalibration}%` }} /></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
