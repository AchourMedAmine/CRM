'use client';

import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import ChannelIcon from '../components/ChannelIcon';
import ScoreBadge from '../components/ScoreBadge';
import {
  conversations, categoryActions, brokers,
  getContact, getBroker, getListing, getConversationBroker,
  type Channel, type Conversation, type Message, type ScriptStep,
} from '../data/mockData';

const channelFilters: ('All' | Channel)[] = ['All', 'WhatsApp', 'Instagram', 'Email', 'Web'];

function getNow() {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

export default function InboxPage() {
  const [activeFilter, setActiveFilter] = useState<'All' | Channel>('All');
  const [brokerFilter, setBrokerFilter] = useState<'All' | string>('All');
  const [selectedId, setSelectedId] = useState(conversations[0].id);
  const [draftTexts, setDraftTexts] = useState<Record<string, string>>({});
  const [localMessages, setLocalMessages] = useState<Record<string, Message[]>>({});
  const [scriptIndex, setScriptIndex] = useState<Record<string, number>>({});
  const [typing, setTyping] = useState(false);
  const [clientTyping, setClientTyping] = useState(false);
  const [liveRunning, setLiveRunning] = useState(false);
  const liveAbortRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => { scrollToBottom(); }, [localMessages, selectedId, typing, clientTyping, scrollToBottom]);

  // Admin inbox: every broker's conversations, filterable by channel and by owner.
  const filtered = useMemo(() => {
    return conversations.filter((c) => {
      const channelMatch = activeFilter === 'All' || c.channel === activeFilter;
      const brokerMatch = brokerFilter === 'All' || getContact(c.contactId)?.brokerId === brokerFilter;
      return channelMatch && brokerMatch;
    });
  }, [activeFilter, brokerFilter]);

  const selected = conversations.find((c) => c.id === selectedId) ?? conversations[0];
  const contact = getContact(selected.contactId);
  const broker = contact ? getBroker(contact.brokerId) : undefined;
  const listing = contact ? getListing(contact.listingId) : undefined;
  const messages = localMessages[selected.id] ?? selected.messages;
  const currentIdx = scriptIndex[selected.id] ?? 0;
  const script = selected.script;
  const hasMore = script && currentIdx < script.length;

  const getDraft = (conv: Conversation) => {
    if (draftTexts[conv.id] !== undefined) return draftTexts[conv.id];
    const s = conv.script;
    const idx = scriptIndex[conv.id] ?? 0;
    if (s && idx < s.length) return s[idx].agent;
    return 'All messages sent';
  };

  // Play a single round: client types → client sends → agent types → agent replies
  const playOneRound = (convId: string, scriptArr: ScriptStep[], idx: number): Promise<number> => {
    return new Promise((resolve) => {
      const step = scriptArr[idx];
      // Client typing first
      setClientTyping(true);
      const clientDelay = 1000 + Math.random() * 1500;
      setTimeout(() => {
        if (liveAbortRef.current) { setClientTyping(false); resolve(-1); return; }
        setClientTyping(false);
        const clientMsg: Message = { id: `client-${Date.now()}`, from: 'contact', text: step.client, time: getNow() };
        setLocalMessages((prev) => ({
          ...prev,
          [convId]: [...(prev[convId] ?? []), clientMsg],
        }));

        // Then agent typing
        setTimeout(() => {
          if (liveAbortRef.current) { resolve(-1); return; }
          setTyping(true);
          setTimeout(() => {
            if (liveAbortRef.current) { setTyping(false); resolve(-1); return; }
            setTyping(false);
            const agentMsg: Message = { id: `agent-${Date.now()}`, from: 'assistant', text: step.agent, time: getNow() };
            setLocalMessages((prev) => ({
              ...prev,
              [convId]: [...(prev[convId] ?? []), agentMsg],
            }));
            setDraftTexts((prev) => { const n = { ...prev }; delete n[convId]; return n; });
            const nextIdx = idx + 1;
            setScriptIndex((prev) => ({ ...prev, [convId]: nextIdx }));
            resolve(nextIdx);
          }, 800);
        }, 600);
      }, clientDelay);
    });
  };

  const handleSend = () => {
    if (!hasMore || liveRunning) return;
    playOneRound(selected.id, script!, currentIdx);
  };

  // Auto-play: clear history and play all rounds from scratch
  const handleLiveDemo = async () => {
    if (liveRunning) return;
    const convId = selected.id;
    const scriptArr = selected.script;
    if (!scriptArr) return;

    liveAbortRef.current = false;
    setLiveRunning(true);
    // Clear existing messages to start fresh
    setLocalMessages((prev) => ({ ...prev, [convId]: [] }));
    setScriptIndex((prev) => ({ ...prev, [convId]: 0 }));
    let idx = 0;

    // Brief pause so the UI clears first
    await new Promise((r) => setTimeout(r, 500));

    while (idx < scriptArr.length && !liveAbortRef.current) {
      const result = await playOneRound(convId, scriptArr, idx);
      if (result === -1) break;
      idx = result;
      if (idx < scriptArr.length) {
        await new Promise((r) => setTimeout(r, 1000));
      }
    }
    setLiveRunning(false);
  };

  const handleStopLive = () => {
    liveAbortRef.current = true;
  };

  return (
    <>
      <h1 className="page-title">Inbox</h1>
      <p className="page-subtitle">
        All {conversations.length} conversations across the team, with the broker each one is assigned to.
      </p>
      <div className="inbox-layout">
        {/* Conversation list */}
        <div className="inbox-list">
          <div className="inbox-list-header">
            <h3>Conversations <span className="inbox-list-count">{filtered.length}</span></h3>
            <div className="inbox-filter-row">
              {channelFilters.map((f) => (
                <button key={f} className={`inbox-filter-btn ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>{f}</button>
              ))}
            </div>
            <div className="inbox-filter-row">
              <button className={`inbox-filter-btn ${brokerFilter === 'All' ? 'active' : ''}`} onClick={() => setBrokerFilter('All')}>All brokers</button>
              {brokers.map((b) => (
                <button key={b.id} className={`inbox-filter-btn ${brokerFilter === b.id ? 'active' : ''}`} onClick={() => setBrokerFilter(b.id)}>
                  {b.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
          <div className="inbox-conversations">
            {filtered.map((conv) => {
              const c = getContact(conv.contactId);
              const convBroker = getConversationBroker(conv);
              const lastLocal = localMessages[conv.id];
              const preview = lastLocal ? lastLocal[lastLocal.length - 1]?.text : conv.lastMessage;
              return (
                <div key={conv.id} className={`inbox-conv-card ${selectedId === conv.id ? 'active' : ''}`} onClick={() => setSelectedId(conv.id)}>
                  <div className="inbox-conv-top">
                    <span className="inbox-conv-name">{c?.name ?? 'Unknown'}</span>
                    <span className="inbox-conv-time">{conv.lastTime}</span>
                  </div>
                  <div className="inbox-conv-preview">{preview}</div>
                  <div className="inbox-conv-tags">
                    <ChannelIcon channel={conv.channel} size="sm" />
                    {c && <ScoreBadge score={c.score} />}
                    {conv.unread && !lastLocal && <span className="inbox-unread-dot" />}
                  </div>
                  {convBroker && (
                    <div className="inbox-conv-broker">
                      <img src={convBroker.avatar} alt="" className="inbox-conv-broker-avatar" />
                      <span>{convBroker.name}</span>
                    </div>
                  )}
                </div>
              );
            })}
            {filtered.length === 0 && <div className="inbox-empty">No conversations match these filters.</div>}
          </div>
        </div>

        {/* Thread */}
        <div className="inbox-thread">
          <div className="inbox-thread-header">
            <div className="inbox-thread-info">
              <h3>{contact?.name ?? 'Select a conversation'}</h3>
              <div className="inbox-thread-meta">
                <ChannelIcon channel={selected.channel} size="sm" /> {selected.channel} · {contact?.category} · Assigned to{' '}
                {broker && (
                  <span className="inbox-thread-broker">
                    <img src={broker.avatar} alt="" />
                    {broker.name}
                  </span>
                )}
              </div>
            </div>
            <span className={`inbox-state-pill state-${selected.state}`}>
              {selected.state === 'draft' ? 'Draft review' : selected.state === 'auto' ? 'Auto mode' : 'Human mode'}
            </span>
          </div>
          <div className="inbox-messages">
            {messages.map((m) => (
              <div key={m.id} className={`msg ${m.from === 'contact' ? 'msg-contact' : 'msg-assistant'}`}>
                <div className="msg-from">{m.from === 'contact' ? contact?.name : `${broker?.name}'s Assistant`}</div>
                <div>{m.text}</div>
                <div className="msg-time">{m.time}</div>
              </div>
            ))}
            {typing && (
              <div className="msg msg-assistant">
                <div className="msg-from">{broker?.name}&apos;s Assistant</div>
                <div className="typing-indicator"><span /><span /><span /></div>
              </div>
            )}
            {clientTyping && (
              <div className="msg msg-contact">
                <div className="msg-from">{contact?.name}</div>
                <div className="typing-indicator"><span /><span /><span /></div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
          <div className="inbox-composer">
            <div className="composer-label">
              <span>{selected.state === 'auto' ? 'Auto Mode' : 'AI Draft Reply'}</span>
              <small>Tone: {broker?.tone} · Compliance guardrails active</small>
            </div>
            {!liveRunning && (
              <textarea
                className="composer-textarea"
                value={getDraft(selected)}
                onChange={(e) => setDraftTexts((prev) => ({ ...prev, [selected.id]: e.target.value }))}
                disabled={!hasMore || typing || clientTyping}
              />
            )}
            {liveRunning && (
              <div className="live-demo-banner">
                <span className="live-dot" />
                <span>Live Demo running — the AI agent is handling this conversation autonomously</span>
              </div>
            )}
            <div className="composer-actions">
              {selected.state === 'auto' && hasMore && !liveRunning && (
                <button className="btn btn-live" onClick={handleLiveDemo}>
                  Live Demo
                </button>
              )}
              {liveRunning && (
                <button className="btn btn-danger" onClick={handleStopLive}>
                  Stop
                </button>
              )}
              {!liveRunning && (
                <>
                  <button className="btn btn-primary" onClick={handleSend} disabled={!hasMore || typing || clientTyping || liveRunning}>
                    {typing || clientTyping ? 'Sending…' : !hasMore ? 'Conversation complete' : 'Approve & Send'}
                  </button>
                  <button className="btn btn-secondary" disabled={!hasMore || typing || clientTyping}>Edit Draft</button>
                  <button className="btn btn-danger">Escalate</button>
                </>
              )}
            </div>
            {hasMore && !liveRunning && (
              <div className="composer-hint">
                {selected.state === 'auto'
                  ? 'Auto mode — click "Live Demo" to watch the AI handle the full conversation, or "Approve & Send" to step through manually'
                  : `Step ${currentIdx + 1} of ${script!.length} — Click "Approve & Send" to see the client reply`}
              </div>
            )}
          </div>
        </div>

        {/* Context panel */}
        <div className="inbox-context">
          <div className="context-section">
            <div className="context-section-title">Contact</div>
            <div className="context-avatar">{contact?.avatar}</div>
            <div className="context-name">{contact?.name}</div>
            <div className="context-channels">
              {contact?.channels.map((ch) => <ChannelIcon key={ch} channel={ch} size="sm" />)}
            </div>
            {contact?.phone && <div className="context-row"><span className="label">Phone</span><span className="value">{contact.phone}</span></div>}
            {contact?.email && <div className="context-row"><span className="label">Email</span><span className="value">{contact.email}</span></div>}
          </div>
          <hr className="context-divider" />
          <div className="context-section">
            <div className="context-section-title">Lead Info</div>
            <div className="context-row"><span className="label">Category</span><span className="value">{contact?.category}</span></div>
            <div className="context-row"><span className="label">Score</span>{contact && <ScoreBadge score={contact.score} />}</div>
            <div className="context-row"><span className="label">Action</span><span className="value">{contact ? categoryActions[contact.category] : ''}</span></div>
          </div>
          <hr className="context-divider" />
          <div className="context-section">
            <div className="context-section-title">Linked Listing</div>
            {listing && <>
              <div className="context-row"><span className="label">Name</span><span className="value">{listing.title}</span></div>
              <div className="context-row"><span className="label">Price</span><span className="value">{listing.price}</span></div>
              <div className="context-row"><span className="label">Revenue</span><span className="value">{listing.revenue}</span></div>
              <div className="context-row"><span className="label">Location</span><span className="value">{listing.location}</span></div>
              <div className="context-row"><span className="label">Lease</span><span className="value">{listing.lease}</span></div>
            </>}
          </div>
          <hr className="context-divider" />
          <div className="context-section">
            <div className="context-section-title">Assigned Broker</div>
            {broker && <>
              <div className="context-row"><span className="label">Name</span><span className="value">{broker.name}</span></div>
              <div className="context-row"><span className="label">Sectors</span><span className="value">{broker.sectors.join(', ')}</span></div>
              <div className="context-row"><span className="label">AI Mode</span><span className={`inbox-state-pill state-${broker.aiMode}`}>{broker.aiMode}</span></div>
            </>}
          </div>
        </div>
      </div>
    </>
  );
}
