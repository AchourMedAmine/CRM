'use client';

import { useState, useMemo } from 'react';
import ChannelIcon from '../components/ChannelIcon';
import ScoreBadge from '../components/ScoreBadge';
import { contacts, getBroker, getListing } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

export default function ContactsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  
  const myContacts = useMemo(() => {
    if (user?.role === 'admin') return contacts;
    return contacts.filter(c => c.brokerId === user?.id);
  }, [user]);

  const filtered = myContacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h1 className="page-title">Contacts</h1>
      <p className="page-subtitle">Unified contact records with identity resolution across channels</p>
      <div className="contacts-grid">
        <div className="contacts-header">
          <span style={{ fontSize: '.88rem', color: '#9CA3AF' }}>{contacts.length} contacts</span>
          <input
            className="contacts-search"
            placeholder="Search contacts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <table className="contacts-table">
          <thead>
            <tr>
              <th>Contact</th>
              <th>Channels</th>
              <th>Category</th>
              <th>Score</th>
              <th>Broker</th>
              <th>Listing</th>
              <th>Conversations</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => {
              const broker = getBroker(c.brokerId);
              const listing = getListing(c.listingId);
              return (
                <tr key={c.id}>
                  <td>
                    <div className="contact-cell">
                      <div className="contact-avatar">{c.avatar}</div>
                      <div>
                        <div className="contact-name">{c.name}</div>
                        <div className="contact-email">{c.email ?? c.phone ?? ''}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="channels-cell">
                      {c.channels.map((ch) => <ChannelIcon key={ch} channel={ch} size="sm" />)}
                      {c.channels.length > 1 && <span className="merge-indicator">✓ Merged</span>}
                    </div>
                  </td>
                  <td style={{ fontSize: '.85rem' }}>{c.category}</td>
                  <td><ScoreBadge score={c.score} /></td>
                  <td style={{ fontSize: '.85rem' }}>{broker?.name}</td>
                  <td style={{ fontSize: '.85rem', color: '#9CA3AF' }}>{listing?.title}</td>
                  <td style={{ textAlign: 'center' }}>{c.totalConversations}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
