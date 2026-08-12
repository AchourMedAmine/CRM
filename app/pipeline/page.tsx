'use client';

import { useMemo, useState } from 'react';
import ChannelIcon from '../components/ChannelIcon';
import ScoreBadge from '../components/ScoreBadge';
import { pipelineLeads, brokers, getBroker, type PipelineStage } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const stages: PipelineStage[] = ['New', 'Qualified', 'Meeting Booked', 'Viewing Done', 'Offer', 'Closed Won', 'Closed Lost'];
const stageColors: Record<string, string> = {
  'New': '#6366F1', 'Qualified': '#3B82F6', 'Meeting Booked': '#8B5CF6',
  'Viewing Done': '#F59E0B', 'Offer': '#22C55E', 'Closed Won': '#10B981', 'Closed Lost': '#EF4444',
};

export default function PipelinePage() {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [brokerFilter, setBrokerFilter] = useState<'All' | string>('All');

  const myLeads = useMemo(() => {
    if (!isAdmin) return pipelineLeads.filter(l => l.brokerId === user?.id);
    if (brokerFilter === 'All') return pipelineLeads;
    return pipelineLeads.filter(l => l.brokerId === brokerFilter);
  }, [isAdmin, brokerFilter, user]);

  return (
    <>
      <h1 className="page-title">Pipeline</h1>
      <p className="page-subtitle">
        {isAdmin
          ? `${myLeads.length} leads across the whole team — from first contact to closed deal.`
          : `Your ${myLeads.length} leads — from first contact to closed deal.`}
      </p>
      {isAdmin && (
        <div className="filter-row">
          <span className="filter-label">Broker:</span>
          <button className={`inbox-filter-btn ${brokerFilter === 'All' ? 'active' : ''}`} onClick={() => setBrokerFilter('All')}>All brokers</button>
          {brokers.map((b) => (
            <button key={b.id} className={`inbox-filter-btn ${brokerFilter === b.id ? 'active' : ''}`} onClick={() => setBrokerFilter(b.id)}>
              {b.name}
            </button>
          ))}
        </div>
      )}
      <div className="pipeline-board">
        {stages.map((stage) => {
          const leads = myLeads.filter((l) => l.stage === stage);
          return (
            <div key={stage} className="pipeline-column">
              <div className="pipeline-col-header">
                <span className="pipeline-col-title" style={{ color: stageColors[stage] }}>{stage}</span>
                <span className="pipeline-col-count">{leads.length}</span>
              </div>
              {leads.map((lead) => {
                const broker = getBroker(lead.brokerId);
                return (
                  <div key={lead.id} className="pipeline-card">
                    <div className="pipeline-card-name">{lead.contactName}</div>
                    <div className="pipeline-card-listing">{lead.listingTitle}</div>
                    <div className="pipeline-card-tags">
                      <ChannelIcon channel={lead.channel} size="sm" />
                      <ScoreBadge score={lead.score} />
                    </div>
                    <div className="pipeline-card-footer">
                      <span className="pipeline-card-value">{lead.value}</span>
                      {lead.daysInStage > 0 && <span className="pipeline-card-days">{lead.daysInStage}d in stage</span>}
                    </div>
                    {isAdmin && broker && (
                      <div className="pipeline-card-broker">
                        <img src={broker.avatar} alt="" className="pipeline-card-broker-avatar" />
                        {broker.name}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </>
  );
}
