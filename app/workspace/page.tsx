'use client';

import { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import ChannelIcon from '../components/ChannelIcon';
import ScoreBadge from '../components/ScoreBadge';
import { useAuth } from '../context/AuthContext';
import {
  conversations, categoryActions,
  getContact, getBroker, getListing,
  type Channel, type Conversation, type Message,
} from '../data/mockData';

const channelFilters: ('All' | Channel)[] = ['All', 'WhatsApp', 'Instagram', 'Email', 'Web'];

// Scripted flows: customer messages first, then agent replies
const chatScripts: Record<string, { client: string; agent: string }[]> = {
  'conv-1': [
    { client: "Hi, is the salon in Dubai Marina still available? My budget is around AED 600K.", agent: "Hi Amina! Yes, the salon is still available at AED 595,000. The lease has 3 years remaining and it can be transferred. Would you like to schedule a viewing?" },
    { client: "Yes please! Can we do it tomorrow afternoon?", agent: "Of course! I have slots at 2:00 PM, 3:30 PM, or 5:00 PM tomorrow. Which works best for you?" },
    { client: "3:30 PM sounds perfect. Is there parking nearby?", agent: "Great, 3:30 PM is confirmed! Yes, there's valet parking at the building. I'll send you the exact location and a reminder tomorrow morning. See you then!" },
  ],
  'conv-2': [
    { client: "I saw your post about franchise opportunities. I want something low-investment and scalable.", agent: "Hi Adam! The Bubble Tea franchise starts at AED 450,000 for a single unit. It includes full training, branding, and supply chain setup. Would you like to see the full franchise prospectus?" },
    { client: "Yes that would be great. Do you have anything in the AED 200-300K range too?", agent: "Absolutely! We have a cloud kitchen franchise at AED 220K and a juice bar concept at AED 280K. Both are scalable with low overhead. Shall I send the brochures to your email?" },
    { client: "Yes please, send them to adam@maktoum.ae. Can we also set up a call this week?", agent: "Brochures on the way! I've booked a call with Rana, our franchise specialist, for Wednesday at 11:00 AM. I'll send a calendar invite shortly." },
  ],
  'conv-3': [
    { client: "We want to sell our dermatology clinic in Abu Dhabi. Revenue is AED 2.4M a year. We need to close within 3 months.", agent: "Dr. Faisal, thank you for reaching out. A clinic with AED 2.4M revenue is a strong listing. Nadia, our healthcare specialist, can handle the valuation. Can we schedule a meeting this week?" },
    { client: "I can do Thursday morning. Should I bring the documents?", agent: "Thursday works perfectly. Yes please — bring the financials, DHA licence, lease agreement, and equipment list. Nadia will prepare a preliminary valuation within 48 hours." },
    { client: "Excellent. Just to be clear — we need full confidentiality. Our staff doesn't know yet.", agent: "Absolutely understood. We handle every seller engagement under strict NDA. She'll send you the NDA before the meeting so it's signed beforehand. Your staff will not be contacted." },
  ],
  'conv-4': [
    { client: "What is the package price for listing #1187? Is the coffee shop still available?", agent: "Hi Laila! The coffee shop near Jumeirah (listing #1187) is listed at AED 280,000. Monthly revenue is around AED 60,000. Would you like to know more or schedule a visit?" },
    { client: "What's the monthly rent and how long is the lease?", agent: "The monthly rent is AED 18,000 with 2 years remaining and an option to renew. The landlord has been very cooperative. Would you like to see the full P&L breakdown?" },
    { client: "Yes, and can you tell me why the owner is selling?", agent: "The owner is relocating abroad — not a distress sale. The business is profitable and includes all equipment, the brand, and 12K Instagram followers. Want to schedule a viewing?" },
  ],
  'conv-5': [
    { client: "I'm interested in the Italian restaurant in DIFC. Budget is AED 1.2M. Can we schedule a viewing?", agent: "Hi Omar! Great choice. The restaurant is available at AED 1.1M with AED 3.8M revenue and 4 years on the lease. I have slots at 10:00 AM, 2:00 PM, or 4:30 PM on Thursday. I'd recommend 2:00 PM so you can see the lunch service." },
    { client: "2:00 PM Thursday it is. Will the current owner be there?", agent: "Yes, the owner will walk you through the operations. He's open to a transition period. Also, the restaurant has a full liquor licence included in the sale." },
    { client: "That's a big plus. Quick question — is the AED 1.1M price negotiable?", agent: "That's something best discussed directly with the owner during the viewing. I want to make sure you have all the facts first. I'm looping in Sophie for next steps on this." },
  ],
  'conv-6': [
    { client: "Hi! I'm looking at barbershops in Dubai. How much is the one in JLT?", agent: "Hi Sarah! The JLT barbershop is listed at AED 180,000. It has 1.5 years left on the lease, rent is AED 8,500/month, and the 3-chair setup serves 25-30 clients daily." },
    { client: "That's not bad. What's included in the AED 180K price?", agent: "Everything — 3 hydraulic chairs, washing stations, POS system, the shop fitout, trade licence, client database, and the Instagram page (3.2K followers)." },
    { client: "Interesting. I'd want to visit and see the foot traffic. Can we arrange something this weekend?", agent: "Of course! I can arrange Saturday at 11:00 AM — that's when foot traffic peaks in JLT. Should I confirm that slot?" },
  ],
};

function getNow() {
  return new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

export default function WorkspacePage() {
  const { user } = useAuth();
  const router = useRouter();

  const myConversations = useMemo(() => {
    return conversations.filter((c) => getContact(c.contactId)?.brokerId === user?.id);
  }, [user]);

  const [activeFilter, setActiveFilter] = useState<'All' | Channel>('All');
  const [selectedId, setSelectedId] = useState(myConversations[0]?.id ?? '');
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

  // The workspace is the broker view; admins belong on the global dashboard.
  useEffect(() => {
    if (user?.role === 'admin') router.replace('/');
  }, [user, router]);

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return myConversations;
    return myConversations.filter((c) => c.channel === activeFilter);
  }, [activeFilter, myConversations]);

  const selected = myConversations.find((c) => c.id === selectedId) ?? myConversations[0];
  const contact = selected ? getContact(selected.contactId) : undefined;
  const broker = contact ? getBroker(contact.brokerId) : undefined;
  const listing = contact ? getListing(contact.listingId) : undefined;
  const messages = selected ? localMessages[selected.id] ?? selected.messages : [];
  const currentIdx = selected ? scriptIndex[selected.id] ?? 0 : 0;
  const script = selected ? chatScripts[selected.id] : undefined;
  const hasMore = !!script && currentIdx < script.length;

  const getDraft = (conv: Conversation) => {
    if (draftTexts[conv.id] !== undefined) return draftTexts[conv.id];
    const s = chatScripts[conv.id];
    const idx = scriptIndex[conv.id] ?? 0;
    if (s && idx < s.length) return s[idx].agent;
    return 'All messages sent';
  };

  // Play a single round: client types → client sends → agent types → agent replies
  const playOneRound = (convId: string, scriptArr: { client: string; agent: string }[], idx: number): Promise<number> => {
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
    if (!selected || !hasMore || liveRunning) return;
    playOneRound(selected.id, script!, currentIdx);
  };

  // Auto-play: clear history and play all rounds from scratch
  const handleLiveDemo = async () => {
    if (!selected || liveRunning) return;
    const convId = selected.id;
    const scriptArr = chatScripts[convId];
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

  if (!selected) {
    return (
      <>
        <h1 className="page-title">My Workspace</h1>
        <p className="page-subtitle">No conversations are assigned to you right now.</p>
      </>
    );
  }

  return (
    <>
      <h1 className="page-title">My Workspace</h1>
      <p className="page-subtitle">{user?.name} — assigned conversations and active leads.</p>
      <div className="inbox-layout" style={{ marginTop: '20px' }}>
        {/* Conversation list */}
        <div className="inbox-list">
          <div className="inbox-list-header">
            <h3>Conversations</h3>
            <div className="inbox-filter-row">
              {channelFilters.map((f) => (
                <button key={f} className={`inbox-filter-btn ${activeFilter === f ? 'active' : ''}`} onClick={() => setActiveFilter(f)}>{f}</button>
              ))}
            </div>
          </div>
          <div className="inbox-conversations">
            {filtered.map((conv) => {
              const c = getContact(conv.contactId);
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
                </div>
              );
            })}
          </div>
        </div>

        {/* Thread */}
        <div className="inbox-thread">
          <div className="inbox-thread-header">
            <div className="inbox-thread-info">
              <h3>{contact?.name ?? 'Select a conversation'}</h3>
              <div className="inbox-thread-meta">
                <ChannelIcon channel={selected.channel} size="sm" /> {selected.channel} · {contact?.category} · Assigned to {broker?.name}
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
