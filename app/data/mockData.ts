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

/** One scripted round of the demo: the client writes, the assistant answers. */
export interface ScriptStep {
  client: string;
  agent: string;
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
  /** Remaining rounds replayed by "Approve & Send" and the live demo. */
  script: ScriptStep[];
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
  {
    id: 'l9',
    title: 'Dental Clinic',
    sector: 'Clinic',
    price: 'AED 1,800,000',
    revenue: 'AED 1.9M',
    location: 'Jumeirah',
    lease: '4 years remaining',
    enquiries: 19,
    conversionRate: 24,
    description: '3-chair dental clinic with DHA licence and a 1,400-patient database.',
  },
  {
    id: 'l10',
    title: 'Fitness Studio Franchise',
    sector: 'Franchise',
    price: 'AED 750,000',
    revenue: 'N/A (new)',
    location: 'UAE-wide',
    lease: 'Franchisor terms',
    enquiries: 31,
    conversionRate: 11,
    description: 'Boutique HIIT studio franchise with territory rights across the UAE.',
  },
  {
    id: 'l11',
    title: 'Cloud Kitchen Unit',
    sector: 'F&B',
    price: 'AED 220,000',
    revenue: 'AED 640,000',
    location: 'Al Quoz',
    lease: '2 years remaining',
    enquiries: 26,
    conversionRate: 16,
    description: 'Delivery-only kitchen with 3 live brands on Talabat and Deliveroo.',
  },
  {
    id: 'l12',
    title: 'Veterinary Clinic',
    sector: 'Clinic',
    price: 'AED 1,250,000',
    revenue: 'AED 1.1M',
    location: 'Al Barsha',
    lease: '3 years remaining',
    enquiries: 9,
    conversionRate: 29,
    description: 'Established veterinary practice with in-house lab and grooming service.',
  },
  {
    id: 'l13',
    title: 'Kids Play Centre Franchise',
    sector: 'Franchise',
    price: 'AED 620,000',
    revenue: 'N/A (new)',
    location: 'UAE-wide',
    lease: 'Franchisor terms',
    enquiries: 13,
    conversionRate: 8,
    description: 'Indoor play and early-learning franchise for mall locations.',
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
  {
    id: 'c9',
    name: 'Hessa Al Suwaidi',
    avatar: 'HS',
    channels: ['WhatsApp', 'Email'],
    phone: '+971 54 221 3390',
    email: 'hessa.s@medgroup.ae',
    category: 'Buyer – active',
    score: 'Hot',
    brokerId: 'b3',
    listingId: 'l9',
    totalConversations: 3,
    createdAt: '3 days ago',
  },
  {
    id: 'c10',
    name: 'Rami Haddad',
    avatar: 'RH',
    channels: ['Instagram'],
    instagram: '@rami.invests',
    category: 'Franchise/investor',
    score: 'Hot',
    brokerId: 'b2',
    listingId: 'l10',
    totalConversations: 2,
    createdAt: '1 day ago',
  },
  {
    id: 'c11',
    name: 'Tariq Nasser',
    avatar: 'TN',
    channels: ['WhatsApp'],
    phone: '+971 55 780 1122',
    category: 'Buyer – exploring',
    score: 'Warm',
    brokerId: 'b1',
    listingId: 'l11',
    totalConversations: 2,
    createdAt: '2 days ago',
  },
  {
    id: 'c12',
    name: 'Dr. Layla Mansour',
    avatar: 'LM',
    channels: ['Email'],
    email: 'layla@vetcare.ae',
    category: 'Seller',
    score: 'Warm',
    brokerId: 'b3',
    listingId: 'l12',
    totalConversations: 2,
    createdAt: '5 days ago',
  },
  {
    id: 'c13',
    name: 'Noor Abdullah',
    avatar: 'NA',
    channels: ['Web', 'Email'],
    email: 'noor.abdullah@gmail.com',
    category: 'Franchise/investor',
    score: 'Warm',
    brokerId: 'b2',
    listingId: 'l13',
    totalConversations: 1,
    createdAt: '8 hours ago',
  },
  {
    id: 'c14',
    name: 'Ahmed Al Balushi',
    avatar: 'AB',
    channels: ['WhatsApp'],
    phone: '+971 50 664 2087',
    category: 'Buyer – active',
    score: 'Hot',
    brokerId: 'b3',
    listingId: 'l3',
    totalConversations: 4,
    createdAt: '1 week ago',
  },
  {
    id: 'c15',
    name: 'Sofia Rossi',
    avatar: 'SR',
    channels: ['Email'],
    email: 'sofia.rossi@ristogroup.it',
    category: 'Buyer – active',
    score: 'Warm',
    brokerId: 'b1',
    listingId: 'l5',
    totalConversations: 2,
    createdAt: '4 days ago',
  },
  {
    id: 'c16',
    name: 'Bilal Ansari',
    avatar: 'BA',
    channels: ['Instagram'],
    instagram: '@bilal.ventures',
    category: 'Buyer – exploring',
    score: 'Cold',
    brokerId: 'b2',
    listingId: 'l2',
    totalConversations: 1,
    createdAt: '6 hours ago',
  },
  {
    id: 'c17',
    name: 'Mona Darwish',
    avatar: 'MD',
    channels: ['Web'],
    email: 'mona.darwish@live.com',
    category: 'Listing question',
    score: 'Cold',
    brokerId: 'b3',
    listingId: 'l9',
    totalConversations: 1,
    createdAt: '3 hours ago',
  },
  {
    id: 'c18',
    name: 'Vikram Nair',
    avatar: 'VN',
    channels: ['Email', 'WhatsApp'],
    phone: '+971 58 909 4413',
    email: 'vikram@nairholdings.ae',
    category: 'Buyer – active',
    score: 'Hot',
    brokerId: 'b2',
    listingId: 'l7',
    totalConversations: 5,
    createdAt: '9 days ago',
  },
  {
    id: 'c19',
    name: 'Huda Al Ali',
    avatar: 'HA',
    channels: ['WhatsApp'],
    phone: '+971 56 118 7734',
    category: 'Buyer – exploring',
    score: 'Warm',
    brokerId: 'b3',
    listingId: 'l12',
    totalConversations: 2,
    createdAt: '2 days ago',
  },
  {
    id: 'c20',
    name: 'Georges Aoun',
    avatar: 'GA',
    channels: ['WhatsApp', 'Web'],
    phone: '+971 52 330 6641',
    email: 'georges.aoun@gmail.com',
    category: 'Buyer – active',
    score: 'Hot',
    brokerId: 'b1',
    listingId: 'l4',
    totalConversations: 3,
    createdAt: '1 day ago',
  },
  {
    id: 'c21',
    name: 'Daniel Weber',
    avatar: 'DW',
    channels: ['Email'],
    email: 'd.weber@weberpartners.de',
    category: 'Partner/broker',
    score: 'Cold',
    brokerId: 'b2',
    listingId: 'l10',
    totalConversations: 1,
    createdAt: '2 weeks ago',
  },
];

// ─── Conversations ──────────────────────────────────────────────────
// `messages` is the history already on file; `script` is what the demo plays next.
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
    script: [
      { client: 'Hi, is the salon in Dubai Marina still available? My budget is around AED 600K.', agent: 'Hi Amina! Yes, the salon is still available at AED 595,000. The lease has 3 years remaining and it can be transferred. Would you like to schedule a viewing?' },
      { client: 'Yes please! Can we do it tomorrow afternoon?', agent: 'Of course! I have slots at 2:00 PM, 3:30 PM, or 5:00 PM tomorrow. Which works best for you?' },
      { client: '3:30 PM sounds perfect. Is there parking nearby?', agent: "Great, 3:30 PM is confirmed! Yes, there's valet parking at the building. I'll send you the exact location and a reminder tomorrow morning." },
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
    script: [
      { client: 'I saw your post about franchise opportunities. I want something low-investment and scalable.', agent: 'Hi Adam! The Bubble Tea franchise starts at AED 450,000 for a single unit. It includes full training, branding, and supply chain setup. Would you like to see the full franchise prospectus?' },
      { client: 'Yes that would be great. Do you have anything in the AED 200-300K range too?', agent: 'Absolutely! We have a cloud kitchen franchise at AED 220K and a juice bar concept at AED 280K. Both are scalable with low overhead. Shall I send the brochures to your email?' },
      { client: 'Yes please, send them to adam@maktoum.ae. Can we also set up a call this week?', agent: "Brochures on the way! I've booked a call with Rana, our franchise specialist, for Wednesday at 11:00 AM. I'll send a calendar invite shortly." },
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
    script: [
      { client: 'We want to sell our dermatology clinic in Abu Dhabi. Revenue is AED 2.4M a year. We need to close within 3 months.', agent: 'Dr. Faisal, thank you for reaching out. A clinic with AED 2.4M revenue is a strong listing. Nadia, our healthcare specialist, can handle the valuation. Can we schedule a meeting this week?' },
      { client: 'I can do Thursday morning. Should I bring the documents?', agent: 'Thursday works perfectly. Yes please — bring the financials, DHA licence, lease agreement, and equipment list. Nadia will prepare a preliminary valuation within 48 hours.' },
      { client: "Excellent. Just to be clear — we need full confidentiality. Our staff doesn't know yet.", agent: "Absolutely understood. We handle every seller engagement under strict NDA. She'll send you the NDA before the meeting so it's signed beforehand. Your staff will not be contacted." },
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
    script: [
      { client: 'What is the package price for listing #1187? Is the coffee shop still available?', agent: 'Hi Laila! The coffee shop near Jumeirah (listing #1187) is listed at AED 280,000. Monthly revenue is around AED 60,000. Would you like to know more or schedule a visit?' },
      { client: "What's the monthly rent and how long is the lease?", agent: 'The monthly rent is AED 18,000 with 2 years remaining and an option to renew. The landlord has been very cooperative. Would you like to see the full P&L breakdown?' },
      { client: 'Yes, and can you tell me why the owner is selling?', agent: 'The owner is relocating abroad — not a distress sale. The business is profitable and includes all equipment, the brand, and 12K Instagram followers. Want to schedule a viewing?' },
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
      { id: 'm12', from: 'assistant', text: 'Great choice! The restaurant is available at AED 1.1M. Revenue is AED 3.8M with 4 years on the lease. Would you like to schedule a viewing?', time: '14:21' },
      { id: 'm13', from: 'contact', text: 'Can we schedule a viewing for Thursday?', time: '14:32' },
      { id: 'm14', from: 'assistant', text: 'I have slots at 10:00 AM, 2:00 PM, or 4:30 PM on Thursday. Which works best for you?', time: '14:33' },
    ],
    script: [
      { client: "I'm interested in the Italian restaurant in DIFC. Budget is AED 1.2M. Can we schedule a viewing?", agent: "Hi Omar! Great choice. The restaurant is available at AED 1.1M with AED 3.8M revenue and 4 years on the lease. I have slots at 10:00 AM, 2:00 PM, or 4:30 PM on Thursday. I'd recommend 2:00 PM so you can see the lunch service." },
      { client: '2:00 PM Thursday it is. Will the current owner be there?', agent: "Yes, the owner will walk you through the operations. He's open to a transition period. Also, the restaurant has a full liquor licence included in the sale." },
      { client: "That's a big plus. Quick question — is the AED 1.1M price negotiable?", agent: "That's something best discussed directly with the owner during the viewing. I want to make sure you have all the facts first. I'm looping in Sophie for next steps on this." },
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
      { id: 'm16', from: 'assistant', text: 'The JLT barbershop is listed at AED 180,000 with monthly revenue around AED 40,000. Would you like more details?', time: '16:44' },
      { id: 'm17', from: 'contact', text: 'Yes, what about the lease situation?', time: '16:45' },
    ],
    script: [
      { client: "Hi! I'm looking at barbershops in Dubai. How much is the one in JLT?", agent: 'Hi Sarah! The JLT barbershop is listed at AED 180,000. It has 1.5 years left on the lease, rent is AED 8,500/month, and the 3-chair setup serves 25-30 clients daily.' },
      { client: "That's not bad. What's included in the AED 180K price?", agent: 'Everything — 3 hydraulic chairs, washing stations, POS system, the shop fitout, trade licence, client database, and the Instagram page (3.2K followers).' },
      { client: "Interesting. I'd want to visit and see the foot traffic. Can we arrange something this weekend?", agent: 'Of course! I can arrange Saturday at 11:00 AM — that\'s when foot traffic peaks in JLT. Should I confirm that slot?' },
    ],
  },
  {
    id: 'conv-7',
    contactId: 'c9',
    channel: 'WhatsApp',
    state: 'draft',
    unread: true,
    lastMessage: 'Is the dental clinic in Jumeirah still on the market?',
    lastTime: '09:40',
    messages: [
      { id: 'm18', from: 'contact', text: 'Is the dental clinic in Jumeirah still on the market?', time: '09:38' },
      { id: 'm19', from: 'assistant', text: 'Let me pull up the current status for you.', time: '09:40' },
    ],
    script: [
      { client: 'Is the dental clinic in Jumeirah still on the market? I run two clinics already and want to expand.', agent: 'Hi Hessa! Yes, it is — listed at AED 1,800,000. Three chairs, DHA licence in place, and a patient database of about 1,400. Annual revenue is AED 1.9M.' },
      { client: 'What does the AED 1.8M cover exactly, and are the dentists staying?', agent: 'The price covers the fitout, all three chairs, the imaging unit, the licence transfer, and the patient database. Two of the three dentists have indicated they would stay under new ownership.' },
      { client: 'Good. I would like my accountant to review the last two years of financials before we meet.', agent: "Understood. I'll send the P&L for 2023-2024 and the lease agreement under NDA today, and Nadia will follow up to arrange the site visit once your accountant is done." },
    ],
  },
  {
    id: 'conv-8',
    contactId: 'c10',
    channel: 'Instagram',
    state: 'auto',
    unread: false,
    lastMessage: 'How many territories are still open?',
    lastTime: '13:12',
    messages: [
      { id: 'm20', from: 'contact', text: 'Saw the fitness studio franchise post. How many territories are still open?', time: '13:10' },
      { id: 'm21', from: 'assistant', text: 'Checking the territory map now — one moment.', time: '13:12' },
    ],
    script: [
      { client: 'Saw the fitness studio franchise post. How many territories are still open?', agent: 'Hi Rami! Four territories are open: Dubai South, Sharjah, Ajman, and Al Ain. The single-unit fee is AED 750,000 including equipment, fitout support, and the first year of marketing.' },
      { client: 'What sort of returns are existing franchisees seeing?', agent: 'Existing units reach break-even in 14-18 months on average, with mature studios running at roughly 22% net margin. I can share the full disclosure document with the unit economics.' },
      { client: 'Please do. I would look at two territories, not one — is there a discount for that?', agent: 'There is: a multi-unit agreement brings the second territory down to AED 640,000. Rana handles multi-unit deals and can walk you through the terms this week.' },
    ],
  },
  {
    id: 'conv-9',
    contactId: 'c11',
    channel: 'WhatsApp',
    state: 'draft',
    unread: true,
    lastMessage: 'Is the Al Quoz cloud kitchen still available?',
    lastTime: '12:05',
    messages: [
      { id: 'm22', from: 'contact', text: 'Is the Al Quoz cloud kitchen still available?', time: '12:05' },
    ],
    script: [
      { client: 'Is the Al Quoz cloud kitchen still available? I want to start small before opening a restaurant.', agent: 'Hi Tariq! It is — AED 220,000 for the unit, with three delivery brands already live on Talabat and Deliveroo. Annual revenue is around AED 640,000.' },
      { client: 'Do the brands come with it, or would I be starting from scratch?', agent: 'All three brands transfer with the sale, including the delivery-platform accounts, recipes, and supplier contracts. The ratings are 4.5+ on both platforms.' },
      { client: 'That changes things. Can I see the delivery numbers for the last six months?', agent: "Yes — I'll send the platform reports for the last six months today. If they look right, we can arrange a kitchen visit during a peak dinner service so you see it running." },
    ],
  },
  {
    id: 'conv-10',
    contactId: 'c12',
    channel: 'Email',
    state: 'human',
    unread: false,
    lastMessage: 'I am considering selling the veterinary practice.',
    lastTime: '08:20',
    messages: [
      { id: 'm23', from: 'contact', text: 'I am considering selling the veterinary practice in Al Barsha and would like a valuation.', time: '08:18' },
      { id: 'm24', from: 'assistant', text: 'Thank you Dr. Mansour — I am routing this to our healthcare desk.', time: '08:20' },
    ],
    script: [
      { client: 'I am considering selling the veterinary practice in Al Barsha and would like a valuation.', agent: 'Thank you for reaching out, Dr. Mansour. Nadia handles healthcare practices and can prepare a valuation. To start, could you share your last two years of revenue and the remaining lease term?' },
      { client: 'Revenue is about AED 1.1M a year and there are 3 years left on the lease.', agent: 'That puts the practice in a strong range — comparable clinics with in-house lab and grooming have gone at AED 1.2-1.4M. Nadia can give you a firm figure after reviewing the financials.' },
      { client: 'Let us do that. I would prefer a discreet process, no public listing at first.', agent: 'We can run it as a confidential listing: no name or photos published, and buyers see details only after signing an NDA. Nadia will send the seller agreement this afternoon.' },
    ],
  },
  {
    id: 'conv-11',
    contactId: 'c13',
    channel: 'Web',
    state: 'draft',
    unread: true,
    lastMessage: 'Requested info on the kids play centre franchise.',
    lastTime: '15:48',
    messages: [
      { id: 'm25', from: 'contact', text: 'Requested info on the kids play centre franchise via the website form.', time: '15:48' },
    ],
    script: [
      { client: 'I filled in the form about the kids play centre franchise. What is the total investment?', agent: 'Hi Noor! The franchise fee is AED 620,000, which covers the play equipment, fitout design, staff training, and the licence. Mall units typically need 3,000-4,000 sq ft.' },
      { client: 'Do you help with finding the mall location?', agent: 'Yes — the franchisor has agreements with three mall operators in Dubai and Sharjah, and they handle the site selection and lease negotiation with you.' },
      { client: 'And how long from signing to opening?', agent: 'Typically four to five months: about six weeks for the site and approvals, then ten weeks for fitout and training. Rana can take you through the timeline in detail on a call.' },
    ],
  },
  {
    id: 'conv-12',
    contactId: 'c18',
    channel: 'Email',
    state: 'draft',
    unread: true,
    lastMessage: 'Following up on the pharmacy chain financials.',
    lastTime: '17:02',
    messages: [
      { id: 'm26', from: 'contact', text: 'Following up on the pharmacy chain — did the 2024 financials come through?', time: '17:00' },
      { id: 'm27', from: 'assistant', text: 'Checking with the seller now, I will confirm today.', time: '17:02' },
    ],
    script: [
      { client: 'Following up on the pharmacy chain — did the 2024 financials come through?', agent: 'They did, Vikram. Full-year 2024 revenue across the three branches is AED 6.1M with a 19% net margin. I am attaching the audited statements and the branch-level breakdown.' },
      { client: 'Thank you. Are all three DHA licences transferable to a new owner?', agent: 'All three are transferable, subject to the standard DHA approval on the new owner. The Sharjah branch renewal is due in June, and the seller has already filed it.' },
      { client: 'Then I am ready to make an offer at AED 4.2M subject to due diligence.', agent: 'Noted — AED 4.2M subject to due diligence. I will put that to the seller today and come back to you with their response before the end of the week.' },
    ],
  },
  {
    id: 'conv-13',
    contactId: 'c19',
    channel: 'WhatsApp',
    state: 'auto',
    unread: false,
    lastMessage: 'What kind of budget do I need for a vet clinic?',
    lastTime: '11:35',
    messages: [
      { id: 'm28', from: 'contact', text: 'What kind of budget do I need for a vet clinic in Dubai?', time: '11:33' },
      { id: 'm29', from: 'assistant', text: 'Happy to help — let me pull the current range for you.', time: '11:35' },
    ],
    script: [
      { client: 'What kind of budget do I need for a vet clinic in Dubai?', agent: 'Hi Huda! Established practices currently run between AED 900,000 and AED 1.5M. We have one in Al Barsha at AED 1,250,000 with in-house lab and grooming, doing AED 1.1M a year.' },
      { client: 'I am not a vet myself. Can I still own one?', agent: 'Yes — ownership does not require a veterinary licence, but the clinic must have a licensed vet as medical director. The Al Barsha practice already has one on staff who plans to stay.' },
      { client: 'That is reassuring. Send me the details and I will discuss it with my partner.', agent: 'Sending the listing pack now, including the licence structure and staffing. Take your time, and let me know if you would like to visit the clinic outside working hours.' },
    ],
  },
  {
    id: 'conv-14',
    contactId: 'c20',
    channel: 'WhatsApp',
    state: 'draft',
    unread: true,
    lastMessage: 'Can I see the coffee shop this week?',
    lastTime: '10:50',
    messages: [
      { id: 'm30', from: 'contact', text: 'Can I see the coffee shop in Jumeirah this week?', time: '10:48' },
      { id: 'm31', from: 'assistant', text: 'Let me check the available viewing slots.', time: '10:50' },
    ],
    script: [
      { client: 'Can I see the coffee shop in Jumeirah this week? I have run two cafes in Beirut before.', agent: 'Hi Georges! Yes — the owner offers viewings Tuesday to Thursday, before 11:00 AM or after 3:00 PM so it does not disturb service. Which day suits you?' },
      { client: 'Wednesday morning works. What is the current staffing?', agent: 'Wednesday 9:30 AM is booked for you. The shop runs with a head barista, two baristas, and one part-time helper — all willing to stay on under new ownership.' },
      { client: 'Perfect. And is the AED 280K price including the equipment?', agent: 'It is: the espresso machine, grinders, fridges, and furniture are all included, along with the trade licence and the social accounts. Nothing to buy on day one.' },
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
  { id: 'pl12', contactName: 'Tariq Nasser', listingTitle: 'Cloud Kitchen Unit', score: 'Warm', channel: 'WhatsApp', brokerId: 'b1', stage: 'Qualified', daysInStage: 2, value: 'AED 220K' },
  { id: 'pl13', contactName: 'Georges Aoun', listingTitle: 'Specialty Coffee Shop', score: 'Hot', channel: 'WhatsApp', brokerId: 'b1', stage: 'Meeting Booked', daysInStage: 1, value: 'AED 280K' },
  { id: 'pl14', contactName: 'Rami Haddad', listingTitle: 'Fitness Studio Franchise', score: 'Hot', channel: 'Instagram', brokerId: 'b2', stage: 'Meeting Booked', daysInStage: 1, value: 'AED 750K' },
  { id: 'pl15', contactName: 'Noor Abdullah', listingTitle: 'Kids Play Centre Franchise', score: 'Warm', channel: 'Web', brokerId: 'b2', stage: 'New', daysInStage: 0, value: 'AED 620K' },
  { id: 'pl16', contactName: 'Bilal Ansari', listingTitle: 'Bubble Tea Franchise', score: 'Cold', channel: 'Instagram', brokerId: 'b2', stage: 'New', daysInStage: 0, value: 'AED 450K' },
  { id: 'pl17', contactName: 'Vikram Nair', listingTitle: 'Pharmacy Chain', score: 'Hot', channel: 'Email', brokerId: 'b2', stage: 'Offer', daysInStage: 4, value: 'AED 4.5M' },
  { id: 'pl18', contactName: 'Daniel Weber', listingTitle: 'Fitness Studio Franchise', score: 'Cold', channel: 'Email', brokerId: 'b2', stage: 'Closed Lost', daysInStage: 0, value: 'AED 750K' },
  { id: 'pl19', contactName: 'Hassan Meer', listingTitle: 'Bubble Tea Franchise', score: 'Warm', channel: 'Instagram', brokerId: 'b2', stage: 'Closed Won', daysInStage: 0, value: 'AED 450K' },
  { id: 'pl20', contactName: 'Hessa Al Suwaidi', listingTitle: 'Dental Clinic', score: 'Hot', channel: 'WhatsApp', brokerId: 'b3', stage: 'Qualified', daysInStage: 3, value: 'AED 1.8M' },
  { id: 'pl21', contactName: 'Dr. Layla Mansour', listingTitle: 'Veterinary Clinic', score: 'Warm', channel: 'Email', brokerId: 'b3', stage: 'New', daysInStage: 1, value: 'AED 1.25M' },
  { id: 'pl22', contactName: 'Ahmed Al Balushi', listingTitle: 'Dermatology Clinic', score: 'Hot', channel: 'WhatsApp', brokerId: 'b3', stage: 'Offer', daysInStage: 6, value: 'AED 3.2M' },
  { id: 'pl23', contactName: 'Huda Al Ali', listingTitle: 'Veterinary Clinic', score: 'Warm', channel: 'WhatsApp', brokerId: 'b3', stage: 'Qualified', daysInStage: 2, value: 'AED 1.25M' },
  { id: 'pl24', contactName: 'Mona Darwish', listingTitle: 'Dental Clinic', score: 'Cold', channel: 'Web', brokerId: 'b3', stage: 'New', daysInStage: 0, value: 'AED 1.8M' },
  { id: 'pl25', contactName: 'Ziad Fakhoury', listingTitle: 'Dental Clinic', score: 'Hot', channel: 'Email', brokerId: 'b3', stage: 'Closed Won', daysInStage: 0, value: 'AED 1.8M' },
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
  { id: 'a9', type: 'lead', text: 'New lead: Rami Haddad via Instagram — routed to Rana', time: '6 hr ago', channel: 'Instagram' },
  { id: 'a10', type: 'message', text: 'Vikram Nair submitted an offer on the Pharmacy Chain (AED 4.2M)', time: '7 hr ago', channel: 'Email' },
  { id: 'a11', type: 'meeting', text: 'Site visit booked: Hessa Al Suwaidi × Nadia — Dental Clinic', time: '8 hr ago', channel: 'WhatsApp' },
  { id: 'a12', type: 'deal', text: 'Deal closed: Ziad Fakhoury — Dental Clinic (AED 1.8M) by Nadia', time: '1 day ago' },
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

/** The broker a conversation is assigned to, resolved through its contact. */
export function getConversationBroker(conversation: Conversation) {
  const contact = getContact(conversation.contactId);
  return contact ? getBroker(contact.brokerId) : undefined;
}

export const openStages: PipelineStage[] = ['New', 'Qualified', 'Meeting Booked', 'Viewing Done', 'Offer'];

/** 'AED 4.5M' → 4500000, 'AED 595K' → 595000 */
function parseAed(value: string) {
  const match = value.match(/([\d.]+)\s*([KM])/i);
  if (!match) return 0;
  return parseFloat(match[1]) * (match[2].toUpperCase() === 'M' ? 1_000_000 : 1_000);
}

function formatAed(total: number) {
  if (total >= 1_000_000) return `AED ${(total / 1_000_000).toFixed(1)}M`;
  return `AED ${Math.round(total / 1_000)}K`;
}

/** Per-broker rollup used by the admin brokers page. */
export function getBrokerStats(brokerId: string) {
  const leads = pipelineLeads.filter((l) => l.brokerId === brokerId);
  const brokerContacts = contacts.filter((c) => c.brokerId === brokerId);
  return {
    activeLeads: leads.filter((l) => openStages.includes(l.stage)).length,
    closedDeals: leads.filter((l) => l.stage === 'Closed Won').length,
    contacts: brokerContacts.length,
    conversations: conversations.filter((c) => brokerContacts.some((bc) => bc.id === c.contactId)).length,
    pipelineValue: formatAed(
      leads.filter((l) => openStages.includes(l.stage)).reduce((sum, l) => sum + parseAed(l.value), 0),
    ),
  };
}

// ─── Dashboard KPIs (derived from the data above) ───────────────────
const openLeads = pipelineLeads.filter((l) => openStages.includes(l.stage));
const wonLeads = pipelineLeads.filter((l) => l.stage === 'Closed Won');

export const dashboardKPIs = {
  totalLeads: { value: contacts.length, change: +12, label: 'Total Leads' },
  activeConversations: { value: conversations.length, change: +5, label: 'Active Conversations' },
  meetingsToday: { value: brokers.reduce((sum, b) => sum + b.meetingsToday, 0), change: +2, label: 'Meetings Today' },
  conversionRate: {
    // Share of all leads that reached Closed Won.
    value: pipelineLeads.length ? Math.round((wonLeads.length / pipelineLeads.length) * 1000) / 10 : 0,
    change: +2.1,
    label: 'Conversion Rate %',
  },
  avgResponseTime: { value: '1.8m', change: -0.4, label: 'Avg Response Time' },
  revenue: {
    value: formatAed(openLeads.reduce((sum, l) => sum + parseAed(l.value), 0)),
    change: +15,
    label: 'Pipeline Value',
  },
};

function distribution<T extends string>(values: T[], keys: T[]) {
  return keys.map((key) => {
    const count = values.filter((v) => v === key).length;
    return { key, count, pct: values.length ? Math.round((count / values.length) * 100) : 0 };
  });
}

export const channelDistribution = distribution(
  contacts.map((c) => c.channels[0]),
  ['WhatsApp', 'Instagram', 'Email', 'Web'] as Channel[],
).map((d) => ({ channel: d.key, leads: d.count, pct: d.pct }));

export const scoreDistribution = distribution(
  contacts.map((c) => c.score),
  ['Hot', 'Warm', 'Cold'] as Score[],
).map((d) => ({ score: d.key, count: d.count, pct: d.pct }));

export const categoryActions: Record<string, string> = {
  'Buyer – active': 'Direct meeting if score is high',
  'Buyer – exploring': 'Nurture sequence + listing alerts',
  Seller: 'Valuation meeting, top priority',
  'Listing question': 'Direct answer, then viewing proposal',
  'Franchise/investor': 'Routed to franchise desk',
  'Partner/broker': 'Escalated to management',
  'Out of scope/spam': 'Short reply, no lead created',
};
