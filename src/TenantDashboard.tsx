import React, { useMemo, useState } from 'react';
import {
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Heart,
  Home as HomeIcon,
  Info,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Trash2,
  User,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { LISTING_PROPERTIES } from './data';
import type { Property, View } from './types';

type TenantTab =
  | 'overview'
  | 'saved'
  | 'inspections'
  | 'messages'
  | 'applications'
  | 'recommendations'
  | 'area-insights'
  | 'settings';

interface TenantDashboardProps {
  onNavigate: (view: View) => void;
}

interface SavedHome extends Property {
  area: string;
  updated: string;
}

const recommendedHomes = [
  {
    ...LISTING_PROPERTIES[2],
    title: '2 Bedroom Flat',
    location: 'Jabi',
    price: '₦2,500,000/year',
    match: 92,
  },
  {
    ...LISTING_PROPERTIES[3],
    title: 'Studio Apartment',
    location: 'Lugbe',
    price: '₦1,200,000/year',
    match: 88,
  },
  {
    ...LISTING_PROPERTIES[5],
    title: '3 Bedroom Bungalow',
    location: 'Lokogoma',
    price: '₦4,500,000/year',
    match: 81,
  },
];

const savedSeed: SavedHome[] = [
  { ...LISTING_PROPERTIES[2], price: '₦2,500,000/year', area: 'Jabi', updated: 'Updated 2 hours ago' },
  { ...LISTING_PROPERTIES[3], price: '₦1,200,000/year', area: 'Lugbe', updated: 'Updated yesterday' },
  { ...LISTING_PROPERTIES[4], price: '₦2,800,000/year', area: 'Garki', updated: 'Updated 3 days ago' },
];

const inspections = [
  { title: 'Inspection - Lugbe', date: 'Tuesday', time: '10:00 AM', agent: 'David Homes', status: 'Upcoming' },
  { title: 'Inspection - Jabi', date: 'Wednesday', time: '2:30 PM', agent: 'Prime Nest Realty', status: 'Confirmed' },
  { title: 'Virtual Tour - Lokogoma', date: 'Friday', time: '11:15 AM', agent: 'Haven Agents', status: 'Pending' },
];

const applications = [
  { property: '2 Bedroom Apartment - Wuse', status: 'Under Review', submitted: '3 days ago' },
  { property: 'Studio Apartment - Lugbe', status: 'Pending', submitted: 'Yesterday' },
  { property: 'Mini Flat - Garki', status: 'Approved', submitted: 'Last week' },
];

const areaInsights = [
  { area: 'Lugbe', price: 'Affordable', traffic: 'Moderate traffic', fit: 'Good for airport road workers' },
  { area: 'Jabi', price: 'More expensive', traffic: 'Better nightlife', fit: 'Good for professionals' },
  { area: 'Kubwa', price: 'Budget friendly', traffic: 'Busy commute', fit: 'Good for families' },
  { area: 'Gwarinpa', price: 'Balanced rent', traffic: 'Steady access roads', fit: 'Good for growing households' },
];

const notifications = [
  { title: 'Inspection approved', body: 'David Homes confirmed Tuesday at 10:00 AM.', time: '8 min ago' },
  { title: 'New message', body: 'Prime Nest Realty replied about the Jabi flat.', time: '21 min ago' },
  { title: 'Listing price reduced', body: 'A saved Lugbe studio dropped by ₦150,000.', time: '1 hour ago' },
  { title: 'New matching property', body: 'A 92% match opened in Jabi.', time: 'Today' },
];

const navItems: Array<{ id: TenantTab; label: string; icon: typeof LayoutDashboard; badge?: string }> = [
  { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'saved', label: 'Saved Homes', icon: Heart, badge: '18' },
  { id: 'inspections', label: 'My Inspections', icon: Calendar, badge: '3' },
  { id: 'messages', label: 'Messages', icon: MessageSquare, badge: '5' },
  { id: 'applications', label: 'Applications', icon: CheckCircle2, badge: '2' },
  { id: 'recommendations', label: 'Recommendations', icon: Zap },
  { id: 'area-insights', label: 'Area Insights', icon: MapPin },
  { id: 'settings', label: 'Profile Settings', icon: Settings },
];

const statusStyles: Record<string, string> = {
  Pending: 'bg-orange-50 text-orange-600 border-orange-100',
  Approved: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  Rejected: 'bg-rose-50 text-rose-600 border-rose-100',
  'Under Review': 'bg-blue-50 text-blue-600 border-blue-100',
  Upcoming: 'bg-orange-50 text-orange-600 border-orange-100',
  Confirmed: 'bg-emerald-50 text-emerald-600 border-emerald-100',
};

const TenantSidebar = ({
  activeTab,
  onTabChange,
  onLogout,
  isOpen,
  onClose,
}: {
  activeTab: TenantTab;
  onTabChange: (tab: TenantTab) => void;
  onLogout: () => void;
  isOpen: boolean;
  onClose: () => void;
}) => (
  <>
    {isOpen && <button aria-label="Close menu" onClick={onClose} className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm lg:hidden" />}
    <aside className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white border-r border-slate-100 shadow-[24px_0_80px_-45px_rgba(15,23,42,0.35)] transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      <div className="h-full p-5 flex flex-col">
        <button onClick={() => onTabChange('overview')} className="flex items-center gap-3 px-3 h-14 mb-7 text-left">
          <span className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center shadow-[0_18px_35px_-18px_rgba(249,115,22,0.9)]">
            <Building2 size={24} strokeWidth={2.6} />
          </span>
          <span className="text-xl font-black tracking-tighter text-slate-950">
            RentWithMe<span className="text-orange-500">.</span>
          </span>
        </button>

        <nav className="flex-1 space-y-2 overflow-y-auto no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  onClose();
                }}
                className={`w-full h-12 px-4 rounded-2xl flex items-center gap-3 text-left transition-all ${
                  isActive ? 'bg-orange-500 text-white shadow-[0_16px_30px_-18px_rgba(249,115,22,1)]' : 'text-slate-500 hover:text-slate-950 hover:bg-slate-50'
                }`}
              >
                <Icon size={19} strokeWidth={isActive ? 3 : 2.4} />
                <span className="flex-1 text-[13px] font-black">{item.label}</span>
                {item.badge && <span className={`px-2 py-1 rounded-lg text-[9px] font-black ${isActive ? 'bg-white/20 text-white' : 'bg-orange-50 text-orange-600'}`}>{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="pt-5 space-y-3">
          <button className="w-full h-12 px-4 rounded-2xl flex items-center gap-3 bg-slate-50 text-slate-600 hover:text-orange-600 transition-colors">
            <Info size={18} strokeWidth={2.5} />
            <span className="text-[13px] font-black">Help & Support</span>
          </button>
          <button onClick={onLogout} className="w-full h-12 px-4 rounded-2xl flex items-center gap-3 text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors">
            <LogOut size={18} strokeWidth={2.5} />
            <span className="text-[13px] font-black">Logout</span>
          </button>
        </div>
      </div>
    </aside>
  </>
);

const NotificationDropdown = ({ open }: { open: boolean }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 10, scale: 0.96 }}
        className="absolute right-0 top-14 w-[min(360px,calc(100vw-2rem))] bg-white border border-slate-100 rounded-[28px] shadow-[0_30px_80px_-30px_rgba(15,23,42,0.35)] overflow-hidden"
      >
        <div className="p-5 border-b border-slate-100">
          <h3 className="text-sm font-black text-slate-950">Notifications</h3>
          <p className="text-xs font-bold text-slate-400 mt-1">Your rental search updates</p>
        </div>
        <div className="divide-y divide-slate-50">
          {notifications.map((item) => (
            <div key={item.title} className="p-5 hover:bg-slate-50 transition-colors">
              <div className="flex items-start gap-3">
                <span className="mt-1 w-2.5 h-2.5 rounded-full bg-orange-500 shrink-0" />
                <div>
                  <p className="text-sm font-black text-slate-900">{item.title}</p>
                  <p className="text-xs font-medium text-slate-500 leading-relaxed mt-1">{item.body}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2">{item.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

const TenantTopBar = ({
  onMenu,
  savedCount,
}: {
  onMenu: () => void;
  savedCount: number;
}) => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[#F8FAFC]/90 backdrop-blur-xl border-b border-slate-100">
      <div className="min-h-20 px-4 md:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button onClick={onMenu} className="lg:hidden w-11 h-11 rounded-2xl bg-slate-950 text-white flex items-center justify-center">
            <Menu size={22} />
          </button>
          <div className="hidden md:flex relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} strokeWidth={2.5} />
            <input
              type="search"
              placeholder="Search saved homes, agents, areas..."
              className="w-[min(440px,38vw)] pl-12 pr-5 py-3.5 rounded-2xl bg-white border border-slate-100 text-sm font-bold outline-none focus:border-orange-200 focus:shadow-[0_14px_35px_-22px_rgba(249,115,22,0.8)]"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button className="relative w-11 h-11 rounded-2xl bg-white border border-slate-100 text-orange-500 hover:bg-orange-50 transition-colors flex items-center justify-center">
            <Heart size={20} strokeWidth={2.6} />
            <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-orange-500 text-white text-[10px] font-black flex items-center justify-center">{savedCount}</span>
          </button>
          <div className="relative">
            <button onClick={() => setNotificationsOpen((value) => !value)} className="relative w-11 h-11 rounded-2xl bg-white border border-slate-100 text-slate-500 hover:text-orange-600 hover:bg-orange-50 transition-colors flex items-center justify-center">
              <Bell size={20} strokeWidth={2.6} />
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-orange-500 border-2 border-white" />
            </button>
            <NotificationDropdown open={notificationsOpen} />
          </div>
          <button className="h-11 pl-2 pr-3 rounded-2xl bg-white border border-slate-100 flex items-center gap-3 hover:bg-slate-50 transition-colors">
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" className="w-8 h-8 rounded-xl object-cover" alt="Samuel Musa" />
            <span className="hidden sm:block text-xs font-black text-slate-900">Samuel</span>
            <ChevronDown size={15} className="hidden sm:block text-slate-400" />
          </button>
        </div>
      </div>
    </header>
  );
};

const TenantStatCard = ({ label, value, icon: Icon }: { label: string; value: string; icon: typeof Heart }) => (
  <motion.div whileHover={{ y: -4 }} className="bg-white rounded-[28px] border border-slate-100 p-6 shadow-[0_20px_55px_-34px_rgba(15,23,42,0.35)]">
    <div className="flex items-center justify-between mb-6">
      <span className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100">
        <Icon size={22} strokeWidth={2.6} />
      </span>
      <span className="w-10 h-1.5 rounded-full bg-orange-100 overflow-hidden">
        <span className="block w-7 h-full bg-orange-500 rounded-full" />
      </span>
    </div>
    <p className="text-3xl font-black text-slate-950 tracking-tighter">{value}</p>
    <p className="text-[11px] font-black uppercase tracking-[0.18em] text-slate-400 mt-1">{label}</p>
  </motion.div>
);

const RecommendationCard = ({
  home,
  isSaved,
  onSave,
  onDetails,
}: {
  home: (typeof recommendedHomes)[number];
  isSaved: boolean;
  onSave: () => void;
  onDetails: () => void;
}) => (
  <motion.article whileHover={{ y: -6 }} className="snap-start min-w-[300px] sm:min-w-0 bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-[0_24px_70px_-38px_rgba(15,23,42,0.4)]">
    <div className="relative h-52 overflow-hidden">
      <img src={home.image} alt={home.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
      <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-orange-600 text-[10px] font-black shadow-sm">{home.match}% Match</div>
      <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-emerald-500 text-white text-[10px] font-black flex items-center gap-1">
        <ShieldCheck size={13} strokeWidth={3} /> Verified
      </div>
    </div>
    <div className="p-6">
      <h3 className="text-xl font-black text-slate-950 tracking-tight">{home.title}</h3>
      <div className="flex items-center gap-2 text-sm font-bold text-slate-500 mt-2">
        <MapPin size={16} className="text-orange-500" /> {home.location}
      </div>
      <p className="text-2xl font-black text-orange-600 mt-5">{home.price}</p>
      <div className="flex gap-3 mt-6">
        <button onClick={onDetails} className="flex-1 py-3.5 rounded-2xl bg-slate-950 text-white text-[11px] font-black uppercase tracking-widest hover:bg-orange-600 transition-colors">View Details</button>
        <button onClick={onSave} className={`w-12 rounded-2xl border flex items-center justify-center transition-colors ${isSaved ? 'bg-orange-500 text-white border-orange-500' : 'bg-orange-50 text-orange-500 border-orange-100 hover:bg-orange-100'}`}>
          <Heart size={19} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
    </div>
  </motion.article>
);

const SavedPropertyCard = ({ home, onRemove, onDetails }: { home: SavedHome; onRemove: () => void; onDetails: () => void }) => (
  <article className="bg-white rounded-[28px] border border-slate-100 overflow-hidden shadow-[0_20px_60px_-36px_rgba(15,23,42,0.32)]">
    <img src={home.image} alt={home.title} className="w-full h-44 object-cover" />
    <div className="p-5">
      <p className="text-xl font-black text-orange-600">{home.price}</p>
      <h3 className="text-base font-black text-slate-950 mt-1">{home.title}</h3>
      <p className="text-sm font-bold text-slate-500 mt-1">{home.area}</p>
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mt-3">{home.updated}</p>
      <div className="flex gap-2 mt-5">
        <button onClick={onDetails} className="flex-1 py-3 rounded-2xl bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest hover:bg-orange-600 transition-colors">View Details</button>
        <button onClick={onRemove} className="w-11 rounded-2xl bg-rose-50 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors flex items-center justify-center">
          <Trash2 size={17} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  </article>
);

const InspectionTimeline = () => (
  <div className="space-y-4">
    {inspections.map((inspection, index) => (
      <div key={inspection.title} className="relative pl-8">
        <span className="absolute left-0 top-2 w-4 h-4 rounded-full bg-orange-500 border-4 border-orange-100" />
        {index !== inspections.length - 1 && <span className="absolute left-[7px] top-6 bottom-[-18px] w-px bg-orange-100" />}
        <div className="bg-white rounded-[28px] border border-slate-100 p-5 shadow-[0_16px_45px_-32px_rgba(15,23,42,0.3)]">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div>
              <h3 className="text-base font-black text-slate-950">{inspection.title}</h3>
              <p className="text-sm font-bold text-slate-500 mt-1">{inspection.date} • {inspection.time}</p>
              <p className="text-xs font-bold text-slate-400 mt-1">Agent: {inspection.agent}</p>
            </div>
            <span className={`px-3 py-1.5 rounded-xl border text-[10px] font-black uppercase tracking-widest ${statusStyles[inspection.status]}`}>{inspection.status}</span>
          </div>
          <div className="flex flex-wrap gap-2 mt-5">
            <button className="px-4 py-2.5 rounded-xl bg-orange-50 text-orange-600 text-[10px] font-black uppercase tracking-widest">Reschedule</button>
            <button className="px-4 py-2.5 rounded-xl bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest">Cancel</button>
            <button className="px-4 py-2.5 rounded-xl bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest">View Property</button>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const ChatBox = () => {
  const [activeAgent, setActiveAgent] = useState('David Homes');
  const [message, setMessage] = useState('');
  const [thread, setThread] = useState([
    { from: 'agent', text: 'Good morning Samuel. The Lugbe inspection is approved for Tuesday.' },
    { from: 'me', text: 'Great. Can I bring one friend along for the inspection?' },
    { from: 'agent', text: 'Yes, that is fine. I will also share the property link before evening.' },
  ]);
  const agents = [
    { name: 'David Homes', preview: 'Inspection approved for Tuesday', unread: 2 },
    { name: 'Prime Nest Realty', preview: 'The Jabi flat is still available', unread: 1 },
    { name: 'Haven Agents', preview: 'I sent the fee breakdown', unread: 0 },
  ];

  const sendMessage = () => {
    if (!message.trim()) return;
    setThread((current) => [...current, { from: 'me', text: message.trim() }]);
    setMessage('');
  };

  return (
    <div className="grid lg:grid-cols-[320px_1fr] bg-white border border-slate-100 rounded-[32px] overflow-hidden shadow-[0_24px_80px_-42px_rgba(15,23,42,0.35)]">
      <div className="border-b lg:border-b-0 lg:border-r border-slate-100">
        <div className="p-5 border-b border-slate-100">
          <h3 className="text-lg font-black text-slate-950">Messages</h3>
          <p className="text-xs font-bold text-slate-400 mt-1">Real-time agent updates</p>
        </div>
        <div className="divide-y divide-slate-50">
          {agents.map((agent) => (
            <button key={agent.name} onClick={() => setActiveAgent(agent.name)} className={`w-full p-5 text-left flex items-center gap-4 transition-colors ${activeAgent === agent.name ? 'bg-orange-50' : 'hover:bg-slate-50'}`}>
              <span className="w-11 h-11 rounded-2xl bg-slate-950 text-white flex items-center justify-center text-sm font-black">{agent.name[0]}</span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-black text-slate-950 truncate">{agent.name}</span>
                <span className="block text-xs font-bold text-slate-500 truncate mt-1">{agent.preview}</span>
              </span>
              {agent.unread > 0 && <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-[10px] font-black flex items-center justify-center">{agent.unread}</span>}
            </button>
          ))}
        </div>
      </div>
      <div className="min-h-[520px] flex flex-col bg-slate-50/50">
        <div className="p-5 bg-white border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-black text-slate-950">{activeAgent}</h3>
            <p className="text-xs font-bold text-emerald-600 flex items-center gap-1.5 mt-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Online now</p>
          </div>
          <button className="px-4 py-2.5 rounded-xl bg-orange-50 text-orange-600 text-[10px] font-black uppercase tracking-widest">Share Property</button>
        </div>
        <div className="flex-1 p-5 space-y-4 overflow-y-auto">
          {thread.map((bubble, index) => (
            <div key={`${bubble.text}-${index}`} className={`flex ${bubble.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[78%] rounded-[24px] px-5 py-3 text-sm font-medium leading-relaxed ${bubble.from === 'me' ? 'bg-orange-500 text-white rounded-br-md' : 'bg-white text-slate-700 border border-slate-100 rounded-bl-md'}`}>
                {bubble.text}
              </div>
            </div>
          ))}
        </div>
        <div className="p-4 bg-white border-t border-slate-100 flex gap-3">
          <input
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') sendMessage();
            }}
            placeholder="Ask an inspection question..."
            className="flex-1 px-5 py-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-sm font-bold outline-none focus:border-orange-200"
          />
          <button onClick={sendMessage} className="w-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center hover:bg-orange-600 transition-colors">
            <Send size={18} strokeWidth={2.8} />
          </button>
        </div>
      </div>
    </div>
  );
};

const AreaInsightCard = ({ insight }: { insight: (typeof areaInsights)[number] }) => (
  <div className="bg-white rounded-[28px] border border-slate-100 p-6 shadow-[0_18px_50px_-34px_rgba(15,23,42,0.32)]">
    <div className="flex items-center justify-between mb-5">
      <h3 className="text-xl font-black text-slate-950">{insight.area}</h3>
      <span className="w-10 h-10 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
        <MapPin size={18} strokeWidth={2.6} />
      </span>
    </div>
    <div className="space-y-3 text-sm font-bold text-slate-500">
      <p>{insight.price}</p>
      <p>{insight.traffic}</p>
      <p className="text-slate-900">{insight.fit}</p>
    </div>
  </div>
);

const BudgetTracker = () => (
  <div className="bg-slate-950 text-white rounded-[32px] p-7 shadow-[0_25px_80px_-38px_rgba(15,23,42,0.65)]">
    <div className="flex items-center justify-between mb-7">
      <div>
        <h3 className="text-xl font-black">Rent Budget Tracker</h3>
        <p className="text-xs font-bold text-slate-400 mt-1">Simple financial assistant</p>
      </div>
      <Wallet className="text-orange-500" size={28} strokeWidth={2.6} />
    </div>
    <div className="p-5 rounded-[24px] bg-white/5 border border-white/10 mb-6">
      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Your Budget</p>
      <p className="text-4xl font-black tracking-tighter mt-2">₦2.5M</p>
      <div className="h-3 rounded-full bg-white/10 mt-5 overflow-hidden">
        <div className="h-full w-[72%] rounded-full bg-orange-500" />
      </div>
    </div>
    <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-3">Recommended Areas</p>
    <div className="flex flex-wrap gap-2">
      {['Lugbe', 'Lokogoma', 'Kubwa'].map((area) => (
        <span key={area} className="px-4 py-2 rounded-xl bg-white/10 text-sm font-black text-slate-200">{area}</span>
      ))}
    </div>
  </div>
);

const EmptySavedState = ({ onBrowse }: { onBrowse: () => void }) => (
  <div className="bg-white border border-dashed border-orange-200 rounded-[32px] p-10 text-center">
    <div className="w-16 h-16 rounded-3xl bg-orange-50 text-orange-500 flex items-center justify-center mx-auto mb-5">
      <Heart size={28} strokeWidth={2.6} />
    </div>
    <h3 className="text-2xl font-black text-slate-950">You haven’t saved any homes yet.</h3>
    <p className="text-sm font-bold text-slate-500 mt-2">Start a shortlist and RentWithMe will keep track of updates for you.</p>
    <button onClick={onBrowse} className="mt-7 px-7 py-4 bg-orange-500 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-orange-600 transition-colors">
      Browse Listings
    </button>
  </div>
);

const SectionTitle = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div>
    <h2 className="text-2xl md:text-3xl font-black text-slate-950 tracking-tight">{title}</h2>
    <p className="text-sm font-bold text-slate-500 mt-2">{subtitle}</p>
  </div>
);

export default function TenantDashboard({ onNavigate }: TenantDashboardProps) {
  const [activeTab, setActiveTab] = useState<TenantTab>('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [savedHomes, setSavedHomes] = useState<SavedHome[]>(savedSeed);
  const [savedRecommendationIds, setSavedRecommendationIds] = useState<string[]>(['3']);

  const savedCount = useMemo(() => (savedHomes.length === 0 ? 0 : 18 - (savedSeed.length - savedHomes.length)), [savedHomes.length]);

  const toggleRecommendationSave = (id: string) => {
    setSavedRecommendationIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  const overview = (
    <div className="space-y-10">
      <section className="grid xl:grid-cols-[1.55fr_0.95fr] gap-6">
        <div className="bg-white rounded-[36px] border border-slate-100 p-7 md:p-9 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.35)] overflow-hidden relative">
          <div className="relative z-10 max-w-2xl">
            <p className="text-[11px] font-black uppercase tracking-[0.22em] text-orange-500 mb-4">My personal rental assistant</p>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-slate-950 leading-tight">Welcome back, Samuel 👋</h1>
            <p className="text-lg font-semibold text-slate-500 mt-4">Ready to find your next home?</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button onClick={() => setActiveTab('recommendations')} className="px-6 py-4 rounded-2xl bg-orange-500 text-white text-xs font-black uppercase tracking-widest hover:bg-orange-600 transition-colors">See Recommendations</button>
              <button onClick={() => setActiveTab('inspections')} className="px-6 py-4 rounded-2xl bg-orange-50 text-orange-600 text-xs font-black uppercase tracking-widest hover:bg-orange-100 transition-colors">Manage Inspections</button>
            </div>
          </div>
          <div className="absolute right-8 bottom-8 hidden lg:block">
            <div className="w-44 h-44 rounded-[42px] bg-orange-50 border border-orange-100 p-5 rotate-3">
              <div className="h-full rounded-[28px] bg-white shadow-inner flex flex-col justify-center items-center text-center px-4">
                <Zap className="text-orange-500 mb-3" size={32} />
                <p className="text-sm font-black text-slate-950">AI Area Recommender</p>
                <p className="text-[10px] font-bold text-slate-400 mt-2">Jabi and Gwarinpa fit your search.</p>
              </div>
            </div>
          </div>
        </div>
        <BudgetTracker />
      </section>

      <section className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <TenantStatCard label="Saved Homes" value="18" icon={Heart} />
        <TenantStatCard label="Scheduled Inspections" value="3" icon={Calendar} />
        <TenantStatCard label="Unread Messages" value="5" icon={MessageSquare} />
        <TenantStatCard label="Applications Sent" value="2" icon={CheckCircle2} />
      </section>

      <section className="space-y-5">
        <SectionTitle title="Recommended For You" subtitle="Personalized matches based on budget, preferred areas, and saved homes." />
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 overflow-x-auto sm:overflow-visible snap-x pb-2">
          {recommendedHomes.map((home) => (
            <React.Fragment key={home.id}>
              <RecommendationCard
                home={home}
                isSaved={savedRecommendationIds.includes(home.id)}
                onSave={() => toggleRecommendationSave(home.id)}
                onDetails={() => onNavigate('listings')}
              />
            </React.Fragment>
          ))}
        </div>
      </section>

      <section className="grid xl:grid-cols-[1fr_0.9fr] gap-6">
        <div className="bg-white rounded-[32px] border border-slate-100 p-6 shadow-[0_22px_70px_-42px_rgba(15,23,42,0.35)]">
          <div className="flex items-center justify-between mb-6">
            <SectionTitle title="Scheduled Inspections" subtitle="Your next viewings and agent confirmations." />
            <button onClick={() => setActiveTab('inspections')} className="hidden sm:block text-xs font-black text-orange-600 uppercase tracking-widest">View all</button>
          </div>
          <InspectionTimeline />
        </div>
        <div className="space-y-6">
          <div className="bg-white rounded-[32px] border border-slate-100 p-6 shadow-[0_22px_70px_-42px_rgba(15,23,42,0.35)]">
            <SectionTitle title="Applications" subtitle="Track approval progress without guesswork." />
            <div className="mt-5 space-y-3">
              {applications.slice(0, 2).map((application) => (
                <div key={application.property} className="p-4 rounded-2xl bg-slate-50 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-black text-slate-950">{application.property}</p>
                    <p className="text-xs font-bold text-slate-400 mt-1">Submitted: {application.submitted}</p>
                  </div>
                  <span className={`px-3 py-1.5 rounded-xl border text-[10px] font-black whitespace-nowrap ${statusStyles[application.status]}`}>{application.status}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-orange-50 rounded-[32px] border border-orange-100 p-6">
            <p className="text-[11px] font-black uppercase tracking-widest text-orange-600">Smart AI Features</p>
            <h3 className="text-2xl font-black text-slate-950 mt-2">Based on your budget and work location, we recommend Jabi and Gwarinpa.</h3>
          </div>
        </div>
      </section>
    </div>
  );

  const savedView = (
    <div className="space-y-6">
      <SectionTitle title="Saved Homes" subtitle="Your shortlist of favorited properties and recent changes." />
      {savedHomes.length === 0 ? (
        <EmptySavedState onBrowse={() => onNavigate('listings')} />
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {savedHomes.map((home) => (
            <React.Fragment key={home.id}>
              <SavedPropertyCard home={home} onDetails={() => onNavigate('listings')} onRemove={() => setSavedHomes((current) => current.filter((item) => item.id !== home.id))} />
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );

  const applicationsView = (
    <div className="space-y-6">
      <SectionTitle title="Applications" subtitle="Follow each rental application from submission to decision." />
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {applications.map((application) => (
          <div key={application.property} className="bg-white rounded-[28px] border border-slate-100 p-6 shadow-[0_20px_60px_-38px_rgba(15,23,42,0.32)]">
            <h3 className="text-lg font-black text-slate-950">{application.property}</h3>
            <p className="text-sm font-bold text-slate-500 mt-4">Application Status: <span className="text-slate-950">{application.status}</span></p>
            <p className="text-sm font-bold text-slate-500 mt-2">Submitted: {application.submitted}</p>
            <span className={`inline-flex mt-6 px-4 py-2 rounded-2xl border text-[10px] font-black uppercase tracking-widest ${statusStyles[application.status]}`}>{application.status}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return overview;
      case 'saved':
        return savedView;
      case 'inspections':
        return (
          <div className="space-y-6">
            <SectionTitle title="My Inspections" subtitle="A calm timeline for every scheduled inspection." />
            <InspectionTimeline />
          </div>
        );
      case 'messages':
        return <ChatBox />;
      case 'applications':
        return applicationsView;
      case 'recommendations':
        return (
          <div className="space-y-6">
            <SectionTitle title="Recommended For You" subtitle="Smart matches that learn from your shortlist." />
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {recommendedHomes.map((home) => (
                <React.Fragment key={home.id}>
                  <RecommendationCard home={home} isSaved={savedRecommendationIds.includes(home.id)} onSave={() => toggleRecommendationSave(home.id)} onDetails={() => onNavigate('listings')} />
                </React.Fragment>
              ))}
            </div>
          </div>
        );
      case 'area-insights':
        return (
          <div className="space-y-6">
            <SectionTitle title="Area Insights" subtitle="Understand price, traffic, and lifestyle before you book." />
            <div className="grid lg:grid-cols-[1fr_360px] gap-6">
              <div className="grid sm:grid-cols-2 gap-6">
                {areaInsights.map((insight) => (
                  <React.Fragment key={insight.area}>
                    <AreaInsightCard insight={insight} />
                  </React.Fragment>
                ))}
              </div>
              <BudgetTracker />
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-6">
            <SectionTitle title="Profile Settings" subtitle="Keep your budget, preferred areas, and contact details current." />
            <div className="bg-white rounded-[32px] border border-slate-100 p-6 md:p-8 shadow-[0_22px_70px_-42px_rgba(15,23,42,0.35)] grid md:grid-cols-2 gap-6">
              {[
                ['Name', 'Samuel Musa'],
                ['Phone number', '+234 801 000 2045'],
                ['Preferred areas', 'Jabi, Lugbe, Gwarinpa'],
                ['Budget range', '₦1.5M - ₦2.5M'],
                ['Property preferences', '2 bedrooms, serviced, secure estate'],
                ['Work location', 'Central Business District'],
              ].map(([label, value]) => (
                <label key={label} className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</span>
                  <input defaultValue={value} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border border-slate-100 text-sm font-bold text-slate-800 outline-none focus:border-orange-200" />
                </label>
              ))}
              <button className="md:col-span-2 py-4 rounded-2xl bg-orange-500 text-white text-xs font-black uppercase tracking-widest hover:bg-orange-600 transition-colors">Save Profile</button>
            </div>
          </div>
        );
      default:
        return overview;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex overflow-x-hidden">
      <TenantSidebar activeTab={activeTab} onTabChange={setActiveTab} onLogout={() => onNavigate('home')} isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <main className="flex-1 min-w-0 pb-28 lg:pb-0">
        <TenantTopBar onMenu={() => setMobileOpen(true)} savedCount={savedCount} />
        <div className="max-w-[1500px] mx-auto w-full px-4 md:px-8 py-8 md:py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        <nav className="lg:hidden fixed left-3 right-3 bottom-4 z-40 bg-slate-950/95 backdrop-blur-xl border border-white/10 rounded-[28px] p-2 flex items-center justify-between shadow-[0_20px_60px_-20px_rgba(15,23,42,0.9)]">
          {[
            { id: 'overview' as TenantTab, label: 'Home', icon: HomeIcon },
            { id: 'recommendations' as TenantTab, label: 'Search', icon: Search },
            { id: 'saved' as TenantTab, label: 'Saved', icon: Heart },
            { id: 'messages' as TenantTab, label: 'Messages', icon: MessageSquare },
            { id: 'settings' as TenantTab, label: 'Profile', icon: User },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button key={item.id} onClick={() => setActiveTab(item.id)} className={`flex-1 min-w-0 px-2 py-3 rounded-2xl flex flex-col items-center gap-1 transition-colors ${isActive ? 'bg-orange-500 text-white' : 'text-slate-400'}`}>
                <Icon size={20} strokeWidth={isActive ? 3 : 2.2} />
                <span className="text-[9px] font-black uppercase tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </main>
    </div>
  );
}
