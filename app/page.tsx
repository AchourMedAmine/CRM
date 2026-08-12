'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import KPICard from './components/KPICard';
import ActivityFeed from './components/ActivityFeed';
import ScoreBadge from './components/ScoreBadge';
import ChannelIcon from './components/ChannelIcon';
import { useAuth } from './context/AuthContext';
import {
  dashboardKPIs, channelDistribution, scoreDistribution,
  activityFeed, listings, brokers, getBrokerStats, type Score,
} from './data/mockData';

const channelColors: Record<string, string> = {
  WhatsApp: '#25D366', Instagram: '#E1306C', Email: '#3B82F6', Web: '#8B5CF6',
};
const scoreColors: Record<string, string> = {
  Hot: '#EF4444', Warm: '#F59E0B', Cold: '#6B7280',
};

export default function Dashboard() {
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user?.role === 'broker') {
      router.push('/workspace');
    }
  }, [user, router]);

  const topListings = [...listings].sort((a, b) => b.enquiries - a.enquiries).slice(0, 5);

  if (user?.role === 'broker') return null; // Prevent flash

  return (
    <>
      <h1 className="page-title">Dashboard</h1>
      <p className="page-subtitle">Overview of your CRM activity and performance</p>

      <div className="kpi-grid">
        <KPICard label={dashboardKPIs.totalLeads.label} value={dashboardKPIs.totalLeads.value} change={dashboardKPIs.totalLeads.change} icon="leads" />
        <KPICard label={dashboardKPIs.activeConversations.label} value={dashboardKPIs.activeConversations.value} change={dashboardKPIs.activeConversations.change} icon="conversations" />
        <KPICard label={dashboardKPIs.meetingsToday.label} value={dashboardKPIs.meetingsToday.value} change={dashboardKPIs.meetingsToday.change} icon="meetings" />
        <KPICard label={dashboardKPIs.conversionRate.label} value={`${dashboardKPIs.conversionRate.value}%`} change={dashboardKPIs.conversionRate.change} icon="rate" />
        <KPICard label={dashboardKPIs.avgResponseTime.label} value={dashboardKPIs.avgResponseTime.value} change={dashboardKPIs.avgResponseTime.change} icon="time" />
        <KPICard label={dashboardKPIs.revenue.label} value={dashboardKPIs.revenue.value} change={dashboardKPIs.revenue.change} icon="revenue" />
      </div>

      <div className="dash-grid">
        <div className="card">
          <h3 className="card-title">Leads by Channel</h3>
          <div className="channel-bar-wrap">
            {channelDistribution.map((ch) => (
              <div key={ch.channel} className="channel-bar-row">
                <span className="channel-bar-label">
                  <ChannelIcon channel={ch.channel} size="sm" />
                  {ch.channel}
                </span>
                <div className="channel-bar">
                  <div className="channel-bar-fill" style={{ width: `${ch.pct}%`, background: channelColors[ch.channel] }} />
                </div>
                <span className="channel-bar-value">{ch.leads} ({ch.pct}%)</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Lead Score Distribution</h3>
          <div className="score-dist">
            {scoreDistribution.map((s) => (
              <div key={s.score} className="score-dist-row">
                <span className="score-dist-label"><ScoreBadge score={s.score as Score} /></span>
                <div className="score-dist-bar">
                  <div className="score-dist-fill" style={{ width: `${s.pct}%`, background: scoreColors[s.score] }} />
                </div>
                <span className="score-dist-count">{s.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Workload by Broker</h3>
          <table className="listings-table">
            <thead>
              <tr><th>Broker</th><th>Inbox</th><th>Contacts</th><th>Open leads</th><th>Open pipeline</th></tr>
            </thead>
            <tbody>
              {brokers.map((b) => {
                const stats = getBrokerStats(b.id);
                return (
                  <tr key={b.id}>
                    <td>
                      <div className="broker-cell">
                        <img src={b.avatar} alt="" className="broker-cell-avatar" />
                        <div>
                          <div style={{ fontWeight: 600 }}>{b.name}</div>
                          <div className="broker-cell-sectors">{b.sectors.join(' · ')}</div>
                        </div>
                      </div>
                    </td>
                    <td>{stats.conversations}</td>
                    <td>{stats.contacts}</td>
                    <td>{stats.activeLeads}</td>
                    <td style={{ color: '#818CF8', fontWeight: 600 }}>{stats.pipelineValue}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3 className="card-title">Top Listings by Enquiries</h3>
          <table className="listings-table">
            <thead>
              <tr><th>Listing</th><th>Enquiries</th><th>Conv %</th><th>Price</th></tr>
            </thead>
            <tbody>
              {topListings.map((l) => (
                <tr key={l.id}>
                  <td style={{ fontWeight: 600 }}>{l.title}</td>
                  <td>{l.enquiries}</td>
                  <td style={{ color: '#22C55E' }}>{l.conversionRate}%</td>
                  <td style={{ color: '#9CA3AF' }}>{l.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <ActivityFeed events={activityFeed} />
      </div>
    </>
  );
}
