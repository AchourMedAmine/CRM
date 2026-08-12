'use client';

import { useState, useMemo } from 'react';
import { listings, contacts } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

const sectors = ['All', 'Salon', 'F&B', 'Clinic', 'Retail', 'Franchise'];
const sectorColors: Record<string, { bg: string; text: string }> = {
  Salon: { bg: 'rgba(236,72,153,0.15)', text: '#F472B6' },
  'F&B': { bg: 'rgba(251,146,60,0.15)', text: '#FB923C' },
  Clinic: { bg: 'rgba(34,211,238,0.15)', text: '#22D3EE' },
  Retail: { bg: 'rgba(168,85,247,0.15)', text: '#A855F7' },
  Franchise: { bg: 'rgba(74,222,128,0.15)', text: '#4ADE80' },
};

export default function ListingsPage() {
  const { user } = useAuth();
  const [activeSector, setActiveSector] = useState('All');
  
  const myListings = useMemo(() => {
    if (user?.role === 'admin') return listings;
    const brokerListingIds = new Set(contacts.filter(c => c.brokerId === user?.id).map(c => c.listingId));
    return listings.filter(l => brokerListingIds.has(l.id));
  }, [user]);

  const filtered = activeSector === 'All' ? myListings : myListings.filter((l) => l.sector === activeSector);

  return (
    <>
      <h1 className="page-title">Listings</h1>
      <p className="page-subtitle">Business listings synced from businessesforsale.ae</p>
      <div className="filter-row">
        <span className="filter-label">Sector:</span>
        {sectors.map((s) => (
          <button key={s} className={`inbox-filter-btn ${activeSector === s ? 'active' : ''}`} onClick={() => setActiveSector(s)}>{s}</button>
        ))}
      </div>
      <div className="listings-grid">
        {filtered.map((l) => {
          const sc = sectorColors[l.sector] ?? { bg: 'rgba(99,102,241,0.15)', text: '#818CF8' };
          return (
            <div key={l.id} className="listing-card">
              <span className="listing-sector-badge" style={{ background: sc.bg, color: sc.text }}>{l.sector}</span>
              <div className="listing-title">{l.title}</div>
              <div className="listing-location">📍 {l.location}</div>
              <div style={{ fontSize: '.85rem', color: '#9CA3AF' }}>{l.description}</div>
              <div className="listing-stats">
                <div className="listing-stat"><span className="label">Price</span><span className="value">{l.price}</span></div>
                <div className="listing-stat"><span className="label">Revenue</span><span className="value">{l.revenue}</span></div>
                <div className="listing-stat"><span className="label">Lease</span><span className="value">{l.lease}</span></div>
                <div className="listing-stat"><span className="label">Sector</span><span className="value">{l.sector}</span></div>
              </div>
              <div className="listing-footer">
                <span className="listing-enquiries">{l.enquiries} enquiries</span>
                <span className="listing-conversion">{l.conversionRate}% conversion</span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
