// ─── Types ──────────────────────────────────────────────────────────
export type Channel = 'WhatsApp' | 'Instagram' | 'Email' | 'Web';
export type Score = 'Hot' | 'Warm' | 'Cold';
export type Category =
  | 'Buyer – active'
  | 'Buyer – exploring'
  | 'Seller'
  | 'Listing question'
  | 'Franchise/investor'
  | 'Partner/broker'
  | 'Out of scope/spam';
export type ConversationState = 'draft' | 'auto' | 'human';
export type PipelineStage =
  | 'New'
  | 'Qualified'
  | 'Meeting Booked'
  | 'Viewing Done'
  | 'Offer'
  | 'Closed Won'
  | 'Closed Lost';

export interface Message {
  id: string;
  from: 'assistant' | 'contact';
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  contactId: string;
  channel: Channel;
  state: ConversationState;
  unread: boolean;
  lastMessage: string;
  lastTime: string;
  messages: Message[];
}

export interface Contact {
  id: string;
  name: string;
  avatar: string;
  channels: Channel[];
  phone?: string;
  email?: string;
  instagram?: string;
  category: Category;
  score: Score;
  brokerId: string;
  listingId: string;
  totalConversations: number;
  createdAt: string;
}

export interface Listing {
  id: string;
  title: string;
  sector: string;
  price: string;
  revenue: string;
  location: string;
  lease: string;
  enquiries: number;
  conversionRate: number;
  description: string;
}

export interface Broker {
  id: string;
  name: string;
  avatar: string;
  sectors: string[];
  languages: string[];
  aiMode: ConversationState;
  toneCalibration: number;
  activeLeads: number;
  meetingsToday: number;
  closedDeals: number;
  tone: string;
}

export interface PipelineLead {
  id: string;
  contactName: string;
  listingTitle: string;
  score: Score;
  channel: Channel;
  brokerId: string;
  stage: PipelineStage;
  daysInStage: number;
  value: string;
}

export interface ActivityEvent {
  id: string;
  type: 'lead' | 'message' | 'meeting' | 'escalation' | 'deal';
  text: string;
  time: string;
  channel?: Channel;
}

// ─── Brokers ────────────────────────────────────────────────────────
export const brokers: Broker[] = [
  {
    id: 'b1',
    name: 'Sophie Laurent',
    avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Sophie&backgroundColor=transparent',
    sectors: ['F&B', 'Salons', 'Retail'],
    languages: ['English', 'Arabic', 'French'],
    aiMode: 'draft',
    toneCalibration: 78,
    activeLeads: 14,
    meetingsToday: 3,
    closedDeals: 23,
    tone: 'Friendly, concise, professional',
  },
  {
    id: 'b2',
    name: 'Rana Al-Farsi',
    avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Rana&backgroundColor=transparent',
    sectors: ['Franchise', 'Investment'],
    languages: ['English', 'Arabic'],
    aiMode: 'auto',
    toneCalibration: 92,
    activeLeads: 9,
    meetingsToday: 2,
    closedDeals: 18,
    tone: 'High-touch, direct, consultative',
  },
  {
    id: 'b3',
    name: 'Nadia Karim',
    avatar: 'https://api.dicebear.com/9.x/micah/svg?seed=Nadia&backgroundColor=transparent',
    sectors: ['Clinics', 'Healthcare'],
    languages: ['English'],
    aiMode: 'human',
    toneCalibration: 45,
    activeLeads: 7,
    meetingsToday: 1,
    closedDeals: 31,
    tone: 'Trustworthy, factual, measured',
  },
];

// ─── Listings ───────────────────────────────────────────────────────
export const listings: Listing[] = [
  {
    id: 'l1',
    title: 'Premium Ladies Salon',
    sector: 'Salon',
    price: 'AED 595,000',
    revenue: 'AED 1.3M',
    location: 'Dubai Marina',
    lease: '3 years remaining',
    enquiries: 34,
    conversionRate: 18,
    description: '5-seater salon in prime Marina location with established clientele.',
  },
  {
    id: 'l2',
    title: 'Bubble Tea Franchise',
    sector: 'Franchise',
    price: 'AED 450,000',
    revenue: 'N/A (new)',
    location: 'UAE-wide',
    lease: 'Franchisor terms',
    enquiries: 22,
    conversionRate: 12,
    description: 'Multi-unit franchise opportunity with proven concept.',
  },
  {
    id: 'l3',
    title: 'Dermatology Clinic',
    sector: 'Clinic',
    price: 'AED 3,200,000',
    revenue: 'AED 2.4M',
    location: 'Abu Dhabi',
    lease: '5 years remaining',
    enquiries: 11,
    conversionRate: 27,
    description: 'Fully licensed clinic with DHA approval and 4 doctors on staff.',
  },
  {
    id: 'l4',
    title: 'Specialty Coffee Shop',
    sector: 'F&B',
    price: 'AED 280,000',
    revenue: 'AED 720,000',
    location: 'Jumeirah',
    lease: '2 years remaining',
    enquiries: 45,
    conversionRate: 9,
    description: 'Trendy third-wave coffee shop near Jumeirah Beach.',
  },
  {
    id: 'l5',
    title: 'Italian Restaurant',
    sector: 'F&B',
    price: 'AED 1,100,000',
    revenue: 'AED 3.8M',
    location: 'DIFC',
    lease: '4 years remaining',
    enquiries: 18,
    conversionRate: 22,
    description: 'High-end Italian dining in DIFC with strong weekend traffic.',
  },
  {
    id: 'l6',
    title: 'Men\'s Barbershop',
    sector: 'Salon',
    price: 'AED 180,000',
    revenue: 'AED 480,000',
    location: 'JLT',
    lease: '1.5 years remaining',
    enquiries: 28,
    conversionRate: 14,
    description: 'Walk-in barbershop with 3 chairs in busy JLT cluster.',
  },
  {
    id: 'l7',
    title: 'Pharmacy Chain (3 branches)',
    sector: 'Clinic',
    price: 'AED 4,500,000',
    revenue: 'AED 6.1M',
    location: 'Sharjah',
    lease: 'Various',
    enquiries: 6,
    conversionRate: 33,
    description: 'Profitable pharmacy chain with DHA licences across 3 locations.',
  },
  {
    id: 'l8',
    title: 'Fashion Boutique',
    sector: 'Retail',
    price: 'AED 350,000',
    revenue: 'AED 890,000',
    location: 'City Walk',
    lease: '3 years remaining',
    enquiries: 15,
    conversionRate: 7,
    description: 'Contemporary fashion retail in premium City Walk location.',
  },
];

// ─── Contacts ───────────────────────────────────────────────────────
export const contacts: Contact[] = [
  {
    id: 'c1',
    name: 'Amina Hassan',
    avatar: 'AH',
    channels: ['WhatsApp', 'Instagram'],
    phone: '+971 55 123 4567',
    email: 'amina.h@gmail.com',
    instagram: '@amina.beauty',
    category: 'Buyer – active',
    score: 'Hot',
    brokerId: 'b1',
    listingId: 'l1',
    totalConversations: 3,
    createdAt: '2 days ago',
  },
  {
    id: 'c2',
    name: 'Adam Al Maktoum',
    avatar: 'AM',
    channels: ['Instagram'],
    instagram: '@adam.mak',
    category: 'Franchise/investor',
    score: 'Warm',
    brokerId: 'b2',
    listingId: 'l2',
    totalConversations: 1,
    createdAt: '5 hours ago',
  },
  {
    id: 'c3',
    name: 'Dr. Faisal Saeed',
    avatar: 'FS',
    channels: ['Email', 'WhatsApp'],
    phone: '+971 50 987 6543',
    email: 'dr.faisal@clinic.ae',
    category: 'Seller',
    score: 'Hot',
    brokerId: 'b3',
    listingId: 'l3',
    totalConversations: 4,
    createdAt: '1 week ago',
  },
  {
    id: 'c4',
    name: 'Laila Khoury',
    avatar: 'LK',
    channels: ['Web'],
    email: 'laila.k@outlook.com',
    category: 'Listing question',
    score: 'Cold',
    brokerId: 'b1',
    listingId: 'l4',
    totalConversations: 1,
    createdAt: '1 hour ago',
  },
  {
    id: 'c5',
    name: 'Omar Rashid',
    avatar: 'OR',
    channels: ['WhatsApp', 'Email', 'Web'],
    phone: '+971 52 555 8899',
    email: 'omar@rashidgroup.ae',
    category: 'Buyer – active',
    score: 'Hot',
    brokerId: 'b1',
    listingId: 'l5',
    totalConversations: 6,
    createdAt: '3 days ago',
  },
  {
    id: 'c6',
    name: 'Sarah Chen',
    avatar: 'SC',
    channels: ['Instagram', 'WhatsApp'],
    phone: '+971 56 444 7788',
    instagram: '@sarahc.dubai',
    category: 'Buyer – exploring',
    score: 'Warm',
    brokerId: 'b1',
    listingId: 'l6',
    totalConversations: 2,
    createdAt: '4 days ago',
  },
  {
    id: 'c7',
    name: 'Khalid bin Zayed',
    avatar: 'KZ',
    channels: ['Email'],
    email: 'khalid@investuae.com',
    category: 'Franchise/investor',
    score: 'Warm',
    brokerId: 'b2',
    listingId: 'l7',
    totalConversations: 2,
    createdAt: '6 days ago',
  },
  {
    id: 'c8',
    name: 'Maria Gonzalez',
    avatar: 'MG',
    channels: ['Web', 'Email'],
    email: 'maria.g@fashionco.com',
    category: 'Buyer – exploring',
    score: 'Cold',
    brokerId: 'b1',
    listingId: 'l8',
    totalConversations: 1,
    createdAt: '12 hours ago',
  },
];

// ─── Conversations ──────────────────────────────────────────────────
export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    contactId: 'c1',
    channel: 'WhatsApp',
    state: 'draft',
    unread: true,
    lastMessage: 'Also can it be transferred quickly with the lease?',
    lastTime: '09:15',
    messages: [
      { id: 'm1', from: 'contact', text: 'Hi, is the salon still available? My budget is AED 600k.', time: '09:12' },
      { id: 'm2', from: 'assistant', text: "I'm checking the latest listing details now.", time: '09:13' },
      { id: 'm3', from: 'contact', text: 'Also can it be transferred quickly with the lease?', time: '09:15' },
    ],
  },
  {
    id: 'conv-2',
    contactId: 'c2',
    channel: 'Instagram',
    state: 'draft',
    unread: true,
    lastMessage: 'I want something low-investment and scalable.',
    lastTime: '10:05',
    messages: [
      { id: 'm4', from: 'contact', text: 'I saw your post about franchise opportunities. I want something low-investment and scalable.', time: '10:03' },
      { id: 'm5', from: 'assistant', text: "Great, I'll share franchise options and expected ticket sizes.", time: '10:06' },
      { id: 'm6', from: 'contact', text: 'What is the minimum investment for bubble tea?', time: '10:08' },
    ],
  },
  {
    id: 'conv-3',
    contactId: 'c3',
    channel: 'Email',
    state: 'human',
    unread: false,
    lastMessage: 'We want to sell in 3 months. Revenue is AED 2.4M a year.',
    lastTime: '08:50',
    messages: [
      { id: 'm7', from: 'contact', text: 'We want to sell our dermatology clinic in Abu Dhabi. Revenue is AED 2.4M a year. We need to close within 3 months.', time: '08:50' },
      { id: 'm8', from: 'assistant', text: "Thanks Dr. Faisal. I'll arrange a valuation meeting with our clinic specialist Nadia. She'll review your financials and DHA licence status.", time: '08:52' },
      { id: 'm9', from: 'contact', text: 'That works. Can we do it this week?', time: '08:55' },
    ],
  },
  {
    id: 'conv-4',
    contactId: 'c4',
    channel: 'Web',
    state: 'draft',
    unread: true,
    lastMessage: 'What is the package price for listing #1187?',
    lastTime: '11:20',
    messages: [
      { id: 'm10', from: 'contact', text: 'What is the package price for listing #1187? Is the coffee shop still available?', time: '11:20' },
    ],
  },
  {
    id: 'conv-5',
    contactId: 'c5',
    channel: 'WhatsApp',
    state: 'auto',
    unread: false,
    lastMessage: 'Can we schedule a viewing for Thursday?',
    lastTime: '14:32',
    messages: [
      { id: 'm11', from: 'contact', text: "I'm interested in the Italian restaurant in DIFC. Budget is AED 1.2M.", time: '14:20' },
      { id: 'm12', from: 'assistant', text: "Great choice! The restaurant is available at AED 1.1M. Revenue is AED 3.8M with 4 years on the lease. Would you like to schedule a viewing?", time: '14:21' },
      { id: 'm13', from: 'contact', text: 'Can we schedule a viewing for Thursday?', time: '14:32' },
      { id: 'm14', from: 'assistant', text: "I have slots at 10:00 AM, 2:00 PM, or 4:30 PM on Thursday. Which works best for you?", time: '14:33' },
    ],
  },
  {
    id: 'conv-6',
    contactId: 'c6',
    channel: 'Instagram',
    state: 'draft',
    unread: true,
    lastMessage: 'How much is the barbershop in JLT?',
    lastTime: '16:45',
    messages: [
      { id: 'm15', from: 'contact', text: "Hi! I'm looking at barbershops in Dubai. How much is the one in JLT?", time: '16:42' },
      { id: 'm16', from: 'assistant', text: "The JLT barbershop is listed at AED 180,000 with monthly revenue around AED 40,000. Would you like more details?", time: '16:44' },
      { id: 'm17', from: 'contact', text: 'Yes, what about the lease situation?', time: '16:45' },
    ],
  },
];

// ─── Pipeline Leads ─────────────────────────────────────────────────
export const pipelineLeads: PipelineLead[] = [
  { id: 'pl1', contactName: 'Amina Hassan', listingTitle: 'Premium Ladies Salon', score: 'Hot', channel: 'WhatsApp', brokerId: 'b1', stage: 'Qualified', daysInStage: 1, value: 'AED 595K' },
  { id: 'pl2', contactName: 'Adam Al Maktoum', listingTitle: 'Bubble Tea Franchise', score: 'Warm', channel: 'Instagram', brokerId: 'b2', stage: 'New', daysInStage: 0, value: 'AED 450K' },
  { id: 'pl3', contactName: 'Dr. Faisal Saeed', listingTitle: 'Dermatology Clinic', score: 'Hot', channel: 'Email', brokerId: 'b3', stage: 'Meeting Booked', daysInStage: 2, value: 'AED 3.2M' },
  { id: 'pl4', contactName: 'Laila Khoury', listingTitle: 'Specialty Coffee Shop', score: 'Cold', channel: 'Web', brokerId: 'b1', stage: 'New', daysInStage: 0, value: 'AED 280K' },
  { id: 'pl5', contactName: 'Omar Rashid', listingTitle: 'Italian Restaurant', score: 'Hot', channel: 'WhatsApp', brokerId: 'b1', stage: 'Viewing Done', daysInStage: 3, value: 'AED 1.1M' },
  { id: 'pl6', contactName: 'Sarah Chen', listingTitle: "Men's Barbershop", score: 'Warm', channel: 'Instagram', brokerId: 'b1', stage: 'Qualified', daysInStage: 2, value: 'AED 180K' },
  { id: 'pl7', contactName: 'Khalid bin Zayed', listingTitle: 'Pharmacy Chain', score: 'Warm', channel: 'Email', brokerId: 'b2', stage: 'Meeting Booked', daysInStage: 1, value: 'AED 4.5M' },
  { id: 'pl8', contactName: 'Maria Gonzalez', listingTitle: 'Fashion Boutique', score: 'Cold', channel: 'Web', brokerId: 'b1', stage: 'New', daysInStage: 0, value: 'AED 350K' },
  { id: 'pl9', contactName: 'Youssef Taleb', listingTitle: 'Italian Restaurant', score: 'Hot', channel: 'WhatsApp', brokerId: 'b1', stage: 'Offer', daysInStage: 5, value: 'AED 1.1M' },
  { id: 'pl10', contactName: 'Priya Sharma', listingTitle: 'Premium Ladies Salon', score: 'Warm', channel: 'Email', brokerId: 'b1', stage: 'Closed Won', daysInStage: 0, value: 'AED 595K' },
  { id: 'pl11', contactName: 'James Liu', listingTitle: 'Specialty Coffee Shop', score: 'Cold', channel: 'Web', brokerId: 'b1', stage: 'Closed Lost', daysInStage: 0, value: 'AED 280K' },
];

// ─── Activity Feed ──────────────────────────────────────────────────
export const activityFeed: ActivityEvent[] = [
  { id: 'a1', type: 'lead', text: 'New lead: Laila Khoury via website widget', time: '2 min ago', channel: 'Web' },
  { id: 'a2', type: 'message', text: 'AI draft sent to Amina Hassan on WhatsApp', time: '15 min ago', channel: 'WhatsApp' },
  { id: 'a3', type: 'meeting', text: 'Meeting booked: Dr. Faisal × Nadia — Thu 10:00 AM', time: '30 min ago' },
  { id: 'a4', type: 'escalation', text: 'Escalation: Omar Rashid requested NDA — routed to Sophie', time: '1 hr ago', channel: 'WhatsApp' },
  { id: 'a5', type: 'message', text: 'Sarah Chen replied on Instagram DM', time: '2 hr ago', channel: 'Instagram' },
  { id: 'a6', type: 'deal', text: 'Deal closed: Priya Sharma — Premium Ladies Salon (AED 595K)', time: '3 hr ago' },
  { id: 'a7', type: 'lead', text: 'New lead: Maria Gonzalez via website form', time: '4 hr ago', channel: 'Web' },
  { id: 'a8', type: 'meeting', text: 'Reminder sent: Khalid bin Zayed — meeting tomorrow 2:00 PM', time: '5 hr ago' },
];

// ─── Dashboard KPIs ─────────────────────────────────────────────────
export const dashboardKPIs = {
  totalLeads: { value: 47, change: +12, label: 'Total Leads' },
  activeConversations: { value: 23, change: +5, label: 'Active Conversations' },
  meetingsToday: { value: 6, change: +2, label: 'Meetings Today' },
  conversionRate: { value: 18.4, change: +2.1, label: 'Conversion Rate %' },
  avgResponseTime: { value: '1.8m', change: -0.4, label: 'Avg Response Time' },
  revenue: { value: 'AED 2.3M', change: +15, label: 'Pipeline Value' },
};

export const channelDistribution = [
  { channel: 'WhatsApp' as Channel, leads: 19, pct: 40 },
  { channel: 'Instagram' as Channel, leads: 12, pct: 26 },
  { channel: 'Email' as Channel, leads: 9, pct: 19 },
  { channel: 'Web' as Channel, leads: 7, pct: 15 },
];

export const scoreDistribution = [
  { score: 'Hot' as Score, count: 14, pct: 30 },
  { score: 'Warm' as Score, count: 18, pct: 38 },
  { score: 'Cold' as Score, count: 15, pct: 32 },
];

// ─── Helpers ────────────────────────────────────────────────────────
export function getContact(id: string) {
  return contacts.find((c) => c.id === id);
}
export function getBroker(id: string) {
  return brokers.find((b) => b.id === id);
}
export function getListing(id: string) {
  return listings.find((l) => l.id === id);
}

export const categoryActions: Record<string, string> = {
  'Buyer – active': 'Direct meeting if score is high',
  'Buyer – exploring': 'Nurture sequence + listing alerts',
  Seller: 'Valuation meeting, top priority',
  'Listing question': 'Direct answer, then viewing proposal',
  'Franchise/investor': 'Routed to franchise desk',
  'Partner/broker': 'Escalated to management',
  'Out of scope/spam': 'Short reply, no lead created',
};
