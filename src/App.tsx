/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Search, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  Users, 
  ArrowRight, 
  Menu, 
  X,
  Star,
  ChevronRight,
  TrendingUp,
  Landmark,
  Home as HomeIcon,
  Phone,
  LayoutGrid,
  Heart,
  Zap,
  BarChart3 as BarChart,
  Inbox,
  Calendar,
  Wallet,
  Bath,
  Maximize,
  Share2,
  Eye,
  EyeOff,
  User,
  Shield,
  ArrowLeft,
  Smartphone,
  Mail,
  Lock,
  Globe,
  LayoutDashboard,
  PlusCircle,
  MessageSquare,
  LogOut,
  Bell,
  ChevronDown,
  MoreVertical,
  ExternalLink,
  Pencil,
  Trash2,
  Megaphone,
  Check,
  Send,
  Building,
  Image as ImageIcon,
  Video,
  Layers,
  Map,
  Plus,
  Settings,
  Info,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart as RechartsBarChart,
  Bar,
} from 'recharts';
import { AREAS, FEATURED_PROPERTIES, LISTING_PROPERTIES } from './data';
import { canAccessDashboard, canAccessTenantDashboard, createAuthenticatedSession, validateLogin } from './lib/auth';
import { computeMoveInCosts, formatNaira } from './lib/financials';
import { applyListingFilters, DEFAULT_LISTING_FILTERS, type BedroomFilter, type ListingSort } from './lib/listings';
import TenantDashboard from './TenantDashboard';
import type { Property, Session, UserRole, View } from './types';


// --- Components ---

interface NavbarProps {
  activeView: View;
  onNavigate: (view: View) => void;
}

const Navbar = ({ activeView, onNavigate }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled 
          ? 'py-4' 
          : 'py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className={`relative transition-all duration-500 px-6 md:px-10 py-4 rounded-[32px] flex items-center justify-between ${
          isScrolled 
            ? 'bg-white/80 backdrop-blur-xl shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] border border-white/20' 
            : 'bg-transparent border border-transparent'
        }`}>
          {/* Brand */}
          <button 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-3 group transition-transform active:scale-95 text-left"
          >
            <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center text-white shadow-orange-glow group-hover:rotate-6 transition-transform">
              <Building2 size={24} strokeWidth={2.5} />
            </div>
            <span className="text-xl font-black tracking-tighter text-slate-900 leading-none">
              RentWithMe<span className="text-orange-500">.</span>
            </span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-2">
            {[
              { label: 'Properties', id: 'listings' },
              { label: 'Neighborhoods', id: 'areas' },
              { label: 'For Agents', id: 'agents' },
              { label: 'Guidance', id: 'how-it-works' },
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id as any)}
                className={`relative px-6 py-2 text-[11px] font-black uppercase tracking-[0.15em] transition-all rounded-full ${
                  activeView === link.id 
                    ? 'text-orange-600' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                {link.label}
                {activeView === link.id && (
                  <motion.div 
                    layoutId="nav-active-pill"
                    className="absolute inset-0 bg-orange-100/50 rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button 
              onClick={() => onNavigate('login')}
              className="px-6 py-3 text-[11px] font-black uppercase tracking-widest text-slate-900 hover:text-orange-500 transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={() => onNavigate('signup')}
              className="px-8 py-3 bg-gray-950 text-white rounded-2xl text-[11px] font-black uppercase tracking-widest shadow-xl hover:bg-orange-500 hover:shadow-orange-glow transition-all active:scale-95"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <button 
               onClick={() => onNavigate('signup')}
               className="p-3 bg-orange-500 text-white rounded-xl shadow-orange-glow active:scale-90 transition-all font-black"
            >
               <User size={20} />
            </button>
            <button 
              className="p-2 text-slate-900 active:scale-90 transition-all"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl shadow-[0_40px_80px_-20px_rgba(0,0,0,0.2)] border border-slate-100 p-8 lg:hidden mx-4 mt-2 rounded-[40px] z-50 origin-top"
          >
            <div className="space-y-4">
              {[
                { label: 'Properties', id: 'listings' },
                { label: 'Neighborhoods', id: 'areas' },
                { label: 'For Agents', id: 'agents' },
                { label: 'Guidance', id: 'how-it-works' },
              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => { onNavigate(link.id as any); setIsMobileMenuOpen(false); }}
                  className={`w-full text-left p-5 rounded-2xl text-xs font-black uppercase tracking-[0.2em] transition-all ${
                    activeView === link.id 
                      ? 'bg-orange-50 text-orange-500 translate-x-2' 
                      : 'text-slate-500 active:translate-x-1'
                  }`}
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-6 mt-2 border-t border-slate-100 grid grid-cols-2 gap-4">
                <button 
                  onClick={() => { onNavigate('login'); setIsMobileMenuOpen(false); }}
                  className="py-5 bg-slate-50 text-slate-900 rounded-2xl font-black uppercase tracking-widest text-[10px]"
                >
                  Sign In
                </button>
                <button 
                  onClick={() => { onNavigate('signup'); setIsMobileMenuOpen(false); }}
                  className="py-5 bg-orange-500 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-orange-glow shadow-orange-500/30"
                >
                  Join Now
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const AreasPage = ({ onNavigate }: { onNavigate: (view: 'home' | 'areas' | 'listings' | 'agents' | 'how-it-works' | 'property-details') => void }) => {
  return (
    <div className="pt-32 pb-20 bg-[#F8FAFC]">
      {/* 1. Top Hero Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-24">
        <div className="relative rounded-[48px] overflow-hidden bg-gray-900 aspect-[21/9] flex items-center p-12 md:p-20 group">
          <img src="https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=1600" className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-[20s] group-hover:scale-110" alt="Abuja Skyline" />
          <div className="relative z-10 max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-[1.1] tracking-tight">
              Find the Right Area in <br /><span className="text-orange-500 underline decoration-white/20 underline-offset-8">Abuja</span> for Your Lifestyle.
            </h1>
            <p className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed font-medium">
              Compare rent prices, traffic, safety, and available homes across Abuja districts.
            </p>
            <div className="flex flex-col lg:flex-row gap-2 bg-white p-2 rounded-[32px] shadow-2xl items-stretch">
              <div className="flex-[1.5] px-6 py-4 flex items-center gap-3 border-r border-gray-100 last:border-0">
                <Search className="text-orange-500" size={20} strokeWidth={3} />
                <input type="text" placeholder="Search by area name..." className="w-full text-sm font-bold outline-none placeholder:text-gray-400" />
              </div>
              <div className="flex-1 px-6 py-4 flex items-center gap-3 border-r border-gray-100 last:border-0">
                <Landmark className="text-orange-500" size={20} strokeWidth={3} />
                <select className="w-full text-sm font-bold bg-transparent outline-none cursor-pointer">
                  <option>Any Budget</option>
                  <option>₦500k - ₦2M</option>
                  <option>₦2M - ₦5M</option>
                  <option>₦5M+</option>
                </select>
              </div>
              <div className="flex-1 px-6 py-4 flex items-center gap-3 border-r border-gray-100 last:border-0">
                <HomeIcon className="text-orange-500" size={20} strokeWidth={3} />
                <select className="w-full text-sm font-bold bg-transparent outline-none cursor-pointer">
                  <option>Property Type</option>
                  <option>Apartment</option>
                  <option>Duplex</option>
                  <option>Self-Contain</option>
                </select>
              </div>
              <button 
                onClick={() => onNavigate('listings')}
                className="bg-orange-500 text-white px-8 py-4 rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-orange-600 shadow-orange-glow transition-all"
              >
                Explore Areas
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Popular Areas Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight mb-4">Discover Districts<span className="text-orange-500">.</span></h2>
            <p className="text-gray-500 font-medium max-w-lg">Click explore to see detailed guides and listings for each neighborhood.</p>
          </div>
          <div className="hidden md:flex gap-3">
             <button 
               onClick={() => onNavigate('listings')}
               className="flex items-center gap-2 px-6 py-3 bg-white rounded-full border-2 border-gray-100 text-sm font-black text-gray-600 hover:border-orange-500 hover:text-orange-500 transition-all"
             >
               Filter by Zone <ChevronRight size={18} />
             </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {AREAS.map((area, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -12 }}
              className="bg-white rounded-[40px] overflow-hidden shadow-sleek border border-gray-100 flex flex-col group relative"
            >
              <div className="h-56 relative overflow-hidden">
                <img src={area.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={area.name} />
                <div className="absolute top-4 left-4">
                   <div className="px-3 py-1 bg-green-500 text-white rounded-full text-[10px] font-black tracking-widest">VERIFIED</div>
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <h3 className="text-2xl font-black text-gray-900 mb-6 tracking-tight">{area.name}</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-bold">Avg Rent</span>
                    <span className="text-gray-900 font-black">{area.avgRent}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-bold">Listings</span>
                    <span className="text-orange-500 font-black">{area.listings} Available</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-bold">Safety</span>
                    <div className="flex items-center gap-1 text-gray-900 font-black">
                      <Star size={14} className="fill-orange-500 text-orange-500" /> {area.safetyRating}/5
                    </div>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 font-bold">Traffic</span>
                    <span className="text-gray-900 font-black">{area.trafficLevel}</span>
                  </div>
                </div>

                <button 
                  onClick={() => onNavigate('listings')}
                  className="w-full py-4 bg-gray-50 text-gray-900 font-black uppercase tracking-widest text-[10px] rounded-2xl hover:bg-orange-500 hover:text-white transition-all shadow-sm"
                >
                  Explore Area
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Compare Districts Section */}
      <section className="bg-gray-900 py-32 mb-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-xl">
               <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">Compare Districts<span className="text-orange-500">.</span></h2>
               <p className="text-gray-400 font-medium text-lg leading-relaxed">Evaluation of Abuja's most popular residential hubs to help you make an informed decision.</p>
            </div>
            <button 
              onClick={() => onNavigate('listings')}
              className="flex items-center gap-2 px-8 py-4 bg-orange-500/10 text-orange-500 rounded-2xl text-sm font-black uppercase tracking-widest border border-orange-500/20 hover:bg-orange-500 hover:text-white transition-all"
            >
              Browse All Listings <ArrowRight size={18} strokeWidth={3} />
            </button>
          </div>
          <div className="bg-gray-800 rounded-[40px] overflow-hidden border border-white/5 shadow-2xl">
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[800px]">
                <thead>
                  <tr className="border-b border-white/5 bg-white/5">
                    <th className="px-10 py-8 text-[11px] font-black text-orange-500 uppercase tracking-[0.25em]">Area Name</th>
                    <th className="px-10 py-8 text-[11px] font-black text-orange-500 uppercase tracking-[0.25em]">Avg Rent</th>
                    <th className="px-10 py-8 text-[11px] font-black text-orange-500 uppercase tracking-[0.25em]">Lifestyle</th>
                    <th className="px-10 py-8 text-[11px] font-black text-orange-500 uppercase tracking-[0.25em]">Traffic</th>
                    <th className="px-10 py-8 text-[11px] font-black text-orange-500 uppercase tracking-[0.25em]">Best For</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {AREAS.slice(0, 5).map((area, idx) => (
                    <tr key={idx} className="hover:bg-white/5 transition-colors group cursor-pointer" onClick={() => onNavigate('listings')}>
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl overflow-hidden bg-gray-700">
                             <img src={area.image} className="w-full h-full object-cover" alt="" />
                          </div>
                          <span className="font-black text-white text-lg tracking-tight">{area.name}</span>
                        </div>
                      </td>
                      <td className="px-10 py-8 text-gray-400 font-bold text-lg">{area.avgRent}</td>
                      <td className="px-10 py-8">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-white/10 ${
                          area.lifestyle === 'Luxury' ? 'bg-orange-500/10 text-orange-500' : 
                          area.lifestyle === 'Affordable' ? 'bg-green-500/10 text-green-500' : 'bg-white/10 text-white'
                        }`}>
                          {area.lifestyle}
                        </span>
                      </td>
                      <td className="px-10 py-8 text-gray-400 font-bold">{area.trafficLevel}</td>
                      <td className="px-10 py-8 text-gray-400 font-bold">{area.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Smart Recommendation Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">Smart Recommendations<span className="text-orange-500">.</span></h2>
          <p className="text-gray-500 font-medium max-w-xl mx-auto">We've categorized districts to help you find the perfect match for your life stage.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {[
            { title: 'Best Affordable Areas', items: ['Lugbe', 'Kubwa', 'Nyanya'], bg: 'bg-[#F0FDF4]', border: 'border-green-100', text: 'text-green-600', icon: <TrendingUp size={32} /> },
            { title: 'Best Premium Areas', items: ['Maitama', 'Asokoro', 'Wuse 2'], bg: 'bg-[#FFF7ED]', border: 'border-orange-100', text: 'text-orange-600', icon: <Star size={32} /> },
            { title: 'Young Professionals', items: ['Jabi', 'Garki', 'Wuse'], bg: 'bg-[#EFF6FF]', border: 'border-blue-100', text: 'text-blue-600', icon: <LayoutGrid size={32} /> },
            { title: 'Best Family Areas', items: ['Lokogoma', 'Gwarinpa', 'Kubwa'], bg: 'bg-[#FAF5FF]', border: 'border-purple-100', text: 'text-purple-600', icon: <HomeIcon size={32} /> },
          ].map((cat, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ scale: 1.02 }}
              className={`${cat.bg} ${cat.border} border p-12 rounded-[48px] shadow-sm flex flex-col`}
            >
              <div className={`${cat.text} mb-8`}>{cat.icon}</div>
              <h3 className="text-xl font-black text-gray-900 mb-8 leading-tight tracking-tight">{cat.title}</h3>
              <ul className="space-y-5">
                {cat.items.map((item, i) => (
                  <li 
                    key={i} 
                    className="flex items-center gap-3 font-bold text-gray-700 group cursor-pointer hover:text-orange-500 transition-colors"
                    onClick={() => onNavigate('listings')}
                  >
                    <CheckCircle2 size={18} className={cat.text} /> {item}
                  </li>
                ))}
              </ul>
              <div className="mt-12 pt-8 border-t border-black/5">
                <button 
                  onClick={() => onNavigate('listings')}
                  className={`text-xs font-black uppercase tracking-widest ${cat.text} flex items-center gap-2 group`}
                >
                  See Listings <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Interactive Map Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <div className="bg-gray-100 rounded-[64px] h-[600px] relative overflow-hidden border-8 border-white shadow-2xl group ring-1 ring-gray-100">
          <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1600" className="w-full h-full object-cover opacity-60 grayscale-[0.5] group-hover:scale-105 transition-transform duration-[20s]" alt="Map" />
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent pointer-events-none"></div>
          
          {/* Pulsing Pins */}
          {[
            { top: '30%', left: '40%', name: 'Maitama', rent: '₦8M+', listings: 45 },
            { top: '50%', left: '55%', name: 'Jabi', rent: '₦3M', listings: 38 },
            { top: '70%', left: '35%', name: 'Lugbe', rent: '₦1.5M', listings: 120 },
            { top: '45%', left: '20%', name: 'Wuse 2', rent: '₦4.5M', listings: 62 },
          ].map((pin, i) => (
            <div 
              key={i} 
              style={{ top: pin.top, left: pin.left }} 
              className="absolute -translate-x-1/2 -translate-y-1/2 group/pin cursor-pointer"
              onClick={() => onNavigate('listings')}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-orange-500 rounded-full animate-ping opacity-25"></div>
                <div className="relative z-10 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:bg-orange-500 transition-colors group-hover/pin:text-white text-orange-500">
                   <MapPin size={24} strokeWidth={3} />
                </div>
                {/* Hover Card */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 w-56 bg-white p-6 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] opacity-0 group-hover/pin:opacity-100 transition-all scale-90 group-hover/pin:scale-100 pointer-events-none z-50">
                   <h4 className="text-lg font-black text-gray-900 mb-2">{pin.name}</h4>
                   <div className="space-y-2">
                     <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                        <span>Avg Rent</span>
                        <span className="text-orange-500">{pin.rent}</span>
                     </div>
                     <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-gray-400">
                        <span>Listings</span>
                        <span className="text-gray-900">{pin.listings} Available</span>
                     </div>
                   </div>
                   <div className="mt-4 pt-4 border-t border-gray-50 flex items-center gap-2 text-[10px] font-black text-gray-600">
                      <ShieldCheck size={12} className="text-green-500" /> Safe District
                   </div>
                </div>
              </div>
            </div>
          ))}

          <div className="absolute bottom-12 left-12 p-8 bg-white rounded-[32px] shadow-2xl max-w-sm border border-gray-100 backdrop-blur-xl bg-white/90">
            <h4 className="text-xl font-black text-gray-900 mb-4 tracking-tight">Interactive Map Simulation</h4>
            <p className="text-sm text-gray-500 font-medium leading-relaxed mb-6">Hover over pins to discover district-specific data, pricing trends, and availability stats in real-time across the FCT.</p>
            <button 
              onClick={() => onNavigate('listings')}
              className="flex items-center gap-2 text-orange-500 font-black uppercase tracking-widest text-[10px] hover:translate-x-2 transition-transform"
            >
              Expand Map View <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </section>

      {/* 8. Reviews from Residents */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">Resident Insights<span className="text-orange-500">.</span></h2>
          <p className="text-gray-500 font-medium">Real feedback from people currently living in these districts.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { area: 'Lugbe', comment: "Good for workers going airport road. Affordable lifestyle and many new estates are popping up.", author: "Samuel A." },
            { area: 'Kubwa', comment: "Affordable but traffic in mornings can be intense. Otherwise, markets here are the best in FCT.", author: "Grace E." },
            { area: 'Maitama', comment: "Absolute peace of mind. Security is top-notch, though cost of living is noticeably higher.", author: "Bello K." },
          ].map((review, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[40px] shadow-sleek border border-gray-100 flex flex-col group hover:border-orange-500 transition-colors cursor-pointer" onClick={() => onNavigate('listings')}>
              <div className="flex items-center gap-2 mb-6">
                <span className="px-3 py-1 bg-orange-50 text-orange-500 rounded-full text-[10px] font-black tracking-widest">{review.area}</span>
                 <div className="flex gap-0.5 text-orange-400">
                   {[...Array(5)].map((_, i) => <Star key={i} size={12} className="fill-current" />)}
                 </div>
              </div>
              <p className="text-gray-600 font-medium leading-relaxed mb-8 italic">"{review.comment}"</p>
              <div className="mt-auto flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-black text-xs text-gray-400">
                  {review.author[0]}
                </div>
                <span className="font-black text-sm text-gray-900">{review.author}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. CTA Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-12">
        <div className="bg-gray-900 p-16 md:p-24 rounded-[64px] text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-[1.1]">Still unsure <br className="hidden md:block" />where to live?</h2>
            <p className="text-lg md:text-xl text-gray-400 mb-12 max-w-xl mx-auto font-medium">Use our smart matching tool to discover the perfect neighborhood based on your commute, budget, and lifestyle needs.</p>
            <button 
              onClick={() => onNavigate('how-it-works')}
              className="bg-orange-500 text-white px-12 py-6 rounded-full font-black uppercase tracking-widest shadow-orange-glow hover:bg-orange-600 transition-all flex items-center justify-center gap-4 mx-auto group"
            >
              Match Me with an Area <ArrowRight size={24} strokeWidth={3} className="group-hover:translate-x-2 transition-transform" />
            </button>
            <p className="mt-8 text-gray-500 text-xs font-bold uppercase tracking-widest">Free recommendation guide for all users</p>
          </div>
        </div>
      </section>
    </div>
  );
};


const HowItWorksPage = ({ onNavigate }: { onNavigate: (view: 'home' | 'areas' | 'listings' | 'agents' | 'how-it-works' | 'property-details' | 'login' | 'signup' | 'forgot-password' | 'otp' | 'agent-dashboard') => void }) => {
  return (
    <div className="pt-32 pb-20 bg-[#F8FAFC]">
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] mb-8 tracking-tighter">
                Renting in <span className="text-orange-500 underline decoration-white/20 underline-offset-8">Abuja</span> <br />Just Got Easier.
              </h1>
              <p className="text-xl text-gray-500 mb-12 leading-relaxed font-medium">
                Find verified homes, compare full move-in costs, book secure inspections, and move in with total confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => onNavigate('listings')}
                  className="bg-orange-500 text-white px-10 py-5 rounded-[24px] font-black uppercase tracking-widest text-sm hover:bg-orange-600 shadow-orange-glow transition-all"
                >
                  Find a Home
                </button>
                <button 
                  onClick={() => onNavigate('agents')}
                  className="bg-white text-gray-900 border-2 border-gray-100 px-10 py-5 rounded-[24px] font-black uppercase tracking-widest text-sm hover:border-orange-500 hover:text-orange-500 transition-all"
                >
                  List Property
                </button>
              </div>
            </motion.div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=1200" 
              className="rounded-[48px] shadow-2xl relative z-10" 
              alt="Searching homes" 
            />
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-orange-500/5 rounded-full blur-3xl"></div>
          </div>
        </div>
      </section>

      {/* 2. Main Steps Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-32 text-center">
        <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-20 tracking-tight">Simple as 1, 2, 3... 4<span className="text-orange-500">.</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { step: 'Step 1', title: 'Search Homes', icon: <Search size={32} />, desc: 'Browse verified houses by area, budget, and property type.' },
            { step: 'Step 2', title: 'Compare Costs', icon: <Wallet size={32} />, desc: 'See full move-in costs including agency, legal, and caution fees.' },
            { step: 'Step 3', title: 'Schedule Inspection', icon: <Calendar size={32} />, desc: 'Book secure viewing appointments with verified agents.' },
            { step: 'Step 4', title: 'Move In', icon: <HomeIcon size={32} />, desc: 'Choose the right house and proceed with absolute peace of mind.' },
          ].map((s, i) => (
            <div key={i} className="bg-white p-12 rounded-[48px] shadow-sleek border border-gray-50 flex flex-col items-center group hover:border-orange-500 transition-colors">
              <div className="text-orange-500 mb-8 p-6 bg-orange-50 rounded-3xl group-hover:scale-110 transition-transform">
                {s.icon}
              </div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">{s.step}</p>
              <h3 className="text-xl font-black text-gray-900 mb-4 tracking-tight">{s.title}</h3>
              <p className="text-gray-500 text-sm font-medium leading-relaxed leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Why RentWithMe Section */}
      <section className="bg-gray-900 py-32 mb-32 rounded-[64px] mx-4 md:mx-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">Why We Are Different<span className="text-orange-500">.</span></h2>
            <p className="text-gray-400 font-medium text-lg">We prioritize safety and transparency above everything else.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Verified Listings Check', desc: 'Every property listed is vetted by our team to significantly reduce fake or ghost listings.' },
              { title: 'Transparent Pricing Pricing', desc: 'No surprise charges. We display the breakdown of every fee before you even visit.' },
              { title: 'Trusted Agents Partners', desc: 'Connect with agents who have proven track records, ratings, and verified IDs.' },
            ].map((f, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-12 rounded-[48px] hover:bg-white/10 transition-colors">
                <h3 className="text-2xl font-black text-white mb-6 tracking-tight text-orange-500">{f.title}</h3>
                <p className="text-gray-400 font-medium leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 & 5. Duo Split Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="bg-white p-12 md:p-20 rounded-[56px] border border-gray-100 shadow-sleek group">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-8 tracking-tight">Looking for <br />a House?</h2>
            <ul className="space-y-6 mb-12">
              {['Faster house hunting search', 'Better data-driven decisions', 'Safer renting environment', 'In-depth Abuja area insights'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-bold text-gray-700">
                  <CheckCircle2 size={20} className="text-orange-500" /> {item}
                </li>
              ))}
            </ul>
            <button 
              onClick={() => onNavigate('listings')}
              className="w-full sm:w-auto px-10 py-5 bg-orange-500 text-white rounded-3xl font-black uppercase tracking-widest text-xs shadow-orange-glow hover:bg-orange-600 transition-all"
            >
              Start Searching
            </button>
          </div>
          <div className="bg-orange-500 p-12 md:p-20 rounded-[56px] text-white shadow-orange-glow group">
            <h2 className="text-3xl md:text-5xl font-black mb-8 tracking-tight">Agent or <br />Landlord?</h2>
            <ul className="space-y-6 mb-12">
              {['Reach thousands more renters', 'Easily manage all listings', 'Get pre-qualified high-quality leads', 'Build trust with a verified badge'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-bold text-white/90">
                  <CheckCircle2 size={20} className="text-white" /> {item}
                </li>
              ))}
            </ul>
            <button 
              onClick={() => onNavigate('agents')}
              className="w-full sm:w-auto px-10 py-5 bg-white text-orange-500 rounded-3xl font-black uppercase tracking-widest text-xs shadow-xl hover:bg-gray-50 transition-all"
            >
              List a Property
            </button>
          </div>
        </div>
      </section>

      {/* 6. Inspection Process Section */}
      <section className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">The Inspection Process<span className="text-orange-500">.</span></h2>
          <p className="text-gray-500 font-medium">How we ensure your safety during viewings.</p>
        </div>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-100 md:left-1/2 md:-translate-x-1/2"></div>
          <div className="space-y-16">
            {[
              { step: '01', title: 'Choose Property', desc: 'Find a house you love on our listings page.' },
              { step: '02', title: 'Book Time', desc: 'Select a suitable inspection window from the agent\'s calendar.' },
              { step: '03', title: 'Meet Verified Contact', desc: 'Go to location and meet the agent whose ID is verified on file.' },
              { step: '04', title: 'Inspect House', desc: 'Thoroughly check the property while referencing our verification checklist.' },
              { step: '05', title: 'Decide Safely', desc: 'Proceed with payments only through secure channels.' },
            ].map((s, i) => (
              <div key={i} className={`relative flex items-start gap-12 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="w-16 h-16 rounded-full bg-orange-500 text-white flex items-center justify-center font-black text-xl z-10 border-[6px] border-white shadow-xl md:absolute md:left-1/2 md:-translate-x-1/2">
                  {s.step}
                </div>
                <div className={`flex-1 md:w-[42%] ${i % 2 === 0 ? 'md:pr-20 md:text-right' : 'md:pl-20 md:text-left'}`}>
                  <h3 className="text-xl font-black text-gray-900 mb-3 tracking-tight">{s.title}</h3>
                  <p className="text-gray-500 text-sm font-medium leading-relaxed leading-relaxed">{s.desc}</p>
                </div>
                <div className="hidden md:block flex-1 md:w-[42%]"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-16 text-center tracking-tight">Common Questions<span className="text-orange-500">.</span></h2>
        <div className="space-y-6">
          {[
            { q: 'How are listings verified?', a: 'Our verification team physically or digitally audits listings to confirm availability and ensure the photos match reality. Agents must also provide valid IDs.' },
            { q: 'Do I pay to browse houses?', a: 'No, browsing all listings and area guides on RentWithMe is completely free for all users.' },
            { q: 'Can I talk to agents directly?', a: 'Yes, once you express interest or book an inspection, you can chat with the verified agent directly through our platform.' },
            { q: 'How do inspections work?', a: 'Inspections are coordinated through our booking tool. You meet the agent at the property, ensuring a standardized and safer viewing experience.' },
            { q: 'Are house fees refundable?', a: 'Rental agreements and fees are typically governed by the landlord-tenant laws of Abuja and your specific contract. We advise reviewing all terms before payment.' },
          ].map((faq, i) => (
             <div key={i} className="bg-white p-8 md:p-10 rounded-[32px] border border-gray-100 shadow-sm cursor-pointer group hover:border-orange-500 transition-colors">
                <h3 className="text-lg font-black text-gray-900 mb-4 flex justify-between items-center group-hover:text-orange-500 transition-colors">
                  {faq.q} <ChevronRight size={18} className="text-gray-300" />
                </h3>
                <p className="text-gray-500 font-medium leading-relaxed">{faq.a}</p>
             </div>
          ))}
        </div>
      </section>

      {/* 9. Final CTA Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="orange-gradient p-16 md:p-24 rounded-[64px] text-center text-white relative overflow-hidden shadow-orange-glow">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-[1.1]">Ready to Find Your <br className="hidden md:block" />Next Home?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
               <button onClick={() => onNavigate('listings')} className="bg-white text-orange-600 px-12 py-6 rounded-full font-black uppercase tracking-widest shadow-2xl hover:bg-orange-50 transition-all flex items-center justify-center gap-3 w-full sm:w-auto group">
                 Browse Listings <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
               </button>
               <button onClick={() => onNavigate('agents')} className="bg-gray-900 text-white px-12 py-6 rounded-full font-black uppercase tracking-widest shadow-2xl hover:bg-gray-800 transition-all w-full sm:w-auto">
                 Join as Agent
               </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};


const ForAgentsPage = ({ onNavigate }: { onNavigate: (view: 'home' | 'areas' | 'listings' | 'agents' | 'how-it-works' | 'property-details' | 'login' | 'signup' | 'forgot-password' | 'otp' | 'agent-dashboard') => void }) => {
  return (
    <div className="pt-32 pb-20 bg-[#F8FAFC]">
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-50 border border-green-100 rounded-full text-green-600 text-xs font-black mb-8">
                <ShieldCheck size={14} strokeWidth={3} />
                <span className="uppercase tracking-widest">Built for Abuja Real Estate Professionals</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] mb-8 tracking-tighter">
                Get More Qualified <br />
                <span className="text-orange-500 underline decoration-gray-900/5 underline-offset-8">Tenants</span> in Abuja.
              </h1>
              <p className="text-xl text-gray-500 mb-12 leading-relaxed font-medium">
                List your properties, build trust, manage inquiries, and grow your rental business with RentWithMe's premium toolset.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => onNavigate('home')}
                  className="bg-orange-500 text-white px-10 py-5 rounded-[24px] font-black uppercase tracking-widest text-sm hover:bg-orange-600 shadow-orange-glow transition-all"
                >
                  Start Listing Now
                </button>
                <button 
                  onClick={() => onNavigate('how-it-works')}
                  className="bg-white text-gray-900 border-2 border-gray-100 px-10 py-5 rounded-[24px] font-black uppercase tracking-widest text-sm hover:border-orange-500 hover:text-orange-500 transition-all"
                >
                  Book A Demo
                </button>
              </div>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[600px] flex items-center justify-center pt-12 lg:pt-0"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-orange-500/5 rounded-full blur-[100px] -z-10"></div>
            
            {/* Dashboard Mockup Card */}
            <div className="bg-white rounded-[48px] shadow-2xl border border-gray-100 p-8 w-full relative overflow-hidden group">
              <div className="flex items-center justify-between mb-10">
                <h3 className="text-lg font-black text-gray-900">Agent Dashboard</h3>
                <div className="flex gap-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6 mb-10">
                 <div className="bg-orange-50 p-6 rounded-3xl border border-orange-100">
                    <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest mb-2">Active Listings</p>
                    <p className="text-3xl font-black text-gray-900 tracking-tighter">12</p>
                 </div>
                 <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
                    <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2">New Leads</p>
                    <p className="text-3xl font-black text-gray-900 tracking-tighter">48</p>
                 </div>
              </div>
              <div className="space-y-4">
                 {[1, 2, 3].map(i => (
                   <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100">
                     <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                        <div>
                          <p className="text-xs font-black text-gray-900">New Inquiry: Wuse Apt</p>
                          <p className="text-[10px] font-bold text-gray-400">2 mins ago</p>
                        </div>
                     </div>
                     <ChevronRight size={16} className="text-gray-300" />
                   </div>
                 ))}
              </div>
              {/* Floating Stat card */}
              <div className="absolute -bottom-4 right-10 bg-gray-900 text-white p-6 rounded-3xl shadow-2xl animate-bounce animation-delay-2000">
                 <div className="flex items-center gap-3">
                    <TrendingUp className="text-orange-500" />
                    <span className="font-black text-xs uppercase tracking-widest">Leads up 24%</span>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Why Agents Join */}
      <section className="bg-white py-32 mb-32 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">Why Abuja Agents List with Us<span className="text-orange-500">.</span></h2>
            <p className="text-gray-500 font-medium max-w-xl mx-auto text-lg leading-relaxed">
              We provide tools designed specifically for the Federal Capital Territory rental market.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'More Visibility Growth', desc: 'Reach thousands of qualified renters searching for Abuja homes daily.', color: 'text-orange-500', bg: 'bg-orange-50' },
              { title: 'Better Leads Leads', desc: 'Our verification process means you connect with serious, pre-qualified tenants.', color: 'text-blue-500', bg: 'bg-blue-50' },
              { title: 'Faster Deals Speed', desc: 'Reduce void periods by getting your properties filled up to 2x faster.', color: 'text-green-500', bg: 'bg-green-50' },
            ].map((f, i) => (
              <div key={i} className={`${f.bg} p-12 rounded-[48px] border border-black/5 group hover:scale-105 transition-all duration-500`}>
                <h3 className={`text-2xl font-black text-gray-900 mb-6 tracking-tight ${f.color}`}>{f.title}</h3>
                <p className="text-gray-600 font-medium leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Key Benefits Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            { icon: <ShieldCheck size={32} />, title: 'Verified Agent Badge', desc: 'Stand out from the crowd and build instant trust with a verified badge.' },
            { icon: <Zap size={32} />, title: 'Smart Listing Tools', desc: 'Advanced editor for high-quality photos, videos, and pricing details.' },
            { icon: <Inbox size={32} />, title: 'Inquiry Inbox', desc: 'Receive and manage all tenant messages in one centralized place.' },
            { icon: <Calendar size={32} />, title: 'Inspection Booking', desc: 'Automate your viewing schedules and avoid double-bookings.' },
            { icon: <BarChart size={32} />, title: 'Analytics Dashboard', desc: 'Track listing performance, view counts, and lead conversion rates.' },
            { icon: <LayoutGrid size={32} />, title: 'Multi-Property Management', desc: 'Seamlessly transition between many listings with robust filtering.' },
          ].map((benefit, i) => (
            <div key={i} className="bg-white p-12 rounded-[40px] shadow-sleek border border-gray-100 group hover:border-orange-500 transition-colors">
              <div className="text-orange-500 mb-8 p-4 bg-orange-50 w-fit rounded-2xl group-hover:scale-110 transition-transform">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-4 tracking-tight">{benefit.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed text-sm">
                {benefit.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. How It Works for Agents */}
      <section className="bg-gray-900 py-32 mb-32">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center mb-24">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6 tracking-tight">Simple Success Path<span className="text-orange-500">.</span></h2>
            <p className="text-gray-400 font-medium text-lg">Start getting leads in under 10 minutes.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Create Account', desc: 'Register as a licensed agent or landlord.' },
              { step: '02', title: 'Upload Listings', desc: 'Add photos and property details.' },
              { step: '03', title: 'Receive Leads', desc: 'Chat with pre-qualified renters.' },
              { step: '04', title: 'Close Deals', desc: 'Finalize agreements 2x faster.' },
            ].map((s, i) => (
              <div key={i} className="relative group">
                <span className="text-8xl font-black text-white/5 block mb-8 transition-colors group-hover:text-orange-500/20 tracking-tighter">{s.step}</span>
                <h3 className="text-xl font-black text-white mb-4 tracking-tight">{s.title}</h3>
                <p className="text-gray-400 font-medium text-sm leading-relaxed">{s.desc}</p>
                {i < 3 && <div className="hidden lg:block absolute top-12 -right-4 text-white/10"><ChevronRight size={32} /></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Pricing Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 tracking-tight">Simple Pricing Plans<span className="text-orange-500">.</span></h2>
          <p className="text-gray-500 font-medium">Choose a level that fits your scale of operations.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { name: 'Free Plan', price: '₦0', features: ['3 active listings', 'Basic visibility', 'Standard support'], button: 'Get Started' },
            { name: 'Pro Plan', price: '₦15,000', sub: '/month', features: ['Unlimited listings', 'Featured placement', 'Advanced analytics', 'Priority support', 'Verified badge'], featured: true, button: 'Go Pro Now' },
            { name: 'Agency Plan', price: '₦45,000', sub: '/month', features: ['Team accounts (5 slots)', 'Bulk upload tools', 'API access', 'Dedicated manager', 'Verified agency badge'], button: 'Join as Agency' },
          ].map((plan, i) => (
            <div key={i} className={`p-12 rounded-[56px] border ${plan.featured ? 'bg-white border-orange-500 shadow-orange-glow ring-2 ring-orange-500/10' : 'bg-gray-50 border-gray-100'} flex flex-col relative`}>
              {plan.featured && (
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-orange-500 text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
              )}
              <h3 className="text-xl font-black text-gray-900 mb-8">{plan.name}</h3>
              <div className="flex items-end gap-2 mb-10">
                <span className="text-5xl font-black text-orange-500">{plan.price}</span>
                {plan.sub && <span className="text-gray-400 font-bold mb-2">{plan.sub}</span>}
              </div>
              <ul className="space-y-6 mb-12 flex-1">
                {plan.features.map((f, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm font-bold text-gray-600">
                    <CheckCircle2 size={18} className="text-orange-500" /> {f}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => onNavigate('home')}
                className={`w-full py-5 rounded-[24px] font-black uppercase tracking-widest text-xs transition-all ${plan.featured ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-xl' : 'bg-gray-900 text-white hover:bg-orange-500 shadow-md'}`}
              >
                {plan.button}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Success Stories */}
      <section className="bg-orange-50 py-32 mb-32 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
           <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-20 text-center tracking-tight">Agent Success Stories<span className="text-orange-500">.</span></h2>
           <div className="grid md:grid-cols-3 gap-12">
             {[
               { quote: "Closed 3 rentals in one month. The leads here are much more serious than WhatsApp groups.", author: "Ibrahim S.", role: "Independent Agent" },
               { quote: "Better leads and higher quality tenants. The inspection booking feature alone saves me hours every week.", author: "Mary J.", role: "Property Manager" },
               { quote: "It gives our agency a professional image. The verified badge is a game-changer for building trust in Abuja.", author: "Bello K.", role: "Apex Homes CEO" },
             ].map((story, i) => (
               <div key={i} className="bg-white p-12 rounded-[48px] shadow-sleek border border-orange-100 flex flex-col group">
                 <div className="flex gap-1 text-orange-400 mb-8">
                   {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                 </div>
                 <p className="text-gray-600 font-medium text-lg leading-relaxed mb-10 italic">"{story.quote}"</p>
                 <div className="mt-auto flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center font-black text-sm text-orange-500 uppercase">{story.author[0]}</div>
                    <div>
                      <p className="font-black text-gray-900">{story.author}</p>
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{story.role}</p>
                    </div>
                 </div>
               </div>
             ))}
           </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section className="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 mb-32">
        <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-16 text-center tracking-tight">FAQs for Agents<span className="text-orange-500">.</span></h2>
        <div className="space-y-6">
          {[
            { q: 'How much does listing cost?', a: 'You can start for free with 3 listings. For more features and higher limits, check out our Pro and Agency plans starting at ₦15,000/month.' },
            { q: 'How do I get verified?', a: 'Once registered, you can apply for verification by submitting your ID and professional certifications. Our team reviews all applications within 48 hours.' },
            { q: 'Can landlords join too?', a: 'Absolutely. Many individual landlords use RentWithMe to manage their properties directly without going through a third-party agency.' },
            { q: 'How do leads contact me?', a: 'Interested tenants can message you directly through our secure in-app chat or request an inspection based on your calendar availability.' },
          ].map((faq, i) => (
            <div key={i} className="bg-white p-8 md:p-10 rounded-[32px] border border-gray-100 shadow-sm">
               <h3 className="text-lg font-black text-gray-900 mb-4">{faq.q}</h3>
               <p className="text-gray-500 font-medium leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Final CTA */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pb-12">
        <div className="orange-gradient p-16 md:p-24 rounded-[64px] text-center text-white relative overflow-hidden shadow-orange-glow">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1600')] bg-cover opacity-20 mix-blend-overlay"></div>
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter leading-[1.1]">Ready to Grow Your <br className="hidden md:block" />Rental Business?</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
               <button 
                onClick={() => onNavigate('home')}
                className="bg-white text-orange-600 px-12 py-6 rounded-full font-black uppercase tracking-widest shadow-2xl hover:bg-orange-50 transition-all flex items-center justify-center gap-3 w-full sm:w-auto group"
               >
                 Join as Agent Now <ArrowRight size={24} className="group-hover:translate-x-2 transition-transform" />
               </button>
               <button 
                onClick={() => onNavigate('home')}
                className="bg-gray-900 text-white px-12 py-6 rounded-full font-black uppercase tracking-widest shadow-2xl hover:bg-gray-800 transition-all w-full sm:w-auto"
               >
                 Upload First Property
               </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};


const PropertyDetailsPage = ({ property, onNavigate }: { 
  property: Property, 
  onNavigate: (view: View) => void 
}) => {
  const moveInCosts = computeMoveInCosts(property.price);

  return (
    <div className="pt-32 pb-20 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 mb-10 text-xs font-black text-gray-400 uppercase tracking-widest">
           <button onClick={() => onNavigate('home')} className="hover:text-orange-500">Home</button>
           <ChevronRight size={14} />
           <button onClick={() => onNavigate('listings')} className="hover:text-orange-500">Listings</button>
           <ChevronRight size={14} />
           <span className="text-gray-900">{property.title}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Image Gallery */}
            <div className="relative group">
               <div className="rounded-[48px] overflow-hidden shadow-2xl border-8 border-white aspect-[16/10]">
                  <img src={property.image} className="w-full h-full object-cover" alt={property.title} />
               </div>
               <div className="absolute bottom-8 right-8 flex gap-3">
                  <button className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl text-gray-900 hover:text-orange-500 transition-all">
                    <Maximize size={20} strokeWidth={3} />
                  </button>
                  <button className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl text-gray-900 hover:text-orange-500 transition-all">
                    <Share2 size={20} strokeWidth={3} />
                  </button>
               </div>
               {property.verified && (
                 <div className="absolute top-8 left-8">
                    <div className="bg-green-500 text-white flex items-center gap-2 px-6 py-3 rounded-full text-xs font-black tracking-widest border-4 border-white/20 shadow-2xl">
                      <ShieldCheck size={18} strokeWidth={3} /> VERIFIED PROPERTY
                    </div>
                 </div>
               )}
            </div>

            {/* Header Info */}
            <div className="bg-white p-12 rounded-[56px] shadow-sleek border border-gray-100">
               <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                 <div>
                   <div className="flex items-center gap-2 text-orange-500 font-black text-xs uppercase tracking-widest mb-4">
                      <MapPin size={14} strokeWidth={3} /> {property.location}
                   </div>
                   <h1 className="text-3xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">{property.title}</h1>
                 </div>
                 <div className="text-left md:text-right">
                   <p className="text-4xl font-black text-orange-500 mb-1">{property.price}</p>
                   <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Yearly Rental Fee</p>
                 </div>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-10 border-y border-gray-50">
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-orange-50 rounded-2xl text-orange-500"><HomeIcon size={24} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Bedrooms</p>
                      <p className="text-lg font-black text-gray-900">{property.beds} Rooms</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-blue-50 rounded-2xl text-blue-500"><Bath size={24} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Bathrooms</p>
                      <p className="text-lg font-black text-gray-900">{property.baths ?? 2} Baths</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-50 rounded-2xl text-green-500"><Maximize size={24} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Living Area</p>
                      <p className="text-lg font-black text-gray-900">{(property.sqft ?? 1250).toLocaleString()} sqft</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="p-3 bg-yellow-50 rounded-2xl text-yellow-500"><Zap size={24} /></div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Power Type</p>
                      <p className="text-lg font-black text-gray-900">24/7 Solar</p>
                    </div>
                 </div>
               </div>

               <div className="pt-10">
                 <h3 className="text-xl font-black text-gray-900 mb-6 tracking-tight">Property Description</h3>
                 <p className="text-gray-500 font-medium leading-relaxed mb-8">
                   Experience luxury living in one of Abuja's most sought-after residential districts. 
                   This stunning property features a contemporary open-plan design, high ceilings, 
                   and premium finishes throughout. Perfect for working professionals or young families 
                   looking for a secure and comfortable home.
                 </p>
                 <div className="flex flex-wrap gap-3">
                    {(property.amenities ?? ['Borehole Water', 'Gated Security', 'POP Ceiling', 'Tiled Floors', 'Wardrobes', 'Kitchen Cabinets']).map(tag => (
                     <span key={tag} className="px-4 py-2 bg-gray-50 text-gray-600 rounded-xl text-xs font-bold border border-gray-100 flex items-center gap-2">
                       <CheckCircle2 size={12} className="text-orange-500" /> {tag}
                     </span>
                   ))}
                 </div>
               </div>
            </div>

            {/* Move-in Cost Breakdown */}
            <div className="bg-gray-900 p-12 rounded-[56px] text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[100px]"></div>
               <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                 <Wallet className="text-orange-500" /> Full Move-in Cost Breakdown
               </h3>
               <div className="space-y-6">
                 {moveInCosts.items.map((fee, i) => (
                   <div key={i} className="flex justify-between items-center pb-4 border-b border-white/5">
                      <span className="text-gray-400 font-bold">{fee.label}</span>
                      <span className="text-lg font-black">{formatNaira(fee.amount)}</span>
                   </div>
                 ))}
                 <div className="flex justify-between items-center pt-4">
                    <span className="text-orange-500 font-black text-xl uppercase tracking-widest">Total Initial Payment</span>
                    <span className="text-3xl font-black text-white">{formatNaira(moveInCosts.total)}</span>
                 </div>
               </div>
            </div>
          </div>

          {/* Sidebar / Contact */}
          <div className="space-y-8">
            {/* Agent Card */}
            <div className="bg-white p-8 rounded-[48px] shadow-sleek border border-gray-100 text-center">
               <div className="relative w-24 h-24 mx-auto mb-6">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" className="w-full h-full object-cover rounded-full border-4 border-orange-50" alt="Agent" />
                  <div className="absolute bottom-0 right-0 p-1.5 bg-green-500 rounded-full border-4 border-white">
                    <ShieldCheck size={12} className="text-white" />
                  </div>
               </div>
               <h4 className="text-xl font-black text-gray-900 mb-1">Ibrahim Shehu</h4>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Verified Agent (4.9 ★)</p>
               
               <div className="space-y-4">
                  <button className="w-full py-5 bg-orange-500 text-white rounded-[24px] font-black uppercase tracking-widest text-xs shadow-orange-glow hover:bg-orange-600 transition-all flex items-center justify-center gap-3">
                    <Phone size={18} strokeWidth={3} /> Call Agent
                  </button>
                  <button className="w-full py-5 bg-gray-900 text-white rounded-[24px] font-black uppercase tracking-widest text-xs shadow-xl hover:bg-gray-800 transition-all flex items-center justify-center gap-3">
                    <Inbox size={18} strokeWidth={3} /> Send Inquiry
                  </button>
               </div>
               <p className="mt-6 text-[10px] font-bold text-gray-400">Response time: &lt; 30 mins</p>
            </div>

            {/* Inspection Booking */}
            <div className="bg-orange-50 p-8 rounded-[48px] border border-orange-100">
               <h4 className="text-xl font-black text-gray-900 mb-6 tracking-tight">Book Inspection</h4>
               <div className="space-y-4 mb-8">
                  <div className="bg-white p-4 rounded-2xl border border-orange-100 flex items-center justify-between cursor-pointer">
                     <span className="text-sm font-bold text-gray-500">Select Date</span>
                     <Calendar size={18} className="text-orange-500" />
                  </div>
                  <div className="bg-white p-4 rounded-2xl border border-orange-100 flex items-center justify-between cursor-pointer">
                     <span className="text-sm font-bold text-gray-500">Preferred Time</span>
                     <Clock size={18} className="text-orange-500" />
                  </div>
               </div>
               <button className="w-full py-5 bg-white text-orange-500 border-2 border-orange-200 rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-orange-500 hover:text-white hover:border-orange-500 transition-all">
                 Request Viewing
               </button>
            </div>

            {/* Safety Tips */}
            <div className="bg-white p-8 rounded-[48px] shadow-sleek border border-gray-100">
               <h4 className="text-lg font-black text-gray-900 mb-6 flex items-center gap-2">
                 <ShieldCheck className="text-green-500" /> Safety Tips
               </h4>
               <ul className="space-y-4 text-xs font-bold text-gray-500 list-disc pl-4 leading-relaxed">
                  <li>Never pay anyone before physical inspection of the house.</li>
                  <li>Confirm the agent's ID matches the profile.</li>
                  <li>Perform payments through bank transfer for tracking.</li>
                  <li>Request a formal tenancy agreement.</li>
               </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


/**
 * Agent Dashboard Components
 */

const DashboardSidebar = ({ 
  activeTab, 
  onTabChange, 
  onLogout,
  isCollapsed,
  onToggle,
  isMobileOpen = false,
  onMobileClose
}: { 
  activeTab: string, 
  onTabChange: (tab: any) => void,
  onLogout: () => void,
  isCollapsed: boolean,
  onToggle: () => void,
  isMobileOpen?: boolean,
  onMobileClose?: () => void
}) => {
  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard, group: 'Workspace' },
    { id: 'listings', label: 'My Listings', icon: Building2, group: 'Workspace' },
    { id: 'add', label: 'Add Property', icon: PlusCircle, group: 'Workspace', accent: true },
    { id: 'leads', label: 'Leads / Inquiries', icon: Users, group: 'Customers', badge: '48' },
    { id: 'inspections', label: 'Inspections', icon: Calendar, group: 'Customers' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, group: 'Customers', badge: '2' },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp, group: 'Growth' },
    { id: 'reviews', label: 'Reviews', icon: Star, group: 'Growth' },
    { id: 'settings', label: 'Settings', icon: Settings, group: 'Account' },
  ];
  const groupedMenuItems = menuItems.reduce<Record<string, typeof menuItems>>((groups, item) => {
    groups[item.group] = [...(groups[item.group] ?? []), item];
    return groups;
  }, {});

  return (
    <>
    {isMobileOpen && (
      <button
        aria-label="Close dashboard navigation"
        onClick={onMobileClose}
        className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
      />
    )}
    <aside 
      className={`fixed lg:sticky top-0 left-0 z-50 h-screen transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] 
        w-72 ${isCollapsed ? 'lg:w-24' : 'lg:w-80'} 
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        bg-slate-950 text-white flex flex-col shadow-[24px_0_80px_-30px_rgba(15,23,42,0.6)]`}
    >
      <div className="p-5 flex flex-col h-full">
        {/* Brand Header */}
        <div className={`flex items-center gap-3 mb-8 px-1 h-14 transition-all ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="w-12 h-12 bg-orange-500 rounded-[20px] flex items-center justify-center text-white shadow-[0_18px_45px_-18px_rgba(249,115,22,0.9)] flex-shrink-0 group hover:rotate-6 transition-transform">
            <Building2 size={24} strokeWidth={2.5} />
          </div>
          {!isCollapsed && (
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl font-black text-white tracking-tighter"
            >
              RentWithMe<span className="text-orange-500">.</span>
            </motion.span>
          )}
        </div>

        {/* Categories / Navigation */}
        <nav className="flex-1 overflow-y-auto no-scrollbar py-2 pr-1 space-y-7">
          {Object.entries(groupedMenuItems).map(([group, items]) => (
            <div key={group} className="space-y-2">
              {!isCollapsed && (
                <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.24em] px-4 mb-3">
                  {group}
                </p>
              )}
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => { onTabChange(item.id); onMobileClose?.(); }}
                    className={`w-full flex items-center h-12 rounded-2xl transition-all duration-300 relative group
                      ${isCollapsed ? 'justify-center px-0' : 'px-4 gap-3'}
                      ${isActive 
                        ? 'text-white' 
                        : item.accent
                          ? 'text-orange-300 hover:text-white hover:bg-orange-500/15'
                          : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
                      }`}
                  >
                    {isActive && (
                      <motion.div 
                        layoutId="active-nav-bg"
                        className="absolute inset-0 bg-orange-500 rounded-2xl -z-10 shadow-[0_16px_35px_-18px_rgba(249,115,22,1)]"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <div className={`flex items-center justify-center transition-all ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
                      <Icon size={19} strokeWidth={isActive ? 3 : 2.4} />
                    </div>
                    
                    {!isCollapsed && (
                      <>
                        <span className={`text-[13px] font-black tracking-tight flex-1 text-left ${isActive ? 'opacity-100' : 'opacity-85'}`}>
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className={`px-2 py-1 rounded-lg text-[9px] font-black ${isActive ? 'bg-white/20 text-white' : 'bg-white/10 text-slate-300'}`}>
                            {item.badge}
                          </span>
                        )}
                      </>
                    )}

                    {isCollapsed && (
                      <div className="absolute left-full ml-4 px-3 py-2 bg-white text-slate-950 text-[10px] font-black uppercase tracking-widest rounded-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-all translate-x-[-10px] group-hover:translate-x-0 z-50 whitespace-nowrap shadow-xl">
                        {item.label}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* User Profile & Collapse Toggle */}
        <div className="mt-8 space-y-4">
          <button
            onClick={() => { onTabChange('support'); onMobileClose?.(); }}
            className={`w-full h-12 flex items-center rounded-2xl transition-all group ${
              isCollapsed
                ? 'justify-center px-0 text-slate-400 hover:text-white hover:bg-white/10'
                : 'px-4 gap-3 bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white hover:bg-white/10'
            }`}
          >
            <Info size={18} strokeWidth={2.5} />
            {!isCollapsed && (
              <span className="text-[12px] font-black tracking-tight">Help / Support</span>
            )}
          </button>

          {/* Collapse Toggle Button */}
          <button 
            onClick={onToggle}
            className="w-full h-12 flex items-center justify-center bg-white/[0.06] border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 rounded-2xl transition-all group"
          >
            <motion.div
              animate={{ rotate: isCollapsed ? 180 : 0 }}
            >
              <ArrowLeft size={18} strokeWidth={3} />
            </motion.div>
          </button>

          <div className={`p-2 bg-white/[0.06] rounded-[24px] border border-white/10 transition-all ${isCollapsed ? 'items-center' : ''}`}>
             <div className={`flex items-center gap-3 transition-all ${isCollapsed ? 'justify-center p-1' : 'p-3 mb-1'}`}>
                <div className="relative shrink-0">
                   <div className="w-10 h-10 rounded-xl overflow-hidden border-2 border-white/20 shadow-sm">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="" />
                   </div>
                   <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-[3px] border-slate-950"></div>
                </div>
                {!isCollapsed && (
                  <div className="min-w-0">
                     <p className="text-xs font-black text-white truncate leading-none mb-1">Samuel Musa</p>
                     <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest truncate">Verified Agent</p>
                  </div>
                )}
             </div>
             
             {!isCollapsed && (
               <button 
                 onClick={() => { onLogout(); onMobileClose?.(); }}
                 className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-rose-500/15 hover:text-rose-300 transition-all border border-transparent hover:border-rose-400/20"
               >
                 <LogOut size={14} strokeWidth={3} /> Sign Out
               </button>
             )}
          </div>
        </div>
      </div>
    </aside>
    </>
  );
};

const DashboardTopNav = ({ title, onToggleSidebar, onAddProperty, isSidebarCollapsed }: { 
  title: string, 
  onToggleSidebar?: () => void,
  onAddProperty?: () => void,
  isSidebarCollapsed?: boolean
}) => {
  return (
    <header className={`fixed top-0 right-0 z-40 px-4 md:px-8 lg:px-10 pt-4 pb-3 bg-[#FDFDFC]/90 backdrop-blur-2xl transition-all duration-500 ${
      isSidebarCollapsed ? 'left-0 lg:left-24' : 'left-0 lg:left-80'
    }`}>
      <div className="min-h-16 lg:min-h-[76px] bg-white/95 border border-slate-100 shadow-[0_20px_60px_-35px_rgba(15,23,42,0.35)] rounded-[28px] flex items-center justify-between gap-4 px-4 md:px-6 lg:px-7">
      <div className="flex items-center gap-6">
        <div className="lg:hidden">
          <button 
            onClick={onToggleSidebar}
            className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center text-white shadow-sm border border-slate-900"
          >
            <Menu size={24} />
          </button>
        </div>
        
        <div className="hidden lg:block">
           <div className="flex items-center gap-3 mb-1">
             <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.25em]">Agent Console</span>
             <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
             <span className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.18em] flex items-center gap-1.5">
               <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
               Live
             </span>
           </div>
           <h2 className="text-2xl font-black text-slate-900 tracking-tighter leading-none">{title === 'Overview' ? 'Dashboard' : title}</h2>
        </div>

        <div className="lg:hidden min-w-0">
          <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em] leading-none mb-1">Agent Console</p>
          <h2 className="text-lg font-black text-slate-900 tracking-tight truncate">{title === 'Overview' ? 'Dashboard' : title}</h2>
        </div>
      </div>
      
      <div className="flex items-center gap-3 md:gap-6">
        {/* Modern Search */}
        <div className="hidden md:flex relative group">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors">
            <Search size={16} strokeWidth={3} />
          </div>
          <input 
            type="text" 
            placeholder="Search leads, listings..." 
            className="pl-12 pr-12 py-3 bg-slate-50/80 border border-slate-100 rounded-2xl text-[13px] font-bold focus:bg-white focus:border-orange-500/30 focus:shadow-[0_8px_30px_rgba(249,115,22,0.08)] outline-none w-48 lg:w-80 xl:w-96 transition-all"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 hidden lg:flex gap-1 items-center">
             <span className="text-[10px] font-black text-slate-300 tracking-tighter bg-white px-1.5 py-0.5 rounded-md border border-slate-100">Ctrl K</span>
          </div>
        </div>

        <button
          onClick={onAddProperty}
          className="hidden sm:flex items-center gap-2 px-4 lg:px-5 py-3 bg-orange-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-[0_14px_30px_-18px_rgba(249,115,22,0.9)] hover:bg-orange-600 transition-all shrink-0"
        >
          <Plus size={16} strokeWidth={3} /> Add Property
        </button>

        <div className="flex items-center gap-2">
          <button className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-orange-600 hover:bg-orange-50 rounded-2xl transition-all relative group overflow-hidden border border-transparent hover:border-orange-100">
            <Bell size={20} strokeWidth={2.5} className="group-hover:shake" />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-orange-600 rounded-full border-[3px] border-white shadow-[0_0_10px_rgba(249,115,22,0.4)]"></span>
          </button>
          
          <div className="hidden sm:block h-6 w-px bg-slate-100 mx-2"></div>
          
          <button className="flex items-center gap-3 p-1 md:pl-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 group shrink-0">
            <div className="text-right hidden lg:block">
              <p className="text-[11px] font-black text-slate-900 leading-none mb-1">Samuel Musa</p>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none">Pro Agent</p>
            </div>
            <div className="w-11 h-11 rounded-2xl overflow-hidden border-2 border-white shadow-xl group-hover:border-orange-500/20 transition-all">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" 
                className="w-full h-full object-cover" 
                alt="Avatar" 
              />
            </div>
          </button>
        </div>
      </div>
      </div>
    </header>
  );
};

const StatsCard = ({ label, value, icon: Icon, color, trend, sparklineData }: { 
  label: string, 
  value: string | number, 
  icon: any, 
  color: 'orange' | 'green' | 'blue' | 'purple',
  trend?: string,
  sparklineData?: any[]
}) => {
  const colorMap = {
    orange: 'text-orange-600',
    green: 'text-emerald-600',
    blue: 'text-blue-600',
    purple: 'text-purple-600',
  };

  const lineStroke = {
    orange: '#EA580C',
    green: '#10B981',
    blue: '#3B82F6',
    purple: '#A855F7',
  };

  return (
    <div className="bg-white p-8 rounded-[40px] shadow-[0_20px_50px_-20px_rgba(0,0,0,0.04)] border border-slate-100 group hover:border-orange-500/20 transition-all duration-500 overflow-hidden relative">
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className={`w-12 h-12 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center ${colorMap[color]} group-hover:scale-110 group-hover:rotate-3 transition-all duration-500`}>
            <Icon size={24} strokeWidth={2.5} />
          </div>
          {sparklineData && (
             <div className="w-20 h-10 opacity-30 group-hover:opacity-100 transition-opacity">
               <ResponsiveContainer width="100%" height="100%">
                 <LineChart data={sparklineData}>
                   <Line type="monotone" dataKey="value" stroke={lineStroke[color]} strokeWidth={3} dot={false} />
                 </LineChart>
               </ResponsiveContainer>
             </div>
          )}
        </div>
        
        <p className="font-serif italic text-xs text-slate-400 mb-2 tracking-tight">{label}</p>
        <div className="flex items-end gap-3">
          <h3 className="text-4xl font-black text-slate-900 tracking-tighter">{value}</h3>
          {trend && (
            <span className={`text-[10px] font-black px-2 py-1 rounded-lg mb-2 flex items-center gap-1 ${
              trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
            }`}>
              {trend}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

const CHAT_CONTACTS = [
  { 
    id: 1, 
    name: 'Sarah Ahmed', 
    last: 'Is the house still available?', 
    time: '2m ago', 
    active: true, 
    unread: 2,
    status: 'online',
    property: 'Modern Duplex in Maitama',
    price: '₦4,500,000/yr',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    propertyImg: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=200'
  },
  { 
    id: 2, 
    name: 'Emeka Obi', 
    last: 'I would like to book an inspection for...', 
    time: '1h ago', 
    active: false, 
    unread: 0,
    status: 'offline',
    property: 'Luxury Apartment, Victoria Island',
    price: '₦7,000,000/yr',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    propertyImg: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=200'
  },
  { 
    id: 3, 
    name: 'Chidi Okafor', 
    last: 'Can we negotiate the agency fee?', 
    time: 'Yesterday', 
    active: false, 
    unread: 0,
    status: 'online',
    property: 'Commercial Space, Ikeja',
    price: '₦2,500,000/yr',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    propertyImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=200'
  },
];

const MOCK_MESSAGES = [
  { id: 1, sender: 'Sarah Ahmed', text: 'Hello Samuel! I just saw the Duplex in Maitama you listed. Is it still available for physical inspection tomorrow by 2pm?', time: '10:45 AM', isMe: false },
  { id: 2, sender: 'Me', text: 'Good morning Sarah! Yes, it is still available. 2pm works perfectly for me. Our team will be on site to show you around.', time: '10:48 AM', isMe: true },
  { id: 3, sender: 'Sarah Ahmed', text: 'That sounds great. Will there be any other agents there or just you?', time: '10:50 AM', isMe: false },
  { id: 4, sender: 'Me', text: 'I will be there personally along with my assistant. We can discuss the payment plans during the tour.', time: '10:52 AM', isMe: true },
];

/**
 * Chat Panel Component
 */
const MessagesPanel = () => {
  const [selectedChat, setSelectedChat] = useState(CHAT_CONTACTS[0]);
  const [showInfo, setShowInfo] = useState(true);

  return (
    <div className="bg-white rounded-[40px] shadow-2xl shadow-slate-200/50 border border-slate-100 flex h-[calc(100vh-180px)] overflow-hidden">
      {/* 1. Sidebar: Contacts List */}
      <div className="w-80 border-r border-slate-50 flex flex-col bg-slate-50/30">
        <div className="p-8 pb-4">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Messages</h3>
            <button className="w-8 h-8 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center hover:bg-orange-600 hover:text-white transition-all">
              <Plus size={16} strokeWidth={3} />
            </button>
          </div>
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={14} />
            <input 
              type="text" 
              placeholder="Search..." 
              className="w-full pl-10 pr-4 py-3 bg-white border border-slate-100 rounded-2xl text-[13px] font-bold outline-none focus:border-orange-200 focus:shadow-sm transition-all shadow-sm" 
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar py-4 px-3 space-y-1">
          {CHAT_CONTACTS.map((chat) => (
            <button 
              key={chat.id} 
              onClick={() => setSelectedChat(chat)}
              className={`w-full flex items-center gap-4 p-4 rounded-3xl transition-all relative group ${
                selectedChat.id === chat.id 
                  ? 'bg-white shadow-md border border-slate-100' 
                  : 'hover:bg-white/60'
              }`}
            >
              <div className="relative shrink-0">
                <div className="w-12 h-12 rounded-[18px] overflow-hidden border-2 border-white shadow-sm">
                  <img src={chat.image} className="w-full h-full object-cover" alt="" />
                </div>
                <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-[3px] border-white ${chat.status === 'online' ? 'bg-emerald-500' : 'bg-slate-300'}`}></div>
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="flex justify-between items-center mb-0.5">
                  <h4 className="text-[13px] font-black text-slate-900 truncate">{chat.name}</h4>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">{chat.time}</span>
                </div>
                <p className={`text-[11px] truncate leading-tight ${chat.unread ? 'font-black text-slate-800' : 'font-medium text-slate-500'}`}>
                  {chat.last}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 2. Main Area: Chat Window */}
      <div className="flex-1 flex flex-col bg-white">
        <div className="h-24 px-8 border-b border-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl overflow-hidden shadow-sm border border-slate-100">
               <img src={selectedChat.image} className="w-full h-full object-cover" alt="" />
            </div>
            <div>
               <h4 className="text-base font-black text-slate-900 leading-none mb-1">{selectedChat.name}</h4>
               <div className="flex items-center gap-1.5 leading-none">
                 <div className={`w-1.5 h-1.5 rounded-full ${selectedChat.status === 'online' ? 'bg-emerald-500 animate-pulse' : 'bg-slate-300'}`}></div>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                   {selectedChat.status === 'online' ? 'Active now' : 'Away'}
                 </p>
               </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="hidden sm:flex px-4 h-11 items-center justify-center text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 hover:bg-emerald-600 hover:text-white rounded-2xl transition-all">
              Mark Read
            </button>
            <button className="w-11 h-11 flex items-center justify-center text-slate-400 hover:text-orange-500 hover:bg-orange-50 rounded-2xl transition-all"><Phone size={18} strokeWidth={2.5} /></button>
            <button 
              onClick={() => setShowInfo(!showInfo)}
              className={`w-11 h-11 flex items-center justify-center rounded-2xl transition-all ${showInfo ? 'bg-slate-900 text-white shadow-xl' : 'text-slate-400 hover:bg-slate-50'}`}
            >
              <Info size={18} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        <div className="flex-1 p-8 overflow-y-auto no-scrollbar space-y-8 bg-slate-50/10">
          {MOCK_MESSAGES.map((msg, idx) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`flex ${msg.isMe ? 'flex-row-reverse' : 'flex-row'} gap-4`}
            >
              <div className={`max-w-[70%] space-y-2 ${msg.isMe ? 'items-end' : 'items-start'}`}>
                <div className={`p-5 rounded-[28px] shadow-sm ${
                  msg.isMe 
                    ? 'bg-slate-950 text-white rounded-br-none border border-slate-800' 
                    : 'bg-white text-slate-700 rounded-bl-none border border-slate-100'
                }`}>
                   <p className="text-[14px] font-medium leading-relaxed">{msg.text}</p>
                </div>
                <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest px-2">{msg.time}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="p-8 bg-white border-t border-slate-50">
           <div className="flex items-center gap-4 p-2 bg-slate-50 rounded-[32px] border border-slate-100 focus-within:bg-white focus-within:border-orange-500 transition-all">
              <button className="hidden sm:flex px-4 py-3 bg-white border border-slate-100 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-orange-500 hover:border-orange-200 transition-all">
                Property Link
              </button>
              <input 
                placeholder="Type your message..." 
                className="flex-1 py-3 px-6 bg-transparent border-none text-[13px] font-medium text-slate-700 outline-none"
              />
              <button className="w-12 h-12 bg-orange-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-orange-600/20 hover:bg-orange-700 transition-all">
                <Send size={18} strokeWidth={2.5} />
              </button>
           </div>
        </div>
      </div>

      {/* 3. Panel: Lead Intelligence */}
      <AnimatePresence>
        {showInfo && (
          <motion.div 
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 340, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            className="border-l border-slate-50 bg-slate-50/40 flex flex-col"
          >
            <div className="p-8 flex-1 overflow-y-auto no-scrollbar">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-24 h-24 rounded-[40px] overflow-hidden shadow-2xl border-4 border-white mb-4">
                  <img src={selectedChat.image} className="w-full h-full object-cover" alt="" />
                </div>
                <h4 className="text-xl font-black text-slate-900 tracking-tight leading-none mb-2">{selectedChat.name}</h4>
                <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[9px] font-black uppercase tracking-widest">Verified Prospect</div>
              </div>

              <div className="space-y-6">
                <div>
                  <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Interested In</h5>
                  <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                    <img src={selectedChat.propertyImg} className="w-full h-24 rounded-2xl object-cover mb-3" alt="" />
                    <p className="text-xs font-black text-slate-900 leading-tight mb-1">{selectedChat.property}</p>
                    <p className="text-[10px] font-black text-orange-500">{selectedChat.price}</p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 space-y-4">
                   <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Lead Details</h5>
                   <div className="p-4 bg-white border border-slate-100 rounded-2xl space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400">Budget</span>
                        <span className="text-xs font-black text-slate-900">₦5.0M</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400">Timeline</span>
                        <span className="text-xs font-black text-emerald-600">Immediate</span>
                      </div>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const PropertyCard = ({ property, onAdd }: { property: any, onAdd: () => void, key?: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-white rounded-[40px] border border-slate-100 shadow-[0_15px_50px_-20px_rgba(0,0,0,0.05)] overflow-hidden group hover:border-orange-500/20 transition-all duration-500 flex flex-col"
  >
    <div className="relative h-72 overflow-hidden">
      <img src={property.img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt="" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute top-6 left-6 flex gap-2">
         <span className="px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl text-[9px] font-black text-slate-900 uppercase tracking-[0.2em] shadow-xl">
           {property.category}
         </span>
      </div>
      <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
        <button className="w-full py-3 bg-white text-slate-950 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-orange-500 hover:text-white transition-all">
          Quick View Details
        </button>
      </div>
    </div>
    <div className="p-10 flex-1 flex flex-col">
      <div className="flex justify-between items-start mb-6">
         <h4 className="text-xl font-black text-slate-900 tracking-tight leading-none truncate max-w-[75%]">{property.title}</h4>
         <div className="flex items-center gap-1 px-2 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[8px] font-black uppercase tracking-widest border border-emerald-100/50">
           <Zap size={10} fill="currentColor" /> Premium
         </div>
      </div>

      <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-50">
         <div className="w-10 h-10 bg-slate-50 rounded-[15px] flex items-center justify-center text-slate-400 border border-slate-100 group-hover:text-orange-500 transition-colors">
            <MapPin size={18} strokeWidth={2.5} />
         </div>
         <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] truncate">{property.location}</p>
      </div>

      <div className="flex justify-between items-center mb-10">
         <div>
            <p className="font-serif italic text-xs text-slate-400 mb-1 tracking-tight">Financial Yield</p>
            <p className="text-2xl font-black text-slate-900 tracking-tighter">{property.price}</p>
         </div>
         <div className="text-right">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Engagement</p>
            <p className="text-xl font-black text-orange-500 shadow-orange-glow-sm">{property.leads} Leads</p>
         </div>
      </div>

      <div className="grid grid-cols-3 gap-3 mt-auto">
         <button className="flex items-center justify-center py-4 bg-slate-50 text-slate-500 rounded-2xl hover:bg-slate-950 hover:text-white transition-all shadow-sm">
            <Pencil size={18} strokeWidth={2.5} />
         </button>
         <button className="flex items-center justify-center py-4 bg-slate-50 text-slate-500 rounded-2xl hover:bg-orange-500 hover:text-white transition-all shadow-sm">
            <BarChart size={18} strokeWidth={2.5} />
         </button>
         <button className="flex items-center justify-center py-4 bg-slate-50 text-slate-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all shadow-sm">
            <Trash2 size={18} strokeWidth={2.5} />
         </button>
      </div>
    </div>
  </motion.div>
);

const ListingsPanel = ({ properties, onAdd }: { properties: any[], onAdd: () => void }) => (
  <div className="space-y-12">
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
       <div>
         <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em] mb-2 leading-none">My Listings</p>
         <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-none">Inventory<span className="text-slate-300">.</span></h2>
         <p className="text-slate-500 font-medium mt-4 max-w-xl">Manage active homes, promote strong performers, and fix listings waiting for verification.</p>
       </div>
       <div className="flex gap-4">
          <div className="relative hidden xl:block">
             <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300" size={16} strokeWidth={3} />
             <input type="text" placeholder="Search listings..." className="pl-14 pr-6 py-4 bg-white border border-slate-100 rounded-[24px] text-xs font-black outline-none focus:border-orange-500 transition-all w-72 shadow-sm" />
          </div>
          <button onClick={onAdd} className="px-8 py-4 bg-slate-950 text-white rounded-[24px] text-xs font-black uppercase tracking-widest shadow-2xl hover:bg-orange-600 transition-all flex items-center gap-3">
            <Plus size={20} strokeWidth={3} /> Create Listing
          </button>
       </div>
    </div>

    <div className="hidden xl:block bg-white rounded-[40px] border border-slate-100 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.18)] overflow-hidden">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-slate-50/80 border-b border-slate-100">
            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Property</th>
            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Price</th>
            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Views</th>
            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Leads</th>
            <th className="px-8 py-5 text-right text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {properties.map((property) => (
            <tr key={property.id} className="group hover:bg-orange-50/30 transition-all">
              <td className="px-8 py-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 shadow-sm">
                    <img src={property.img} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-black text-slate-950 truncate">{property.title}</p>
                    <p className="text-[11px] font-bold text-slate-400 flex items-center gap-1.5 mt-1"><MapPin size={12} /> {property.location}</p>
                  </div>
                </div>
              </td>
              <td className="px-8 py-6 font-black text-slate-950">{property.price}</td>
              <td className="px-8 py-6">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                  property.status === 'Active' ? 'bg-emerald-50 text-emerald-600' :
                  property.status === 'Pending' ? 'bg-orange-50 text-orange-600' :
                  'bg-red-50 text-red-600'
                }`}>
                  {property.status === 'Active' && <CheckCircle2 size={12} strokeWidth={3} />}
                  {property.status}
                </span>
              </td>
              <td className="px-8 py-6 text-sm font-black text-slate-700">{property.views.toLocaleString()}</td>
              <td className="px-8 py-6 text-sm font-black text-orange-500">{property.leads}</td>
              <td className="px-8 py-6">
                <div className="flex justify-end gap-2">
                  <button className="px-4 py-2 rounded-xl bg-slate-50 text-slate-500 hover:bg-slate-950 hover:text-white text-[10px] font-black uppercase tracking-widest transition-all">Edit</button>
                  <button className="px-4 py-2 rounded-xl bg-orange-50 text-orange-600 hover:bg-orange-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-all">Promote</button>
                  <button className="px-4 py-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white text-[10px] font-black uppercase tracking-widest transition-all">Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="grid md:grid-cols-2 xl:hidden gap-8">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} onAdd={onAdd} />
      ))}
    </div>
  </div>
);

const DashboardSectionHeader = ({ kicker, title, description, action }: {
  kicker: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) => (
  <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6">
    <div>
      <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em] mb-2 leading-none">{kicker}</p>
      <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tighter leading-none">{title}<span className="text-slate-300">.</span></h2>
      <p className="text-slate-500 font-medium mt-4 max-w-xl">{description}</p>
    </div>
    {action}
  </div>
);

const DashboardMetric = ({ label, value, detail, icon: Icon, tone = 'orange' }: {
  label: string;
  value: string;
  detail: string;
  icon: any;
  tone?: 'orange' | 'green' | 'blue' | 'slate';
}) => {
  const toneMap = {
    orange: 'bg-orange-50 text-orange-600 border-orange-100',
    green: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    slate: 'bg-slate-50 text-slate-600 border-slate-100',
  };

  return (
    <div className="bg-white p-7 rounded-[32px] border border-slate-100 shadow-[0_20px_55px_-30px_rgba(15,23,42,0.25)]">
      <div className="flex items-center justify-between mb-8">
        <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${toneMap[tone]}`}>
          <Icon size={22} strokeWidth={2.5} />
        </div>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{detail}</span>
      </div>
      <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">{label}</p>
      <p className="text-3xl font-black text-slate-950 tracking-tighter">{value}</p>
    </div>
  );
};

const LeadsPanel = () => {
  const leads = [
    { name: 'Sarah Ahmed', property: 'Modern 5 Bedroom Duplex', budget: '₦16M', status: 'New', score: 96, preview: 'Is the house still available for inspection tomorrow?', date: 'May 11, 12:18 PM' },
    { name: 'Emeka Obi', property: 'Luxury 3 Bedroom Flat', budget: '₦4M', status: 'Contacted', score: 78, preview: 'I want to see the flat after work today.', date: 'May 11, 10:04 AM' },
    { name: 'Aisha Bello', property: 'Compact Studio Apartment', budget: '₦2.2M', status: 'New', score: 64, preview: 'Please send me the full fee breakdown.', date: 'May 10, 6:42 PM' },
    { name: 'Daniel Yusuf', property: 'Commercial Office Wing', budget: '₦22M', status: 'Closed', score: 100, preview: 'Payment confirmed. We can proceed with paperwork.', date: 'May 10, 9:30 AM' },
  ];

  const stages = [
    { label: 'New', count: 18, color: 'bg-blue-500' },
    { label: 'Contacted', count: 11, color: 'bg-orange-500' },
    { label: 'Inspection', count: 7, color: 'bg-emerald-500' },
    { label: 'Closed', count: 3, color: 'bg-slate-950' },
  ];

  return (
    <div className="space-y-10">
      <DashboardSectionHeader
        kicker="Lead Center"
        title="Inquiries"
        description="Track serious renters from first message to inspection booking and signed agreement."
        action={
          <button className="px-8 py-4 bg-slate-950 text-white rounded-[24px] text-xs font-black uppercase tracking-widest shadow-2xl hover:bg-orange-600 transition-all flex items-center gap-3">
            <Megaphone size={18} strokeWidth={3} /> Boost Listings
          </button>
        }
      />

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        <DashboardMetric label="Open Leads" value="48" detail="+12%" icon={Users} tone="orange" />
        <DashboardMetric label="Hot Prospects" value="14" detail="High intent" icon={Zap} tone="green" />
        <DashboardMetric label="Avg. Score" value="82%" detail="+6 pts" icon={TrendingUp} tone="blue" />
        <DashboardMetric label="Close Rate" value="28%" detail="This month" icon={CheckCircle2} tone="slate" />
      </div>

      <div className="grid xl:grid-cols-12 gap-8">
        <div className="xl:col-span-4 bg-slate-950 rounded-[40px] p-8 text-white shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-72 h-72 bg-orange-500/10 rounded-full blur-[90px] translate-x-1/3 -translate-y-1/3"></div>
          <h3 className="text-xl font-black mb-8 relative z-10">Pipeline Health</h3>
          <div className="space-y-5 relative z-10">
            {stages.map((stage) => (
              <div key={stage.label}>
                <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-3">
                  <span className="text-slate-300">{stage.label}</span>
                  <span>{stage.count}</span>
                </div>
                <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${stage.color} rounded-full`} style={{ width: `${Math.min(stage.count * 5, 100)}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-8 bg-white rounded-[40px] border border-slate-100 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.18)] overflow-hidden">
          <div className="p-8 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-black text-slate-950">Priority Leads</h3>
              <p className="text-xs font-bold text-slate-400 mt-1">Sorted by score and recency</p>
            </div>
            <button className="px-5 py-3 bg-slate-50 text-slate-500 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-orange-500 transition-all">Export</button>
          </div>
          <div className="divide-y divide-slate-50">
            {leads.map((lead) => (
              <div key={lead.name} className="p-6 flex flex-col lg:flex-row lg:items-center gap-6 hover:bg-slate-50/60 transition-all">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-900 font-black shrink-0">
                    {lead.name[0]}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <h4 className="font-black text-slate-950">{lead.name}</h4>
                      <span className={`px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest ${
                        lead.status === 'New' ? 'bg-blue-50 text-blue-600' :
                        lead.status === 'Contacted' ? 'bg-orange-50 text-orange-600' :
                        lead.status === 'Closed' ? 'bg-emerald-50 text-emerald-600' :
                        'bg-slate-50 text-slate-600'
                      }`}>{lead.status}</span>
                    </div>
                    <p className="text-sm font-bold text-slate-600 truncate">{lead.property}</p>
                    <p className="text-xs font-medium text-slate-500 mt-1 truncate">"{lead.preview}"</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{lead.date}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:flex items-center gap-4">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Budget</p>
                    <p className="font-black text-slate-950">{lead.budget}</p>
                  </div>
                  <div className="min-w-[110px]">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Score</p>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 rounded-full" style={{ width: `${lead.score}%` }}></div>
                      </div>
                      <span className="text-xs font-black">{lead.score}%</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 col-span-2">
                    <button className="px-4 py-3 rounded-2xl bg-orange-500 text-white hover:bg-orange-600 transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"><MessageSquare size={15} /> Reply</button>
                    <button className="px-4 py-3 rounded-2xl bg-slate-950 text-white hover:bg-slate-800 transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"><Phone size={15} /> Call</button>
                    <button className="px-4 py-3 rounded-2xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"><CheckCircle2 size={15} /> Close</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const InspectionsPanel = () => {
  const inspections = [
    { time: '09:30', date: 'May 12', tenant: 'Sarah Ahmed', property: 'Maitama Duplex', status: 'Confirmed', type: 'Physical' },
    { time: '12:00', date: 'May 12', tenant: 'Emeka Obi', property: 'Gwarinpa Flat', status: 'Pending', type: 'Video' },
    { time: '15:45', date: 'May 13', tenant: 'Aisha Bello', property: 'Wuse 2 Studio', status: 'Confirmed', type: 'Physical' },
    { time: '10:15', date: 'May 14', tenant: 'Daniel Yusuf', property: 'CBD Office Wing', status: 'Reschedule', type: 'Physical' },
  ];

  return (
    <div className="space-y-10">
      <DashboardSectionHeader
        kicker="Viewing Schedule"
        title="Inspections"
        description="Coordinate property visits, virtual tours, and follow-up reminders from one calm schedule."
        action={
          <button className="px-8 py-4 bg-orange-500 text-white rounded-[24px] text-xs font-black uppercase tracking-widest shadow-orange-glow hover:bg-orange-600 transition-all flex items-center gap-3">
            <Calendar size={18} strokeWidth={3} /> New Booking
          </button>
        }
      />

      <div className="grid md:grid-cols-3 gap-6">
        <DashboardMetric label="Today" value="2 Visits" detail="1 pending" icon={Clock} tone="orange" />
        <DashboardMetric label="This Week" value="11 Tours" detail="+4 new" icon={Calendar} tone="blue" />
        <DashboardMetric label="Conversion" value="41%" detail="After visit" icon={TrendingUp} tone="green" />
      </div>

      <div className="grid xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8 bg-white rounded-[40px] border border-slate-100 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.18)] overflow-hidden">
          <div className="p-8 border-b border-slate-100">
            <h3 className="text-xl font-black text-slate-950">Upcoming Visits</h3>
            <p className="text-xs font-bold text-slate-400 mt-1">Next confirmed and pending appointments</p>
          </div>
          <div className="divide-y divide-slate-50">
            {inspections.map((item) => (
              <div key={`${item.date}-${item.time}`} className="p-6 flex flex-col lg:flex-row lg:items-center gap-6 hover:bg-slate-50/60 transition-all">
                <div className="w-24 shrink-0">
                  <p className="text-[10px] font-black text-orange-500 uppercase tracking-widest">{item.date}</p>
                  <p className="text-3xl font-black text-slate-950 tracking-tighter">{item.time}</p>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-black text-slate-950 mb-1">{item.tenant}</h4>
                  <p className="text-sm font-bold text-slate-500 truncate">{item.property}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-4 py-2 rounded-2xl bg-slate-50 text-slate-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                    {item.type === 'Video' ? <Video size={14} /> : <MapPin size={14} />} {item.type}
                  </span>
                  <span className={`px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest ${
                    item.status === 'Confirmed' ? 'bg-emerald-50 text-emerald-600' :
                    item.status === 'Pending' ? 'bg-orange-50 text-orange-600' :
                    'bg-red-50 text-red-600'
                  }`}>{item.status}</span>
                  <button className="w-11 h-11 rounded-2xl bg-slate-950 text-white hover:bg-orange-500 transition-all flex items-center justify-center">
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-4 bg-slate-950 text-white rounded-[40px] p-8 shadow-2xl">
          <h3 className="text-xl font-black mb-8">Availability</h3>
          <div className="grid grid-cols-7 gap-2 mb-8">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
              <div key={`${day}-${i}`} className="text-center">
                <p className="text-[10px] font-black text-slate-500 mb-2">{day}</p>
                <div className={`aspect-square rounded-2xl flex items-center justify-center text-xs font-black ${
                  [1, 2, 4].includes(i) ? 'bg-orange-500 text-white' : 'bg-white/10 text-slate-400'
                }`}>
                  {12 + i}
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-4">
            {['09:00 - 11:00', '12:00 - 14:00', '15:00 - 17:00'].map((slot, i) => (
              <div key={slot} className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between">
                <span className="text-sm font-bold text-slate-300">{slot}</span>
                <span className={`w-3 h-3 rounded-full ${i === 1 ? 'bg-orange-500' : 'bg-emerald-500'}`}></span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AnalyticsPanel = ({ properties }: { properties: any[] }) => {
  const channelData = [
    { name: 'Search', leads: 42 },
    { name: 'Featured', leads: 28 },
    { name: 'Direct', leads: 18 },
    { name: 'Social', leads: 12 },
  ];

  return (
    <div className="space-y-10">
      <DashboardSectionHeader
        kicker="Performance Intelligence"
        title="Analytics"
        description="Understand where attention is coming from and which listings deserve your next push."
        action={
          <select className="px-6 py-4 bg-white border border-slate-100 rounded-[24px] text-xs font-black uppercase tracking-widest text-slate-500 outline-none focus:border-orange-500 shadow-sm">
            <option>Last 30 Days</option>
            <option>Last 7 Days</option>
            <option>This Quarter</option>
          </select>
        }
      />

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
        <DashboardMetric label="Listing Views" value="18.4k" detail="+24%" icon={Eye} tone="orange" />
        <DashboardMetric label="Lead Conversion" value="7.8%" detail="+1.2%" icon={TrendingUp} tone="green" />
        <DashboardMetric label="Saved Homes" value="392" detail="+58" icon={Heart} tone="blue" />
        <DashboardMetric label="Revenue Pipeline" value="₦84M" detail="Potential" icon={Wallet} tone="slate" />
      </div>

      <div className="grid xl:grid-cols-3 gap-8">
        <div className="xl:col-span-2 bg-white p-8 rounded-[40px] border border-slate-100 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.18)]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-black text-slate-950">Lead Sources</h3>
              <p className="text-xs font-bold text-slate-400 mt-1">Channel performance by qualified inquiry</p>
            </div>
            <BarChart className="text-orange-500" size={24} />
          </div>
          <div className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart data={channelData}>
                <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#E2E8F0" strokeOpacity={0.7} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontWeight: 800, fontSize: 11 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontWeight: 800, fontSize: 11 }} />
                <Tooltip
                  cursor={{ fill: 'rgba(249,115,22,0.06)' }}
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 45px -20px rgba(15,23,42,0.35)' }}
                />
                <Bar dataKey="leads" fill="#F97316" radius={[14, 14, 0, 0]} barSize={42} />
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-[40px] border border-slate-100 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.18)] p-8">
          <h3 className="text-xl font-black text-slate-950 mb-8">Top Listings</h3>
          <div className="space-y-5">
            {properties.slice(0, 4).map((property, index) => (
              <div key={property.id} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl overflow-hidden shrink-0">
                  <img src={property.img} className="w-full h-full object-cover" alt="" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-black text-slate-950 truncate">{property.title}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{property.views.toLocaleString()} views</p>
                </div>
                <span className="text-xs font-black text-orange-500">#{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ReviewsPanel = () => {
  const reviews = [
    { name: 'Sarah Ahmed', rating: 5, text: 'Samuel was punctual and transparent. The Maitama inspection was exactly as described.', property: 'Maitama Duplex' },
    { name: 'Emeka Obi', rating: 5, text: 'Clear pricing, fast replies, and no hidden charges. A professional experience from start to finish.', property: 'Gwarinpa Flat' },
    { name: 'Aisha Bello', rating: 4, text: 'Very helpful with the video tour and documents. I would book through him again.', property: 'Wuse 2 Studio' },
  ];

  return (
    <div className="space-y-10">
      <DashboardSectionHeader
        kicker="Trust Signals"
        title="Reviews"
        description="Monitor client feedback, proof points, and your verified reputation across RentWithMe."
      />

      <div className="grid xl:grid-cols-12 gap-8">
        <div className="xl:col-span-4 bg-slate-950 text-white rounded-[40px] p-10 shadow-2xl">
          <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em] mb-4">Overall Rating</p>
          <div className="flex items-end gap-4 mb-6">
            <span className="text-7xl font-black tracking-tighter">4.8</span>
            <span className="text-slate-400 font-bold mb-3">/ 5.0</span>
          </div>
          <div className="flex gap-2 text-orange-500 mb-8">
            {[1, 2, 3, 4, 5].map((item) => <Star key={item} size={22} fill="currentColor" />)}
          </div>
          <div className="space-y-4">
            {[
              ['Response time', '96%'],
              ['Listing accuracy', '94%'],
              ['Inspection quality', '98%'],
            ].map(([label, value]) => (
              <div key={label}>
                <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-2">
                  <span className="text-slate-400">{label}</span>
                  <span>{value}</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-500 rounded-full" style={{ width: value }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="xl:col-span-8 grid md:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <div key={review.name} className="bg-white p-8 rounded-[36px] border border-slate-100 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.2)]">
              <div className="flex justify-between items-start gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center font-black">{review.name[0]}</div>
                  <div>
                    <p className="font-black text-slate-950">{review.name}</p>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{review.property}</p>
                  </div>
                </div>
                <div className="flex gap-1 text-orange-500">
                  {Array.from({ length: review.rating }).map((_, i) => <Star key={i} size={13} fill="currentColor" />)}
                </div>
              </div>
              <p className="text-sm font-medium text-slate-600 leading-relaxed italic">"{review.text}"</p>
              <div className="flex gap-3 mt-6 pt-6 border-t border-slate-100">
                <button className="flex-1 py-3 rounded-2xl bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest hover:bg-orange-500 transition-all">Reply</button>
                <button className="flex-1 py-3 rounded-2xl bg-red-50 text-red-500 text-[10px] font-black uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all">Report</button>
              </div>
            </div>
          ))}
          <div className="bg-orange-50 p-8 rounded-[36px] border border-orange-100 flex flex-col justify-between">
            <ShieldCheck className="text-orange-500 mb-8" size={34} />
            <div>
              <h3 className="text-2xl font-black text-slate-950 mb-3">Verification Ready</h3>
              <p className="text-sm font-bold text-slate-600 leading-relaxed">Your review quality keeps the account eligible for premium verified placement.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SettingsPanel = () => {
  const settings = [
    { title: 'Email Notifications', desc: 'New leads, inspections, and listing status updates.', enabled: true },
    { title: 'SMS Alerts', desc: 'Urgent inspection changes and hot lead pings.', enabled: true },
    { title: 'Public Profile', desc: 'Show verified badge, response time, and active listings.', enabled: true },
    { title: 'Auto Follow-up', desc: 'Send a reminder if a renter does not reply within 24 hours.', enabled: false },
  ];

  return (
    <div className="space-y-10">
      <DashboardSectionHeader
        kicker="Workspace Controls"
        title="Settings"
        description="Manage your agent profile, verification status, notifications, and plan details."
        action={
          <button className="px-8 py-4 bg-orange-500 text-white rounded-[24px] text-xs font-black uppercase tracking-widest shadow-orange-glow hover:bg-orange-600 transition-all flex items-center gap-3">
            <Check size={18} strokeWidth={3} /> Save Changes
          </button>
        }
      />

      <div className="grid xl:grid-cols-12 gap-8">
        <div className="xl:col-span-5 bg-white rounded-[40px] border border-slate-100 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.18)] p-8">
          <h3 className="text-xl font-black text-slate-950 mb-8">Agent Profile</h3>
          <div className="flex items-center gap-5 mb-8">
            <div className="w-20 h-20 rounded-[28px] overflow-hidden border-4 border-slate-50 shadow-xl">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover" alt="" />
            </div>
            <div>
              <h4 className="text-2xl font-black text-slate-950">Samuel Musa</h4>
              <p className="text-xs font-black text-emerald-600 uppercase tracking-widest mt-1 flex items-center gap-2"><ShieldCheck size={14} /> Verified Agent</p>
            </div>
          </div>
          <div className="grid gap-5">
            {[
              ['Display Name', 'Samuel Musa'],
              ['Agency Name', 'Northline Properties'],
              ['Email Address', 'samuel@northline.ng'],
              ['Phone Number', '+234 800 555 0199'],
            ].map(([label, value]) => (
              <label key={label} className="space-y-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">{label}</span>
                <input value={value} readOnly className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:border-orange-500" />
              </label>
            ))}
          </div>
        </div>

        <div className="xl:col-span-7 space-y-8">
          <div className="bg-slate-950 text-white rounded-[40px] p-8 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <p className="text-[10px] font-black text-orange-500 uppercase tracking-[0.3em] mb-3">Billing Plan</p>
              <h3 className="text-3xl font-black tracking-tighter mb-2">Pro Agent</h3>
              <p className="text-slate-400 font-medium max-w-md">Featured listing boosts, advanced analytics, verified badge, and priority support.</p>
            </div>
            <button className="px-7 py-4 bg-white text-slate-950 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-orange-50 transition-all shrink-0">Manage Plan</button>
          </div>

          <div className="bg-white rounded-[40px] border border-slate-100 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.18)] p-8">
            <h3 className="text-xl font-black text-slate-950 mb-8">Preferences</h3>
            <div className="space-y-4">
              {settings.map((item) => (
                <div key={item.title} className="p-5 bg-slate-50 rounded-3xl flex items-center justify-between gap-6 border border-slate-100">
                  <div>
                    <h4 className="font-black text-slate-950 mb-1">{item.title}</h4>
                    <p className="text-xs font-bold text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                  <button className={`w-14 h-8 rounded-full p-1 transition-all shrink-0 ${item.enabled ? 'bg-orange-500' : 'bg-slate-300'}`}>
                    <span className={`block w-6 h-6 bg-white rounded-full shadow-md transition-transform ${item.enabled ? 'translate-x-6' : 'translate-x-0'}`}></span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[40px] border border-slate-100 shadow-[0_20px_70px_-30px_rgba(15,23,42,0.18)] p-8">
            <h3 className="text-xl font-black text-slate-950 mb-6">Security</h3>
            <div className="grid md:grid-cols-2 gap-5">
              <label className="space-y-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Current Password</span>
                <input type="password" value="password" readOnly className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:border-orange-500" />
              </label>
              <label className="space-y-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">New Password</span>
                <input type="password" value="newpassword" readOnly className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold text-slate-700 outline-none focus:border-orange-500" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const SupportPanel = () => (
  <div className="space-y-10">
    <DashboardSectionHeader
      kicker="Help Desk"
      title="Support"
      description="Get fast help with verification, listing approvals, lead quality, and payments."
      action={
        <button className="px-8 py-4 bg-orange-500 text-white rounded-[24px] text-xs font-black uppercase tracking-widest shadow-orange-glow hover:bg-orange-600 transition-all flex items-center gap-3">
          <MessageSquare size={18} strokeWidth={3} /> Open Ticket
        </button>
      }
    />
    <div className="grid md:grid-cols-3 gap-6">
      {[
        { title: 'Verification Help', desc: 'Fix pending badge reviews and required agent documents.', icon: ShieldCheck },
        { title: 'Listing Review', desc: 'Ask why a property is pending, rejected, or not ranking.', icon: Building2 },
        { title: 'Lead Quality', desc: 'Report spam leads or get advice on closing faster.', icon: Users },
      ].map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="bg-white p-8 rounded-[36px] border border-slate-100 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.2)]">
            <div className="w-14 h-14 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center mb-8">
              <Icon size={26} strokeWidth={2.5} />
            </div>
            <h3 className="text-xl font-black text-slate-950 mb-3">{item.title}</h3>
            <p className="text-sm font-bold text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        );
      })}
    </div>
  </div>
);

const AgentDashboard = ({ onNavigate }: { onNavigate: (view: any) => void }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [properties, setProperties] = useState([
    { id: 1, title: 'Luxury 3 Bedroom Flat', location: 'Gwarinpa Estate, Abuja', price: '₦3,500,000', status: 'Active', views: 1240, leads: 48, img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=800', category: 'Apartment' },
    { id: 2, title: 'Modern 5 Bedroom Duplex', location: 'Maitama District, Abuja', price: '₦15,000,000', status: 'Pending', views: 5402, leads: 156, img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800', category: 'Duplex' },
    { id: 3, title: 'Compact Studio Apartment', location: 'Wuse 2, Abuja', price: '₦2,000,000', status: 'Active', views: 890, leads: 12, img: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800', category: 'Studio' },
    { id: 4, title: 'Commercial Office Wing', location: 'Central Business District', price: '₦25,000,000', status: 'Active', views: 3200, leads: 89, img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800', category: 'Office' },
  ]);
  const [propertyForm, setPropertyForm] = useState({
    title: '',
    category: 'Apartment',
    price: '',
    location: '',
    address: '',
    agencyFee: '',
    legalFee: '',
    cautionFee: '',
    beds: 2,
    baths: 2,
    sqft: 1200,
    description: '',
    amenities: [] as string[],
    files: [] as File[],
  });
  const [formError, setFormError] = useState('');

  const updatePropertyForm = <K extends keyof typeof propertyForm>(key: K, value: typeof propertyForm[K]) => {
    setPropertyForm((current) => ({ ...current, [key]: value }));
  };

  const toggleListingAmenity = (amenity: string) => {
    setPropertyForm((current) => ({
      ...current,
      amenities: current.amenities.includes(amenity)
        ? current.amenities.filter((item) => item !== amenity)
        : [...current.amenities, amenity],
    }));
  };

  const handleAddProperty = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const hasOversizedFile = propertyForm.files.some((file) => file.size > 10 * 1024 * 1024);

    if (!propertyForm.title.trim() || !propertyForm.price.trim() || !propertyForm.location.trim() || !propertyForm.address.trim()) {
      setFormError('Title, location, address, and rent are required before submission.');
      return;
    }

    if (hasOversizedFile) {
      setFormError('Each uploaded file must be 10MB or smaller.');
      return;
    }

    const normalizedPrice = propertyForm.price.trim().startsWith('₦')
      ? propertyForm.price.trim()
      : `₦${propertyForm.price.trim()}`;

    setProperties((current) => [
      {
        id: Date.now(),
        title: propertyForm.title.trim(),
        location: propertyForm.location.trim(),
        price: normalizedPrice,
        status: 'Pending',
        views: 0,
        leads: 0,
        img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800',
        category: propertyForm.category,
      },
      ...current,
    ]);
    setPropertyForm({
    title: '',
    category: 'Apartment',
    price: '',
    location: '',
    address: '',
    agencyFee: '',
    legalFee: '',
    cautionFee: '',
    beds: 2,
      baths: 2,
      sqft: 1200,
      description: '',
      amenities: [],
      files: [],
    });
    setFormError('');
    setActiveTab('listings');
  };

  const analyticsData = [
    { name: 'Mon', views: 400, leads: 24 },
    { name: 'Tue', views: 300, leads: 13 },
    { name: 'Wed', views: 900, leads: 56 },
    { name: 'Thu', views: 278, leads: 39 },
    { name: 'Fri', views: 189, leads: 48 },
    { name: 'Sat', views: 239, leads: 38 },
    { name: 'Sun', views: 349, leads: 43 },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-12">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight mb-2">Welcome back, Samuel 👋</h1>
                <p className="text-gray-500 font-medium">Here's what's happening with your listings.</p>
              </div>
              <button 
                onClick={() => setActiveTab('add')}
                className="bg-orange-500 text-white px-8 py-5 rounded-[24px] font-black uppercase tracking-widest text-xs shadow-orange-glow hover:bg-orange-600 transition-all flex items-center gap-3"
              >
                <PlusCircle size={18} strokeWidth={3} /> Add New Property
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-6">
              <StatsCard 
                label="Active Listings" 
                value="12" 
                icon={Building2} 
                color="orange" 
                sparklineData={[{value: 10}, {value: 15}, {value: 8}, {value: 12}]}
              />
              <StatsCard 
                label="New Leads" 
                value="48" 
                icon={Users} 
                color="green" 
                trend="+12%" 
                sparklineData={[{value: 20}, {value: 30}, {value: 25}, {value: 48}]}
              />
              <StatsCard 
                label="Scheduled Inspections" 
                value="09" 
                icon={Calendar} 
                color="blue" 
                trend="-5%"
                sparklineData={[{value: 15}, {value: 10}, {value: 12}, {value: 9}]}
              />
              <StatsCard 
                label="Closed Deals" 
                value="03" 
                icon={CheckCircle2} 
                color="green" 
                trend="+2"
                sparklineData={[{value: 1}, {value: 1}, {value: 2}, {value: 3}]}
              />
              <StatsCard 
                label="Pending Verification" 
                value="02" 
                icon={ShieldCheck} 
                color="orange" 
                sparklineData={[{value: 4}, {value: 3}, {value: 2}, {value: 2}]}
              />
              <StatsCard 
                label="Total Views" 
                value="1,245" 
                icon={Eye} 
                color="purple" 
                trend="+5.4%" 
                sparklineData={[{value: 500}, {value: 800}, {value: 750}, {value: 1245}]}
              />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white p-10 rounded-[56px] shadow-sleek border border-gray-100 relative group overflow-hidden">
                <div className="flex items-center justify-between mb-10 relative z-10">
                  <div>
                    <h3 className="text-xl font-black text-gray-950 tracking-tight">Performance Statistics</h3>
                    <p className="font-serif italic text-xs text-slate-400 tracking-tight mt-1">Growth trends over the selected period</p>
                  </div>
                  <select className="bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-500 outline-none focus:border-orange-500 transition-all">
                    <option>Weekly View</option>
                    <option>Monthly View</option>
                  </select>
                </div>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={analyticsData}>
                      <defs>
                        <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#F97316" stopOpacity={0.15}/>
                          <stop offset="95%" stopColor="#F97316" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="8 8" vertical={false} stroke="#E2E8F0" strokeOpacity={0.5} />
                      <XAxis 
                        dataKey="name" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#64748B', fontWeight: 800, fontSize: 10, letterSpacing: '0.1em'}} 
                        dy={15} 
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#64748B', fontWeight: 800, fontSize: 10}} 
                        tickFormatter={(value) => value >= 1000 ? `${(value/1000).toFixed(1)}k` : value}
                      />
                      <Tooltip 
                        cursor={{ stroke: '#F97316', strokeWidth: 2, strokeDasharray: '5 5' }}
                        contentStyle={{ 
                          borderRadius: '24px', 
                          border: 'none', 
                          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)', 
                          padding: '20px',
                          background: '#0F172A',
                          color: '#fff'
                        }}
                        itemStyle={{ fontWeight: 900, fontSize: '16px', color: '#F97316' }}
                        labelStyle={{ color: '#94A3B8', marginBottom: '8px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.15em', fontSize: '10px' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="views" 
                        stroke="#F97316" 
                        strokeWidth={4} 
                        fillOpacity={1} 
                        fill="url(#colorViews)" 
                        animationDuration={2000}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-gray-950 p-10 rounded-[56px] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-[100px]"></div>
                <h3 className="text-xl font-black mb-8 relative z-10">Premium Plan</h3>
                <div className="relative z-10 text-center py-10">
                   <div className="w-20 h-20 bg-orange-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-orange-glow rotate-12">
                      <Zap size={32} strokeWidth={3} />
                   </div>
                   <h4 className="text-2xl font-black mb-4">Get More Leads!</h4>
                   <p className="text-gray-400 font-medium mb-8">Upgrade to Pro to get featured listings and priority verification.</p>
                   <button className="w-full py-5 bg-white text-gray-950 rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-orange-50 transition-all border-b-4 border-gray-200 active:border-b-0 active:translate-y-1">
                      Upgrade Now
                   </button>
                </div>
                <div className="mt-8 pt-8 border-t border-white/5 relative z-10 space-y-4">
                  <div className="flex items-center gap-3 text-xs font-bold text-gray-400">
                    <Check size={14} className="text-green-500" /> Featured placement
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold text-gray-400">
                    <Check size={14} className="text-green-500" /> Advanced Analytics
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold text-gray-400">
                    <Check size={14} className="text-green-500" /> Verified Bagde
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-[56px] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.06)] border border-slate-100 overflow-hidden relative">
              <div className="flex items-center justify-between mb-10 relative z-10">
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight leading-none mb-2">Listings Overview <span className="text-orange-500">.</span></h3>
                  <p className="font-serif italic text-xs text-slate-400 tracking-tight">Your highest-value properties, leads, and promotion actions</p>
                </div>
                <button 
                  onClick={() => setActiveTab('listings')}
                  className="px-6 py-3 bg-gray-950 text-[10px] font-black text-white uppercase tracking-widest rounded-2xl hover:bg-orange-500 transition-all shadow-xl"
                >
                  Manage Listings
                </button>
              </div>
              <div className="overflow-x-auto relative z-10">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-slate-100">
                      <th className="text-left py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-4">Property</th>
                      <th className="text-left py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Price</th>
                      <th className="text-left py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                      <th className="text-left py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Views</th>
                      <th className="text-left py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Leads</th>
                      <th className="text-right py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {properties.map((property) => (
                      <tr key={property.id} className="group hover:bg-slate-50/50 transition-all">
                        <td className="py-6 px-4">
                           <div className="flex items-center gap-4">
                              <div className="w-14 h-14 rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                                <img src={property.img} className="w-full h-full object-cover" alt="" />
                              </div>
                              <div>
                                <p className="font-black text-slate-900 text-sm leading-none mb-1">{property.title}</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase">{property.location}</p>
                              </div>
                           </div>
                        </td>
                        <td className="py-6">
                          <p className="font-black text-slate-900 text-sm">{property.price}</p>
                        </td>
                        <td className="py-6">
                           <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-1.5 ${
                             property.status === 'Active' ? 'bg-emerald-100 text-emerald-600' :
                             property.status === 'Pending' ? 'bg-orange-100 text-orange-600' :
                             'bg-red-100 text-red-600'
                           }`}>
                             {property.status === 'Active' && <CheckCircle2 size={12} strokeWidth={3} />}
                             {property.status}
                           </span>
                        </td>
                        <td className="py-6 transition-all">
                          <p className="font-black text-slate-700 text-sm">{property.views.toLocaleString()}</p>
                        </td>
                        <td className="py-6 transition-all">
                          <p className="font-black text-orange-500 text-sm">{property.leads}</p>
                        </td>
                        <td className="py-6 px-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button className="px-4 py-2 bg-slate-50 border border-slate-100 text-slate-500 hover:text-white hover:bg-slate-950 rounded-xl transition-all text-[10px] font-black uppercase tracking-widest">Edit</button>
                            <button className="px-4 py-2 bg-orange-50 border border-orange-100 text-orange-600 hover:text-white hover:bg-orange-500 rounded-xl transition-all text-[10px] font-black uppercase tracking-widest">Promote</button>
                            <button className="px-4 py-2 bg-red-50 border border-red-100 text-red-500 hover:text-white hover:bg-red-500 rounded-xl transition-all text-[10px] font-black uppercase tracking-widest">Delete</button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500 opacity-[0.02] rounded-full blur-[100px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
            </div>
          </div>
        );
      case 'listings':
        return <ListingsPanel properties={properties} onAdd={() => setActiveTab('add')} />;
      case 'leads':
        return <LeadsPanel />;
      case 'inspections':
        return <InspectionsPanel />;
      case 'messages':
        return <MessagesPanel />;
      case 'analytics':
        return <AnalyticsPanel properties={properties} />;
      case 'reviews':
        return <ReviewsPanel />;
      case 'settings':
        return <SettingsPanel />;
      case 'support':
        return <SupportPanel />;
      case 'add':
        return (
          <form onSubmit={handleAddProperty} className="max-w-4xl mx-auto space-y-12">
            <div className="flex items-center justify-center gap-4 mb-20">
               {[
                 { step: '01', label: 'Basics', active: true },
                 { step: '02', label: 'Details', active: false },
                 { step: '03', label: 'Media', active: false },
                 { step: '04', label: 'Review', active: false },
               ].map((s, i) => (
                 <React.Fragment key={i}>
                   <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black ${s.active ? 'bg-orange-500 text-white shadow-orange-glow' : 'bg-slate-100 text-slate-400'}`}>
                         {s.step}
                      </div>
                      <span className={`text-[10px] font-black uppercase tracking-widest ${s.active ? 'text-slate-900' : 'text-slate-400'}`}>{s.label}</span>
                   </div>
                   {i < 3 && <div className="w-8 h-1 bg-slate-100 rounded-full"></div>}
                 </React.Fragment>
               ))}
            </div>

            <div className="text-center pb-8 border-b border-slate-100">
               <h2 className="text-4xl font-black text-slate-950 tracking-tight mb-2">Publish New Property</h2>
               <p className="text-slate-500 font-medium italic">Fill in the details below to list your property for verification.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
               {/* Left: Basic Info */}
               <div className="space-y-8">
                  <h3 className="text-xl font-black text-gray-950 flex items-center gap-3">
                     <Building className="text-orange-500" /> Basic Information
                  </h3>
                  
                  <div className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Property Title</label>
                       <input
                         type="text"
                         value={propertyForm.title}
                         onChange={(event) => updatePropertyForm('title', event.target.value)}
                         placeholder="e.g. Luxury 4 Bedroom Terrace"
                         className="w-full px-6 py-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold focus:border-orange-500 outline-none transition-all shadow-sm"
                       />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Category</label>
                          <select
                            value={propertyForm.category}
                            onChange={(event) => updatePropertyForm('category', event.target.value)}
                            className="w-full px-5 py-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold focus:border-orange-500 outline-none transition-all shadow-sm"
                          >
                             <option>Apartment</option>
                             <option>Standalone Duplex</option>
                             <option>Office Space</option>
                             <option>Warehouse</option>
                          </select>
                       </div>
                       <div className="space-y-2">
                           <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Annual Rent (₦)</label>
                           <input
                             type="text"
                             value={propertyForm.price}
                             onChange={(event) => updatePropertyForm('price', event.target.value)}
                             placeholder="3,500,000"
                             className="w-full px-6 py-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold focus:border-orange-500 outline-none transition-all shadow-sm"
                           />
                       </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Location / Area</label>
                       <div className="relative">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                           <input
                             type="text"
                             value={propertyForm.location}
                             onChange={(event) => updatePropertyForm('location', event.target.value)}
                             placeholder="Maitama, Abuja"
                             className="w-full pl-12 pr-6 py-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold focus:border-orange-500 outline-none transition-all shadow-sm"
                           />
                       </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Full Address</label>
                       <input
                         type="text"
                         value={propertyForm.address}
                         onChange={(event) => updatePropertyForm('address', event.target.value)}
                         placeholder="No. 12 Gana Street, Maitama"
                         className="w-full px-6 py-4 bg-white border-2 border-gray-100 rounded-2xl text-sm font-bold focus:border-orange-500 outline-none transition-all shadow-sm"
                       />
                    </div>

                    <div className="space-y-4 p-5 bg-orange-50/60 border border-orange-100 rounded-[28px]">
                       <div>
                         <h4 className="text-sm font-black text-slate-950">Fees Breakdown</h4>
                         <p className="text-[11px] font-bold text-slate-500">Show tenants the real move-in cost upfront.</p>
                       </div>
                       <div className="grid grid-cols-3 gap-4">
                         {[
                           { label: 'Agency', key: 'agencyFee', placeholder: '10%' },
                           { label: 'Legal', key: 'legalFee', placeholder: '5%' },
                           { label: 'Caution', key: 'cautionFee', placeholder: '200,000' },
                         ].map((fee) => (
                           <label key={fee.key} className="space-y-2">
                             <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest ml-1">{fee.label}</span>
                             <input
                               type="text"
                               value={propertyForm[fee.key as 'agencyFee' | 'legalFee' | 'cautionFee']}
                               onChange={(event) => updatePropertyForm(fee.key as 'agencyFee' | 'legalFee' | 'cautionFee', event.target.value)}
                               placeholder={fee.placeholder}
                               className="w-full px-4 py-3 bg-white border border-orange-100 rounded-2xl text-xs font-bold focus:border-orange-500 outline-none transition-all"
                             />
                           </label>
                         ))}
                       </div>
                    </div>

                    <div className="grid grid-cols-3 gap-6">
                       <div className="space-y-2 text-center p-4 bg-white border-2 border-gray-100 rounded-2xl shadow-sm">
                          <HomeIcon size={20} className="mx-auto mb-2 text-orange-500" />
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Beds</label>
                           <input type="number" value={propertyForm.beds} onChange={(event) => updatePropertyForm('beds', Number(event.target.value))} className="w-full bg-transparent text-center font-black outline-none border-none" />
                       </div>
                       <div className="space-y-2 text-center p-4 bg-white border-2 border-gray-100 rounded-2xl shadow-sm">
                          <Bath size={20} className="mx-auto mb-2 text-blue-500" />
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Baths</label>
                           <input type="number" value={propertyForm.baths} onChange={(event) => updatePropertyForm('baths', Number(event.target.value))} className="w-full bg-transparent text-center font-black outline-none border-none" />
                       </div>
                       <div className="space-y-2 text-center p-4 bg-white border-2 border-gray-100 rounded-2xl shadow-sm">
                          <Maximize size={20} className="mx-auto mb-2 text-green-500" />
                          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest block">Sqft</label>
                           <input type="number" value={propertyForm.sqft} onChange={(event) => updatePropertyForm('sqft', Number(event.target.value))} className="w-full bg-transparent text-center font-black outline-none border-none" />
                       </div>
                    </div>
                  </div>
               </div>

               {/* Right: Media & Details */}
               <div className="space-y-8">
                  <h3 className="text-xl font-black text-gray-950 flex items-center gap-3">
                     <ImageIcon className="text-orange-500" /> Media & Amenities
                  </h3>

                  <div className="space-y-6">
                    <div className="relative group">
                       <input
                         type="file"
                         accept="image/*"
                         className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                         multiple
                         onChange={(event) => updatePropertyForm('files', Array.from(event.target.files ?? []))}
                       />
                       <div className="h-48 border-2 border-dashed border-gray-200 rounded-[32px] flex flex-col items-center justify-center gap-4 bg-gray-50 group-hover:bg-orange-50 transition-all group-hover:border-orange-200">
                          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md text-gray-300 group-hover:text-orange-500 transition-all">
                             <PlusCircle size={28} />
                          </div>
                          <div className="text-center">
                             <p className="text-sm font-black text-gray-900">Upload Images</p>
                             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Living room, kitchen, exterior (Max 10MB)</p>
                          </div>
                       </div>
                    </div>

                    <div className="relative group">
                       <input
                         type="file"
                         accept="video/*"
                         className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                         onChange={(event) => updatePropertyForm('files', [...propertyForm.files, ...Array.from(event.target.files ?? [])])}
                       />
                       <div className="h-28 border-2 border-dashed border-gray-200 rounded-[28px] flex items-center justify-center gap-4 bg-white group-hover:bg-orange-50 transition-all group-hover:border-orange-200">
                          <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 group-hover:text-orange-500 transition-all">
                             <Video size={24} />
                          </div>
                          <div>
                             <p className="text-sm font-black text-gray-900">Upload Video Tour</p>
                             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Optional short walkthrough</p>
                          </div>
                       </div>
                    </div>

                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Property Description</label>
                        <textarea 
                          rows={4} 
                          value={propertyForm.description}
                          onChange={(event) => updatePropertyForm('description', event.target.value)}
                          placeholder="Describe the unique features of this property..." 
                         className="w-full px-6 py-4 bg-white border-2 border-gray-100 rounded-3xl text-sm font-bold focus:border-orange-500 outline-none transition-all shadow-sm resize-none"
                       />
                    </div>

                    <div className="space-y-4">
                       <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Key Amenities</label>
                       <div className="flex flex-wrap gap-3">
                          {['24/7 Power', 'Gated Security', 'Borehole', 'Fiber Internet', 'Pool', 'Gym', 'Parking'].map(tag => (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => toggleListingAmenity(tag)}
                              className={`px-4 py-2 border-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                propertyForm.amenities.includes(tag)
                                  ? 'border-orange-500 text-orange-500 bg-orange-50'
                                  : 'border-gray-100 hover:border-orange-500 hover:text-orange-500'
                              }`}
                            >
                               + {tag}
                            </button>
                          ))}
                       </div>
                    </div>
                  </div>
               </div>
            </div>

             {formError && (
               <div className="p-5 bg-red-50 text-red-600 rounded-2xl text-sm font-bold border border-red-100">
                 {formError}
               </div>
             )}

             <div className="pt-10 flex gap-6">
                <button type="submit" className="flex-1 py-6 bg-orange-500 text-white rounded-[32px] font-black uppercase tracking-widest text-xs shadow-orange-glow hover:bg-orange-600 transition-all border-b-4 border-orange-700 active:border-b-0 active:translate-y-1">
                   Submit for Verification
                </button>
                <button type="button" onClick={() => setActiveTab('listings')} className="px-10 py-6 bg-white text-gray-400 border-2 border-gray-100 rounded-[32px] font-black uppercase tracking-widest text-xs hover:border-red-500 hover:text-red-500 transition-all">
                   Cancel
                </button>
             </div>
          </form>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[400px] text-center border-4 border-dashed border-gray-100 rounded-[56px] p-20">
             <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-8">
                <LayoutGrid size={48} />
             </div>
             <h3 className="text-3xl font-black text-gray-950 mb-4 tracking-tight">{activeTab} section coming soon!</h3>
             <p className="text-gray-500 font-medium max-w-sm">We're working hard to get this feature ready for you. Stay tuned!</p>
          </div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FDFDFC] overflow-x-hidden no-scrollbar">
      <DashboardSidebar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        onLogout={() => onNavigate('home')} 
        isCollapsed={isSidebarCollapsed}
        onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={() => setIsMobileSidebarOpen(false)}
      />
      
      <main className="flex-1 min-w-0 flex flex-col overflow-x-hidden no-scrollbar">
        <DashboardTopNav 
          title={activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} 
          onToggleSidebar={() => setIsMobileSidebarOpen(true)}
          onAddProperty={() => setActiveTab('add')}
          isSidebarCollapsed={isSidebarCollapsed}
        />
        
        <div className="flex-1 p-6 pt-28 lg:p-10 lg:pt-32 xl:p-14 xl:pt-36 max-w-[1600px] mx-auto w-full overflow-x-hidden no-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Bottom Navigation - More Premium Floating Style */}
        <div className="lg:hidden fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] w-[90%] max-w-md">
          <nav className="bg-gray-900/90 backdrop-blur-2xl border border-white/10 p-2.5 flex justify-between items-center rounded-[32px] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)]">
             <button onClick={() => setActiveTab('overview')} className={`flex-1 flex flex-col items-center gap-1.5 p-3 rounded-[24px] transition-all ${activeTab === 'overview' ? 'bg-orange-500 text-white shadow-[0_8px_20px_rgba(249,115,22,0.4)]' : 'text-slate-400 hover:text-white'}`}>
                <LayoutDashboard size={22} />
                <span className="text-[9px] font-black uppercase tracking-widest">Dashboard</span>
             </button>
             <button onClick={() => setActiveTab('listings')} className={`flex-1 flex flex-col items-center gap-1.5 p-3 rounded-[24px] transition-all ${activeTab === 'listings' ? 'bg-orange-500 text-white shadow-[0_8px_20px_rgba(249,115,22,0.4)]' : 'text-slate-400 hover:text-white'}`}>
                <Building2 size={22} />
                <span className="text-[9px] font-black uppercase tracking-widest">Listings</span>
             </button>
             <div className="px-3">
               <button 
                 onClick={() => setActiveTab('add')} 
                 className="w-16 h-16 bg-white text-slate-900 rounded-[24px] shadow-2xl flex items-center justify-center hover:bg-orange-500 hover:text-white transition-all active:scale-90 shadow-[0_15px_40px_rgba(255,255,255,0.2)]"
               >
                  <Plus size={32} strokeWidth={3} />
               </button>
             </div>
             <button onClick={() => setActiveTab('messages')} className={`flex-1 flex flex-col items-center gap-1.5 p-3 rounded-[24px] transition-all ${activeTab === 'messages' ? 'bg-orange-500 text-white shadow-[0_8px_20px_rgba(249,115,22,0.4)]' : 'text-slate-400 hover:text-white'}`}>
                <MessageSquare size={22} />
                <span className="text-[9px] font-black uppercase tracking-widest">Messages</span>
             </button>
             <button onClick={() => setActiveTab('settings')} className={`flex-1 flex flex-col items-center gap-1.5 p-3 rounded-[24px] transition-all ${activeTab === 'settings' ? 'bg-orange-500 text-white shadow-[0_8px_20px_rgba(249,115,22,0.4)]' : 'text-slate-400 hover:text-white'}`}>
                <User size={22} />
                <span className="text-[9px] font-black uppercase tracking-widest">Profile</span>
             </button>
          </nav>
        </div>
      </main>
    </div>
  );
};

const AuthContainer = ({ children, title, subtitle, showBrand = true }: { children: React.ReactNode, title: string, subtitle: string, showBrand?: boolean }) => {
  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-[#FFF7ED]">
      {/* Left side: Editorial Branding (7 cols) */}
      <div className="hidden lg:flex lg:col-span-7 bg-gray-950 relative items-center justify-center overflow-hidden p-16">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-500/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px]"></div>
        
        <div className="relative z-10 max-w-2xl w-full">
          {showBrand && (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-4 mb-20"
            >
              <div className="w-14 h-14 bg-orange-500 rounded-[20px] flex items-center justify-center text-white shadow-[0_0_40px_rgba(249,115,22,0.3)]">
                <Building2 size={30} strokeWidth={2.5} />
              </div>
              <span className="text-3xl font-black text-white tracking-tighter">RentWithMe<span className="text-orange-500">.</span></span>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-6xl md:text-7xl font-black text-white mb-8 leading-[1.05] tracking-tight">
              Modern stays <br />
              <span className="text-orange-500 italic font-serif serif-italic">effortless</span> living.
            </h2>
            <p className="text-xl text-gray-400 font-medium leading-relaxed max-w-lg mb-16">
              Join the elite circle of Abuja residents who value speed, security, and verified luxury in their housing search.
            </p>
          </motion.div>
          
          {/* Featured Testimonial Card (Glassmorphism) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="inline-flex flex-col gap-6 p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] shadow-2xl relative"
          >
            <div className="flex gap-1 text-orange-500">
               {[1,2,3,4,5].map(i => <Zap key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-lg font-bold text-gray-200 italic leading-relaxed max-w-sm">
              "Finally, a platform that understands the Abuja market. The verification process gives me peace of mind I couldn't find elsewhere."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border-2 border-orange-500/30 p-0.5">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100" className="w-full h-full object-cover rounded-full" alt="Author" />
              </div>
              <div>
                <p className="text-sm font-black text-white">Chidi Okafor</p>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">IT Consultant, Wuse 2</p>
              </div>
            </div>
            
            {/* Floating Element */}
            <div className="absolute -right-8 -top-8 w-20 h-20 bg-orange-500 rounded-3xl flex items-center justify-center text-white shadow-orange-glow rotate-12">
               <Shield size={32} strokeWidth={2.5} />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right side: Form (5 cols) */}
      <div className="col-span-12 lg:col-span-5 flex items-center justify-center p-8 md:p-16 lg:p-24 relative overflow-hidden">
        {/* Mobile Background Elements */}
        <div className="lg:hidden absolute top-0 left-0 w-full h-64 bg-gray-950 -z-10 rounded-b-[60px]"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md relative z-10"
        >
          <div className="mb-10 text-center lg:text-left">
            <motion.span 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="px-4 py-1.5 bg-orange-100 text-orange-600 rounded-full text-[10px] font-black tracking-widest uppercase mb-4 inline-block"
            >
              Safe & Secure
            </motion.span>
            <h1 className="text-4xl md:text-5xl font-black text-gray-950 mb-4 tracking-tighter">{title}</h1>
            <p className="text-gray-500 font-medium leading-relaxed">{subtitle}</p>
          </div>
          {children}
        </motion.div>
      </div>
    </div>
  );
};

const LoginPage = ({ onNavigate, onLogin }: { onNavigate: (view: View) => void; onLogin: (role: UserRole) => void }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState<string | null>(null);
  const [accountRole, setAccountRole] = useState<UserRole>('tenant');
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState<Partial<Record<'email' | 'password', string>>>({});

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateLogin(credentials);

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    onLogin(accountRole);
  };

  return (
    <AuthContainer title="Welcome back" subtitle="Select your sign-in method to continue.">
      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-2 gap-3 p-1.5 bg-white border border-orange-100 rounded-[24px] shadow-sm">
          {[
            { role: 'tenant' as UserRole, label: 'Tenant' },
            { role: 'agent' as UserRole, label: 'Agent' },
          ].map((item) => (
            <button
              key={item.role}
              type="button"
              onClick={() => setAccountRole(item.role)}
              className={`py-3.5 rounded-[18px] text-[11px] font-black uppercase tracking-widest transition-all ${
                accountRole === item.role ? 'bg-orange-500 text-white shadow-orange-glow' : 'text-slate-400 hover:text-orange-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Social Login */}
        <div className="grid grid-cols-2 gap-4">
          <button type="button" className="flex items-center justify-center gap-3 py-4 bg-white border-2 border-gray-100 rounded-2xl hover:border-orange-500 transition-all font-black text-xs uppercase tracking-widest shadow-sm group">
            <img src="https://www.google.com/favicon.ico" className="w-4 h-4 group-hover:scale-110 transition-transform" alt="Google" />
            Google
          </button>
          <button type="button" className="flex items-center justify-center gap-3 py-4 bg-white border-2 border-gray-100 rounded-2xl hover:border-black transition-all font-black text-xs uppercase tracking-widest shadow-sm group">
            <Smartphone className="w-4 h-4 group-hover:scale-110 transition-transform" />
            Apple
          </button>
        </div>

        <div className="relative">
          <div className="absolute inset-0 flex items-center md:hidden"><div className="w-full border-t border-gray-200"></div></div>
          <div className="absolute inset-0 hidden md:flex items-center"><div className="w-full border-t border-gray-200"></div></div>
          <div className="relative flex justify-center text-[10px] uppercase"><span className="bg-[#FFF7ED] lg:bg-white px-4 text-gray-400 font-black tracking-widest">Or login with email</span></div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2 group">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 transition-colors group-hover:text-orange-500">Email Address</label>
            <div className={`relative transition-all duration-300 ${isFocused === 'email' ? 'scale-[1.02]' : ''}`}>
              <Mail className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${isFocused === 'email' ? 'text-orange-500' : 'text-gray-400'}`} size={20} />
              <input 
                type="email" 
                value={credentials.email}
                onChange={(event) => setCredentials((current) => ({ ...current, email: event.target.value }))}
                placeholder="name@example.com" 
                onFocus={() => setIsFocused('email')}
                onBlur={() => setIsFocused(null)}
                className="w-full pl-14 pr-5 py-5 bg-white border-2 border-gray-100 rounded-[24px] text-sm font-bold focus:border-orange-500 shadow-sm focus:shadow-orange-glow outline-none transition-all placeholder:text-gray-300"
              />
              {errors.email && <p className="mt-2 text-xs font-bold text-red-500">{errors.email}</p>}
            </div>
          </div>
          
          <div className="space-y-2 group">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 transition-colors group-hover:text-orange-500">Password</label>
              <button 
                type="button"
                onClick={() => onNavigate('forgot-password')}
                className="text-[10px] font-black text-orange-500 uppercase tracking-widest hover:text-orange-600 underline underline-offset-4 decoration-2"
              >
                Forgot?
              </button>
            </div>
            <div className={`relative transition-all duration-300 ${isFocused === 'password' ? 'scale-[1.02]' : ''}`}>
              <Lock className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${isFocused === 'password' ? 'text-orange-500' : 'text-gray-400'}`} size={20} />
              <input 
                type={showPassword ? "text" : "password"} 
                value={credentials.password}
                onChange={(event) => setCredentials((current) => ({ ...current, password: event.target.value }))}
                placeholder="Password" 
                onFocus={() => setIsFocused('password')}
                onBlur={() => setIsFocused(null)}
                className="w-full pl-14 pr-14 py-5 bg-white border-2 border-gray-100 rounded-[24px] text-sm font-bold focus:border-orange-500 shadow-sm focus:shadow-orange-glow outline-none transition-all placeholder:text-gray-300"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
              {errors.password && <p className="mt-2 text-xs font-bold text-red-500">{errors.password}</p>}
            </div>
          </div>

          <div className="flex items-center gap-3 py-1">
            <input type="checkbox" id="remember" className="w-5 h-5 rounded-lg border-2 border-gray-200 text-orange-500 focus:ring-orange-500 accent-orange-500 cursor-pointer" />
            <label htmlFor="remember" className="text-xs font-bold text-gray-500 cursor-pointer select-none">Remember this device</label>
          </div>

          <button 
            type="submit"
            className="w-full py-6 bg-orange-500 text-white rounded-[28px] font-black uppercase tracking-widest text-xs shadow-orange-glow hover:bg-orange-600 transition-all border-b-4 border-orange-700 active:border-b-0 active:translate-y-1 flex items-center justify-center gap-3 group"
          >
            Access Dashboard <ArrowRight size={18} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="pt-4 text-center">
          <p className="text-sm font-bold text-gray-500">
            New to RentWithMe? <button onClick={() => onNavigate('signup')} className="text-orange-600 font-black hover:underline decoration-2 underline-offset-4">Create access</button>
          </p>
        </div>
      </form>
    </AuthContainer>
  );
};

const SignUpPage = ({ onNavigate, onBeginSignup }: { onNavigate: (view: View) => void; onBeginSignup: (role: 'tenant' | 'agent') => void }) => {
  const [step, setStep] = useState<'type' | 'form'>('type');
  const [accountType, setAccountType] = useState<'tenant' | 'agent' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState<string | null>(null);

  if (step === 'type') {
    return (
      <AuthContainer title="Join the circle" subtitle="Choose how you'll interact with Abuja's finest properties.">
        <div className="space-y-6">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setAccountType('tenant'); onBeginSignup('tenant'); setStep('form'); }}
            className="bg-white p-8 rounded-[40px] shadow-sleek border-2 border-transparent hover:border-orange-500 cursor-pointer transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full opacity-50 -z-10 transition-transform group-hover:scale-110"></div>
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-orange-50 text-orange-500 rounded-3xl flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-all duration-300">
                <User size={40} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-950 mb-1">I am a Tenant</h3>
                <p className="text-sm font-bold text-gray-500">Find and rent verified homes.</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setAccountType('agent'); onBeginSignup('agent'); setStep('form'); }}
            className="bg-white p-8 rounded-[40px] shadow-sleek border-2 border-transparent hover:border-blue-600 cursor-pointer transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full opacity-50 -z-10 transition-transform group-hover:scale-110"></div>
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                <Shield size={40} strokeWidth={2.5} />
              </div>
              <div>
                <h3 className="text-2xl font-black text-gray-950 mb-1">I am an Agent</h3>
                <p className="text-sm font-bold text-gray-500">List and manage properties.</p>
              </div>
            </div>
          </motion.div>
          
          <div className="pt-6 text-center">
            <button 
              onClick={() => onNavigate('login')}
              className="text-sm font-bold text-gray-500"
            >
              Already have an account? <span className="text-orange-500 font-black hover:underline underline-offset-4 decoration-2">Sign In</span>
            </button>
          </div>
        </div>
      </AuthContainer>
    );
  }

  return (
    <AuthContainer title="Get Started" subtitle={`Create your ${accountType} account below.`}>
      <div className="space-y-6">
        <button onClick={() => setStep('type')} className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 hover:text-orange-500 transition-colors group">
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" /> Back to account selection
        </button>
        
        <div className="space-y-5">
          <div className="space-y-2 group">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 transition-colors group-hover:text-orange-500">Full Name</label>
            <div className={`relative transition-all duration-300 ${isFocused === 'name' ? 'scale-[1.02]' : ''}`}>
              <User className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${isFocused === 'name' ? 'text-orange-500' : 'text-gray-400'}`} size={20} />
              <input 
                type="text" 
                placeholder="John Doe" 
                onFocus={() => setIsFocused('name')}
                onBlur={() => setIsFocused(null)}
                className="w-full pl-14 pr-5 py-5 bg-white border-2 border-gray-100 rounded-[28px] text-sm font-bold focus:border-orange-500 shadow-sm focus:shadow-orange-glow outline-none transition-all placeholder:text-gray-300"
              />
            </div>
          </div>

          <div className="space-y-2 group">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 transition-colors group-hover:text-orange-500">Email Address</label>
            <div className={`relative transition-all duration-300 ${isFocused === 'email' ? 'scale-[1.02]' : ''}`}>
              <Mail className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${isFocused === 'email' ? 'text-orange-500' : 'text-gray-400'}`} size={20} />
              <input 
                type="email" 
                placeholder="john@example.com" 
                onFocus={() => setIsFocused('email')}
                onBlur={() => setIsFocused(null)}
                className="w-full pl-14 pr-5 py-5 bg-white border-2 border-gray-100 rounded-[28px] text-sm font-bold focus:border-orange-500 shadow-sm focus:shadow-orange-glow outline-none transition-all placeholder:text-gray-300"
              />
            </div>
          </div>

          <div className="space-y-2 group">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 transition-colors group-hover:text-orange-500">Phone Number</label>
            <div className={`relative transition-all duration-300 ${isFocused === 'phone' ? 'scale-[1.02]' : ''}`}>
              <Smartphone className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${isFocused === 'phone' ? 'text-orange-500' : 'text-gray-400'}`} size={20} />
              <input 
                type="tel" 
                placeholder="+234 800 000 0000" 
                onFocus={() => setIsFocused('phone')}
                onBlur={() => setIsFocused(null)}
                className="w-full pl-14 pr-5 py-5 bg-white border-2 border-gray-100 rounded-[28px] text-sm font-bold focus:border-orange-500 shadow-sm focus:shadow-orange-glow outline-none transition-all placeholder:text-gray-300"
              />
            </div>
          </div>
          
          <div className="space-y-2 group">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 transition-colors group-hover:text-orange-500">Password</label>
            <div className={`relative transition-all duration-300 ${isFocused === 'password' ? 'scale-[1.02]' : ''}`}>
              <Lock className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${isFocused === 'password' ? 'text-orange-500' : 'text-gray-400'}`} size={20} />
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="Create strong password" 
                onFocus={() => setIsFocused('password')}
                onBlur={() => setIsFocused(null)}
                className="w-full pl-14 pr-14 py-5 bg-white border-2 border-gray-100 rounded-[28px] text-sm font-bold focus:border-orange-500 shadow-sm focus:shadow-orange-glow outline-none transition-all placeholder:text-gray-300"
              />
              <button 
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500 transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-start gap-4 py-2">
            <input type="checkbox" id="terms" className="mt-1 w-6 h-6 rounded-lg border-2 border-gray-200 text-orange-500 focus:ring-orange-500 accent-orange-500 cursor-pointer" />
            <label htmlFor="terms" className="text-xs font-bold text-gray-500 leading-relaxed cursor-pointer select-none">
              I agree to the <span className="text-orange-600 font-black hover:underline decoration-2 underline-offset-4">Terms of Service</span> and <span className="text-orange-600 font-black hover:underline decoration-2 underline-offset-4">Privacy Policy</span>.
            </label>
          </div>

          <button 
            onClick={() => onNavigate('otp')}
            className="w-full py-6 bg-orange-500 text-white rounded-[28px] font-black uppercase tracking-widest text-xs shadow-orange-glow hover:bg-orange-600 transition-all border-b-4 border-orange-700 active:border-b-0 active:translate-y-1 flex items-center justify-center gap-3 group"
          >
            Create My Account <ArrowRight size={18} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </AuthContainer>
  );
};

const ForgotPasswordPage = ({ onNavigate }: { onNavigate: (view: any) => void }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <AuthContainer title="Reset Password" subtitle="We'll send secure reset instructions to your inbox.">
      <div className="space-y-8">
        <div className="space-y-2 group">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 transition-colors group-hover:text-orange-500">Email Address</label>
          <div className={`relative transition-all duration-300 ${isFocused ? 'scale-[1.02]' : ''}`}>
            <Mail className={`absolute left-5 top-1/2 -translate-y-1/2 transition-colors ${isFocused ? 'text-orange-500' : 'text-gray-400'}`} size={20} />
            <input 
              type="text" 
              placeholder="name@example.com" 
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className="w-full pl-14 pr-5 py-5 bg-white border-2 border-gray-100 rounded-[28px] text-sm font-bold focus:border-orange-500 shadow-sm focus:shadow-orange-glow outline-none transition-all placeholder:text-gray-300"
            />
          </div>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => onNavigate('login')}
            className="w-full py-6 bg-orange-500 text-white rounded-[28px] font-black uppercase tracking-widest text-xs shadow-orange-glow hover:bg-orange-600 transition-all border-b-4 border-orange-700 active:border-b-0 active:translate-y-1"
          >
            Send Secure Link
          </button>
          
          <button 
            onClick={() => onNavigate('login')}
            className="w-full flex items-center justify-center gap-3 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest hover:text-orange-500 transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to sign in
          </button>
        </div>
      </div>
    </AuthContainer>
  );
};

const OTPPage = ({ onVerify }: { onVerify: () => void }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleChange = (val: string, i: number) => {
    if (!/^\d*$/.test(val)) return;
    if (val.length > 1) return;
    const newOtp = [...otp];
    newOtp[i] = val;
    setOtp(newOtp);
    
    if (val && i < 5) {
      document.getElementById(`otp-${i + 1}`)?.focus();
    }
  };

  return (
    <AuthContainer title="Verify Account" subtitle="Enter the 6-digit code sent to your device.">
      <div className="space-y-10">
        <div className="flex justify-between gap-3">
          {otp.map((digit, i) => (
            <motion.input 
              key={i}
              id={`otp-${i}`}
              type="text"
              maxLength={1}
              value={digit}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              onChange={(e) => handleChange(e.target.value, i)}
              className="w-full aspect-square text-center text-2xl font-black bg-white border-2 border-gray-100 rounded-2xl focus:border-orange-500 focus:shadow-orange-glow outline-none transition-all text-gray-950 shadow-sm"
              onKeyDown={(e) => {
                if (e.key === 'Backspace' && !digit && i > 0) {
                  document.getElementById(`otp-${i - 1}`)?.focus();
                }
              }}
            />
          ))}
        </div>

        <div className="text-center space-y-4">
          <p className="text-sm font-bold text-gray-500">Didn't receive a code?</p>
          <button className="text-xs font-black text-orange-500 uppercase tracking-widest hover:text-orange-600 underline underline-offset-4 decoration-2">Resend Code (45s)</button>
        </div>

        <button 
          onClick={onVerify}
          className="w-full py-6 bg-orange-500 text-white rounded-[28px] font-black uppercase tracking-widest text-xs shadow-orange-glow hover:bg-orange-600 transition-all border-b-4 border-orange-700 active:border-b-0 active:translate-y-1 flex items-center justify-center gap-3 group"
        >
          Verify & Continue <ArrowRight size={18} strokeWidth={3} className="group-hover:translate-x-1 transition-transform" />
        </button>
        
        <div className="bg-orange-50 p-6 rounded-[32px] border border-orange-100 flex items-center gap-5">
          <div className="w-14 h-14 bg-orange-500 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-orange-glow">
            <Shield size={28} strokeWidth={2.5} />
          </div>
          <div>
            <p className="text-xs font-black text-gray-900 uppercase tracking-widest mb-1 leading-none">AES-256 Encryption</p>
            <p className="text-[11px] font-bold text-gray-500 leading-tight italic">Your personal data is encrypted and never shared with third parties.</p>
          </div>
        </div>
      </div>
    </AuthContainer>
  );
};



const ListingsPage = ({ onNavigate, onViewProperty }: { 
  onNavigate: (view: View) => void,
  onViewProperty: (property: Property) => void
}) => {
  const [filters, setFilters] = useState(DEFAULT_LISTING_FILTERS);
  const listings = applyListingFilters(LISTING_PROPERTIES, filters);

  const updateFilter = <K extends keyof typeof filters>(key: K, value: typeof filters[K]) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const toggleAmenity = (amenity: string) => {
    setFilters((current) => ({
      ...current,
      amenities: current.amenities.includes(amenity)
        ? current.amenities.filter((item) => item !== amenity)
        : [...current.amenities, amenity],
    }));
  };

  return (
    <div className="pt-32 pb-20 bg-[#F8FAFC]">
      {/* Search Bar Strip */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-12">
        <div className="bg-white p-2 rounded-3xl shadow-sleek border border-gray-100 flex flex-col lg:flex-row gap-2">
          <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-2">
            <label className="px-6 py-3 border-r border-gray-100 last:border-0 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer">
              <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Search</span>
              <input
                value={filters.query}
                onChange={(event) => updateFilter('query', event.target.value)}
                placeholder="Area or property"
                className="w-full bg-transparent text-sm font-bold text-gray-900 outline-none placeholder:text-gray-400"
              />
            </label>
            <div className="px-6 py-3 border-r border-gray-100 last:border-0 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer">
              <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Max Budget</span>
              <p className="text-sm font-bold text-gray-900">{formatNaira(filters.maxBudget)}</p>
            </div>
            <div className="px-6 py-3 border-r border-gray-100 last:border-0 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer">
              <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Bedrooms</span>
              <p className="text-sm font-bold text-gray-900">{filters.bedrooms === 'any' ? 'Any' : filters.bedrooms}</p>
            </div>
            <div className="px-6 py-3 last:border-0 hover:bg-gray-50 rounded-2xl transition-colors cursor-pointer">
              <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Type</span>
              <p className="text-sm font-bold text-gray-900">Flat</p>
            </div>
          </div>
          <button className="bg-orange-500 text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-orange-600 shadow-orange-glow transition-all flex items-center justify-center gap-2">
            <Search size={18} strokeWidth={3} /> Search
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-72 space-y-10 sticky top-32 h-fit">
            <div>
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-[0.2em] mb-6">Price Range</h3>
              <div className="space-y-4">
                <input
                  type="range"
                  min={500000}
                  max={20000000}
                  step={500000}
                  value={filters.maxBudget}
                  onChange={(event) => updateFilter('maxBudget', Number(event.target.value))}
                  className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-orange-500"
                />
                <div className="flex justify-between text-xs font-bold text-gray-500">
                  <span>₦500k</span>
                  <span>{formatNaira(filters.maxBudget)}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-[0.2em] mb-6">Bedrooms</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Any', value: 'any' },
                  { label: 'Studio', value: 'studio' },
                  { label: '1', value: '1' },
                  { label: '2', value: '2' },
                  { label: '3', value: '3' },
                  { label: '4+', value: '4+' },
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => updateFilter('bedrooms', option.value as BedroomFilter)}
                    className={`px-4 py-2 border rounded-xl text-xs font-bold transition-all ${
                      filters.bedrooms === option.value
                        ? 'border-orange-500 text-orange-500 bg-orange-50'
                        : 'border-gray-200 hover:border-orange-500 hover:text-orange-500'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-[0.2em] mb-6">Property Status</h3>
              <label className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={filters.verifiedOnly}
                  onChange={(event) => updateFilter('verifiedOnly', event.target.checked)}
                  className="w-6 h-6 rounded-lg border-2 border-gray-200 accent-orange-500 cursor-pointer"
                />
                <span className="text-sm font-bold text-gray-600">Verified Only</span>
              </label>
            </div>

            <div>
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-[0.2em] mb-6">Amenities</h3>
              <div className="space-y-4">
                {['Power Supply', 'Water', 'Furnished', 'Security'].map(amen => (
                  <label key={amen} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={filters.amenities.includes(amen)}
                      onChange={() => toggleAmenity(amen)}
                      className="w-6 h-6 rounded-lg border-2 border-gray-200 accent-orange-500 cursor-pointer"
                    />
                    <span className="text-sm font-bold text-gray-600">{amen}</span>
                  </label>
                ))}
              </div>
            </div>

            <button
              onClick={() => setFilters(DEFAULT_LISTING_FILTERS)}
              className="w-full py-4 text-xs font-black text-gray-400 uppercase tracking-widest hover:text-orange-500 transition-colors"
            >
              Reset All Filters
            </button>
          </aside>

          {/* Listings Content */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-lg font-black text-gray-900">{listings.length} Homes Found <span className="text-gray-400 font-medium">in Abuja</span></h2>
              <div className="flex items-center gap-4">
                <select
                  value={filters.sort}
                  onChange={(event) => updateFilter('sort', event.target.value as ListingSort)}
                  className="bg-transparent border-none text-sm font-bold text-gray-600 cursor-pointer outline-none"
                >
                  <option value="latest">Latest First</option>
                  <option value="price-asc">Lowest Price</option>
                  <option value="price-desc">Highest Price</option>
                  <option value="verified">Verified First</option>
                </select>
                <div className="flex p-1 bg-white rounded-xl border border-gray-100 shadow-sm">
                   <div className="p-2 bg-orange-50 text-orange-500 rounded-lg"><TrendingUp size={16} /></div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {listings.map((prop) => (
                <motion.div 
                  key={prop.id} 
                  whileHover={{ y: -8 }}
                  className="bg-white rounded-[32px] overflow-hidden shadow-sleek border border-gray-100 group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img src={prop.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt={prop.title} />
                    <button className="absolute top-6 left-6 p-2.5 bg-white/90 backdrop-blur-md rounded-full shadow-lg text-gray-400 hover:text-red-500 transition-colors">
                      <Star size={20} />
                    </button>
                    {prop.verified && (
                      <div className="absolute top-6 right-6">
                        <div className="bg-green-500 text-white flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black tracking-widest border border-white/20">
                          <CheckCircle2 size={12} strokeWidth={3} /> VERIFIED
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-2xl font-black text-orange-500">{prop.price}<span className="text-xs text-gray-400 font-bold tracking-normal"> / year</span></span>
                      <div className="flex items-center gap-1 text-[10px] text-gray-400 font-bold bg-gray-50 px-2 py-1 rounded-lg">
                        <Clock size={10} /> 2 hrs ago
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-gray-900 mb-2 truncate tracking-tight">{prop.title}</h3>
                    <div className="flex items-center gap-2 text-gray-400 text-sm font-semibold mb-6">
                      <MapPin size={16} /> {prop.location}
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-8 text-[10px] font-black text-gray-500 uppercase tracking-widest text-center">
                      <div className="bg-gray-50 py-3 rounded-2xl flex flex-col items-center gap-1">
                        <div className="text-orange-500"><HomeIcon size={14} /></div>
                        {prop.beds} Bed
                      </div>
                      <div className="bg-gray-50 py-3 rounded-2xl flex flex-col items-center gap-1">
                        <div className="text-orange-500"><ShieldCheck size={14} /></div>
                        {prop.baths ?? 2} Bath
                      </div>
                      <div className="bg-gray-50 py-3 rounded-2xl flex flex-col items-center gap-1">
                        <div className="text-orange-500"><Star size={14} /></div>
                        Parking
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                      <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Move-in</p>
                        <p className="text-sm font-black text-gray-900">{formatNaira(computeMoveInCosts(prop.price).total)}</p>
                      </div>
                      <button 
                        onClick={() => onViewProperty(prop)}
                        className="bg-gray-900 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-orange-500 transition-colors shadow-lg"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-16 flex items-center justify-center gap-4">
              <button className="p-4 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-orange-500 transition-colors shadow-sm">
                <ChevronRight size={20} className="rotate-180" />
              </button>
              <div className="flex gap-2">
                {[1, 2, 3, 4].map(num => (
                  <button key={num} className={`w-12 h-12 rounded-2xl font-black text-sm flex items-center justify-center transition-all ${num === 1 ? 'bg-orange-500 text-white shadow-orange-glow' : 'bg-white text-gray-400 border border-gray-100 hover:border-orange-500 shadow-sm'}`}>
                    {num}
                  </button>
                ))}
              </div>
              <button className="p-4 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-orange-500 transition-colors shadow-sm">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


const HeroScroll = ({ onNavigate }: { onNavigate: (view: 'home' | 'areas' | 'listings' | 'agents' | 'how-it-works' | 'property-details' | 'login' | 'signup' | 'forgot-password' | 'otp' | 'agent-dashboard') => void }) => {
  return (
    <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-orange-50 border border-orange-100 rounded-full text-orange-600 text-xs font-black mb-8">
                <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></span>
                <span className="uppercase tracking-widest">New: Verified Apartments in Wuse 2</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tight">
                Find <span className="text-orange-500">Verified</span> Rental Homes in Abuja.
              </h1>
              <p className="text-lg text-gray-500 mb-12 max-w-lg leading-relaxed">
                Search trusted listings, compare total move-in costs, avoid fake agents, and schedule inspections with peace of mind.
              </p>

              {/* Search Bar Segmented */}
              <div className="bg-white p-2 rounded-3xl shadow-sleek border border-gray-100 flex flex-col md:flex-row gap-2 max-w-2xl mb-10">
                <div className="flex-1 px-6 py-3 border-r border-gray-100 last:border-0">
                  <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Location</span>
                  <p className="text-sm font-bold text-gray-900">Maitama, Abuja</p>
                </div>
                <div className="flex-1 px-6 py-3 border-r border-gray-100 last:border-0">
                  <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Budget (Max)</span>
                  <p className="text-sm font-bold text-gray-900">₦4,500,000</p>
                </div>
                <div className="flex-1 px-6 py-3 last:border-0">
                  <span className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Bedrooms</span>
                  <p className="text-sm font-bold text-gray-900">3 Bedroom Flat</p>
                </div>
                <button 
                  onClick={() => onNavigate('listings')}
                  className="bg-orange-500 text-white p-4 rounded-2xl flex items-center justify-center hover:bg-orange-600 shadow-orange-glow transition-all"
                >
                  <Search size={24} strokeWidth={3} />
                </button>
              </div>

              <div className="flex items-center gap-4 mt-8">
                <span className="text-sm font-bold text-gray-400">Popular:</span>
                {['Jabi', 'Garki', 'Asokoro'].map(area => (
                  <span 
                    key={area} 
                    onClick={() => onNavigate('areas')}
                    className="px-4 py-1.5 bg-white rounded-xl text-xs font-bold shadow-sm border border-gray-100 cursor-pointer hover:border-orange-200 transition-colors"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex items-center justify-center p-8"
          >
            <div className="absolute w-full h-[85%] bg-orange-500/5 rounded-[48px] -rotate-3 -z-10"></div>
            <div className="relative w-full h-[540px] bg-gray-200 rounded-[40px] overflow-hidden shadow-2xl border-4 border-white group">
              <img src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Modern Abuja Duplex" />
              
              {/* Floating Card UI */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-md px-8 py-5 rounded-3xl shadow-2xl flex justify-between items-center">
                <div>
                  <p className="text-orange-500 font-extrabold text-2xl">₦2,500,000<span className="text-xs text-gray-500 font-normal"> / year</span></p>
                  <p className="text-xs font-black text-gray-700 uppercase tracking-widest mt-1">2 Bedroom Flat - Wuse 2</p>
                </div>
                <div className="flex items-center gap-1.5 bg-green-500/10 text-green-600 px-4 py-2 rounded-full text-[10px] font-black tracking-widest border border-green-500/20">
                  <CheckCircle2 size={12} strokeWidth={3} />
                  VERIFIED
                </div>
              </div>
            </div>
            
            {/* Decor Circles */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-orange-600/5 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const StatsBar = () => {
  const stats = [
    { label: 'Verified Listings', value: '500+' },
    { label: 'Happy Renters', value: '1,200+' },
    { label: 'Scam-Free Record', value: '95%' },
    { label: 'Fast Approvals', value: '24hr' },
  ];

  return (
    <div className="bg-white border-y border-gray-100 py-12">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex flex-wrap gap-12 lg:gap-16">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-3xl font-black text-gray-900">{stat.value}</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
        
        <div className="flex items-center gap-6 bg-orange-50/50 p-4 rounded-3xl border border-orange-100">
           <div className="flex -space-x-3">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden shadow-sm">
                  <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                </div>
              ))}
              <div className="w-10 h-10 rounded-full border-2 border-white bg-orange-500 flex items-center justify-center text-[10px] text-white font-black shadow-sm">
                +80
              </div>
           </div>
           <p className="text-sm font-bold leading-tight">
             Join thousands moving <br />
             <span className="text-orange-500">stress-free in Abuja.</span>
           </p>
        </div>
      </div>
    </div>
  );
};

const PopularAreas = ({ onNavigate }: { onNavigate: (view: 'home' | 'areas' | 'listings' | 'agents' | 'how-it-works' | 'property-details' | 'login' | 'signup' | 'forgot-password' | 'otp' | 'agent-dashboard') => void }) => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Popular Abuja Areas<span className="text-orange-500">.</span></h2>
            <p className="text-gray-500 max-w-xl font-medium">Explore neighborhoods that fit your lifestyle and budget in the Federal Capital Territory.</p>
          </div>
          <button 
            onClick={() => onNavigate('areas')}
            className="hidden md:flex items-center gap-2 text-orange-500 font-bold hover:gap-3 transition-all"
          >
            See All Areas <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {AREAS.map((area, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              onClick={() => onNavigate('areas')}
              className="group relative h-80 rounded-[32px] overflow-hidden cursor-pointer shadow-sleek"
            >
              <img src={area.image} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={area.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-2xl font-black text-white mb-1 tracking-tight">{area.name}</h3>
                <div className="flex items-center justify-between text-white/70 font-bold text-xs uppercase tracking-widest">
                  <span>Avg. Rent: {area.avgRent}</span>
                  <span>{area.listings} Listings</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FeaturedProperties = ({ onViewProperty }: { onViewProperty: (property: Property) => void }) => {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">Featured Properties<span className="text-orange-500">.</span></h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium">Hand-picked premium listings in the most sought-after Abuja locations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {FEATURED_PROPERTIES.map((prop) => (
            <div key={prop.id} className="bg-white rounded-[32px] overflow-hidden shadow-sleek border border-gray-100 hover:shadow-2xl transition-all group">
              <div className="relative h-72 overflow-hidden">
                <img src={prop.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={prop.title} />
                <div className="absolute top-6 left-6">
                  <div className="px-4 py-1.5 bg-white/95 backdrop-blur-md text-gray-900 text-xs font-black rounded-full shadow-sm tracking-widest uppercase">
                    {prop.beds} Bedrooms
                  </div>
                </div>
                {prop.verified && (
                  <div className="absolute top-6 right-6">
                    <div className="bg-green-500 text-white p-2.5 rounded-full shadow-lg border-4 border-white/20">
                      <ShieldCheck size={20} />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-green-600 font-black text-[10px] uppercase tracking-[0.2em] mb-3">
                  <CheckCircle2 size={14} strokeWidth={3} /> Verified Listing
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-2 truncate tracking-tight">{prop.title}</h3>
                <div className="flex items-center gap-2 text-gray-400 text-sm font-semibold mb-6">
                  <MapPin size={16} /> {prop.location}
                </div>
                <div className="flex items-center justify-between border-t border-gray-50 pt-6">
                  <div>
                    <span className="block text-2xl font-black text-orange-500">{prop.price}</span>
                    <span className="text-[10px] text-gray-400 font-black tracking-[0.2em] uppercase">PER ANNUM</span>
                  </div>
                  <button 
                    onClick={() => onViewProperty(prop)}
                    className="bg-gray-900 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-orange-500 transition-colors shadow-lg"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const steps = [
    { title: 'Verified Listings', desc: 'Every home is manually inspected. No fake houses, no fake agents.', icon: <CheckCircle2 size={32} strokeWidth={3} /> },
    { title: 'Transparent Costs', desc: 'See rent, legal, agency, and caution fees upfront. No hidden charges.', icon: <TrendingUp size={32} strokeWidth={3} /> },
    { title: 'Safe Inspections', desc: 'Book secure visits with verified real estate partners.', icon: <ShieldCheck size={32} strokeWidth={3} /> },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          {steps.map((step, idx) => (
            <div key={idx} className="text-center px-4 group">
              <div className="w-20 h-20 bg-[#FFF7ED] text-orange-500 rounded-[28px] flex items-center justify-center mx-auto mb-8 shadow-sm transition-transform group-hover:rotate-12">
                {step.icon}
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4 tracking-tight">{step.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowItWorks = () => {
  const steps = [
    { num: '01', title: 'Search House', desc: 'Filter by location, budget, and type.' },
    { num: '02', title: 'Compare Prices', desc: 'Review total move-in breakdowns.' },
    { num: '03', title: 'Book Inspection', desc: 'Visit the home at your convenience.' },
    { num: '04', title: 'Move In', desc: 'Secure payment and keys ready.' },
  ];

  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-20 tracking-tight">Simple Steps to Your New Home<span className="text-orange-500">.</span></h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[32px] shadow-sleek border border-gray-100 hover:scale-[1.02] transition-all group">
              <span className="text-6xl font-black text-orange-500/10 block mb-6 transition-colors group-hover:text-orange-500/20 tracking-tighter">{step.num}</span>
              <h3 className="text-xl font-black text-gray-900 mb-4 tracking-tight">{step.title}</h3>
              <p className="text-gray-500 font-medium text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: 'Emeka Obi', text: 'I found my Lugbe apartment in 3 days. No fake agent stress!', area: 'Lugbe' },
    { name: 'Sarah Ahmed', text: 'Finally a real Abuja rental platform. The verification makes a difference.', area: 'Wuse 2' },
    { name: 'David Yusuf', text: 'Saved me from fake agents. Highly recommended for Abuja residents.', area: 'Garki' },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-16 text-center">Loved by Abuja Renters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-3xl relative">
              <div className="absolute top-8 left-8 text-orange-200">
                <Star size={48} fill="currentColor" />
              </div>
              <div className="relative">
                <p className="text-lg text-gray-700 italic mb-8">"{rev.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 font-bold">
                    {rev.name[0]}
                  </div>
                  <div>
                    <span className="block font-bold text-gray-900">{rev.name}</span>
                    <span className="text-sm text-gray-400">{rev.area}, Abuja</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = ({ onNavigate }: { onNavigate: (view: 'home' | 'areas' | 'listings' | 'agents' | 'how-it-works' | 'property-details' | 'login' | 'signup' | 'forgot-password' | 'otp' | 'agent-dashboard') => void }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-24">
      <div className="bg-gray-900 rounded-[40px] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tight leading-[1.1]">Ready to find your <br className="hidden md:block" /><span className="text-orange-500">next home?</span></h2>
          <p className="text-lg text-gray-400 mb-12 max-w-xl mx-auto font-medium">
            Join thousands of others who found their perfect living space in Abuja with zero stress.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={() => onNavigate('listings')}
              className="w-full sm:w-auto bg-orange-500 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest shadow-orange-glow hover:bg-orange-600 transition-all flex items-center justify-center gap-3"
            >
              Browse Listings <Search size={20} strokeWidth={3} />
            </button>
            <button 
              onClick={() => onNavigate('agents')}
              className="w-full sm:w-auto border-2 border-white/20 text-white px-10 py-5 rounded-full font-black uppercase tracking-widest hover:bg-white/10 transition-all"
            >
              Become an Agent
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = ({ onNavigate }: { onNavigate: (view: 'home' | 'areas' | 'listings' | 'agents' | 'how-it-works' | 'property-details' | 'login' | 'signup' | 'forgot-password' | 'otp' | 'agent-dashboard') => void }) => {
  return (
    <footer className="bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-8 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center text-white">
                <Building2 size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight">RentWithMe</span>
            </div>
            <p className="text-gray-400 leading-relaxed mb-8">
              The #1 trusted rental platform for verified listings in Abuja. Moving made easy.
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="#" className="hover:text-orange-500 transition-colors"><Users size={20} /></a>
              <a href="#" className="hover:text-orange-500 transition-colors"><Landmark size={20} /></a>
              <a href="#" className="hover:text-orange-500 transition-colors"><Phone size={20} /></a>
            </div>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-orange-500 mb-8">Platform</h4>
            <ul className="space-y-4 text-gray-400">
              <li><button onClick={() => onNavigate('listings')} className="hover:text-white transition-colors">Listings</button></li>
              <li><button onClick={() => onNavigate('areas')} className="hover:text-white transition-colors">Areas</button></li>
              <li><button onClick={() => onNavigate('agents')} className="hover:text-white transition-colors">For Agents</button></li>
              <li><button onClick={() => onNavigate('how-it-works')} className="hover:text-white transition-colors">How it Works</button></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-orange-500 mb-8">Company</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-orange-500 mb-8">Office</h4>
            <p className="text-gray-400 leading-relaxed">
              RentWithMe HQ<br />
              Central Business District<br />
              Abuja, Nigeria
            </p>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} RentWithMe. All rights reserved. Built with love for Abuja.
        </div>
      </div>
    </footer>
  );
};

const MobileBottomNav = ({ activeView, onNavigate }: NavbarProps) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-gray-100 px-6 py-4 flex items-center justify-between shadow-2xl">
      <button 
        onClick={() => onNavigate('home')} 
        className={`flex flex-col items-center gap-1 ${activeView === 'home' ? 'text-orange-500' : 'text-gray-400'}`}
      >
        <HomeIcon size={24} strokeWidth={activeView === 'home' ? 3 : 2} />
        <span className="text-[10px] font-black uppercase tracking-tighter">Home</span>
      </button>
      <button 
        onClick={() => onNavigate('listings')} 
        className={`flex flex-col items-center gap-1 ${activeView === 'listings' ? 'text-orange-500' : 'text-gray-400'}`}
      >
        <Search size={24} strokeWidth={activeView === 'listings' ? 3 : 2} />
        <span className="text-[10px] font-black uppercase tracking-tighter">Search</span>
      </button>
      <button 
        className="flex flex-col items-center gap-1 text-gray-400"
      >
        <Heart size={24} />
        <span className="text-[10px] font-black uppercase tracking-tighter">Saved</span>
      </button>
      <button 
        onClick={() => onNavigate('areas')} 
        className={`flex flex-col items-center gap-1 ${activeView === 'areas' ? 'text-orange-500' : 'text-gray-400'}`}
      >
        <LayoutGrid size={24} strokeWidth={activeView === 'areas' ? 3 : 2} />
        <span className="text-[10px] font-black uppercase tracking-tighter">Areas</span>
      </button>
      <button 
        className="flex flex-col items-center gap-1 text-gray-400"
      >
        <User size={24} />
        <span className="text-[10px] font-black uppercase tracking-tighter">Profile</span>
      </button>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState<View>('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [pendingSignupRole, setPendingSignupRole] = useState<'tenant' | 'agent'>('tenant');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view, selectedProperty]);

  const handleViewProperty = (property: Property) => {
    setSelectedProperty(property);
    setView('property-details');
  };

  const navigate = (nextView: View) => {
    if (nextView === 'agent-dashboard' && !canAccessDashboard(session)) {
      setSelectedProperty(null);
      setView('login');
      return;
    }

    if (nextView === 'tenant-dashboard' && !canAccessTenantDashboard(session)) {
      setSelectedProperty(null);
      setView('login');
      return;
    }

    setSelectedProperty(null);
    setView(nextView);
  };

  const handleLogin = (role: UserRole) => {
    setSession(createAuthenticatedSession(role));
    setSelectedProperty(null);
    setView(role === 'agent' ? 'agent-dashboard' : 'tenant-dashboard');
  };

  const handleOtpVerified = () => {
    setSession(createAuthenticatedSession(pendingSignupRole));
    setSelectedProperty(null);
    setView(pendingSignupRole === 'agent' ? 'agent-dashboard' : 'tenant-dashboard');
  };

  const isAuthPage = ['login', 'signup', 'forgot-password', 'otp'].includes(view);
  const isAgentDashboard = view === 'agent-dashboard';
  const isTenantDashboard = view === 'tenant-dashboard';

  if (isAuthPage) {
    return (
      <main>
        {view === 'login' && <LoginPage onNavigate={navigate} onLogin={handleLogin} />}
        {view === 'signup' && <SignUpPage onNavigate={navigate} onBeginSignup={setPendingSignupRole} />}
        {view === 'forgot-password' && <ForgotPasswordPage onNavigate={(v) => setView(v)} />}
        {view === 'otp' && <OTPPage onVerify={handleOtpVerified} />}
      </main>
    );
  }

  if (isAgentDashboard && !canAccessDashboard(session)) {
    return (
      <main>
        <LoginPage onNavigate={navigate} onLogin={handleLogin} />
      </main>
    );
  }

  if (isTenantDashboard && !canAccessTenantDashboard(session)) {
    return (
      <main>
        <LoginPage onNavigate={navigate} onLogin={handleLogin} />
      </main>
    );
  }

  if (isAgentDashboard) {
    return (
      <main>
        <AgentDashboard onNavigate={(v) => navigate(v)} />
      </main>
    );
  }

  if (isTenantDashboard) {
    return (
      <main>
        <TenantDashboard onNavigate={(v) => navigate(v)} />
      </main>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar activeView={view} onNavigate={navigate} />
      <main className="pb-24 md:pb-0">
        {view === 'home' && (
          <>
            <HeroScroll onNavigate={navigate} />
            <StatsBar />
            <PopularAreas onNavigate={navigate} />
            <WhyChooseUs />
            <FeaturedProperties onViewProperty={handleViewProperty} />
            <HowItWorks />
            <Testimonials />
            <CTASection onNavigate={navigate} />
          </>
        )}
        {view === 'areas' && <AreasPage onNavigate={navigate} />}
        {view === 'listings' && <ListingsPage onNavigate={navigate} onViewProperty={handleViewProperty} />}
        {view === 'agents' && <ForAgentsPage onNavigate={navigate} />}
        {view === 'how-it-works' && <HowItWorksPage onNavigate={navigate} />}
        {view === 'property-details' && selectedProperty && (
          <PropertyDetailsPage property={selectedProperty} onNavigate={navigate} />
        )}
      </main>
      <MobileBottomNav activeView={view} onNavigate={navigate} />
      <Footer onNavigate={navigate} />
    </div>
  );
}





