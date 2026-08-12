'use client';

import { useState, useMemo } from 'react';
import ChannelIcon from '../components/ChannelIcon';
import ScoreBadge from '../components/ScoreBadge';
import { contacts, getBroker, getListing } from '../data/mockData';
import { useAuth } from '../context/AuthContext';

export default function ContactsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const isAdmin = user?.role === 'admin';

  const myContacts = useMemo(() => {
    if (isAdmin) return contacts;
    return contacts.filter(c => c.brokerId === user?.id);
  }, [isAdmin, user]);

  const filtered = myContacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <h1 className="page-title">Contacts</h1>
      <p className="page-subtitle">
        {isAdmin
          ? 'Every contact in the CRM, with the broker each one is assigned to.'
          : 'The contacts assigned to you, unified across channels.'}
      </p>
      <div className="contacts-grid">
        <div className="contacts-header">
          <span style={{ fontSize: '.88rem', color: '#9CA3AF' }}>
            {filtered.length === myContacts.length
              ? `${myContacts.length} contacts`
              : `${filtered.length} of ${myContacts.length} contacts`}
          </span>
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
              {isAdmin && <th>Broker</th>}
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
                      {c.channels.length > 1 && <span className="merge-indicator">Merged</span>}
                    </div>
                  </td>
                  <td style={{ fontSize: '.85rem' }}>{c.category}</td>
                  <td><ScoreBadge score={c.score} /></td>
                  {isAdmin && (
                    <td>
                      <div className="contact-broker-cell">
                        {broker && <img src={broker.avatar} alt="" className="contact-broker-avatar" />}
                        <span>{broker?.name}</span>
                      </div>
                    </td>
                  )}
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
