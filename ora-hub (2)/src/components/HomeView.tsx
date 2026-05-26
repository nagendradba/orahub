import React, { useState } from 'react';
import { 
  Database, 
  BookOpen, 
  Terminal, 
  Award, 
  ShieldAlert, 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Sparkles,
  ArrowUpRight,
  TrendingUp,
  Flame,
  UserCheck,
  Linkedin,
  Mail,
  Layers,
  Activity,
  Server,
  X,
  Heart,
  Bookmark,
  Search
} from 'lucide-react';
import { LEARNING_PATHS, BLOG_ARTICLES, DBA_SCRIPTS, CERTIFICATIONS, FOUNDER_INFO } from '../data';
import heroLogo from '../assets/images/regenerated_image_1779696362450.png';

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
}

export default function HomeView({ setActiveTab, darkMode }: HomeViewProps) {
  const [selectedArticle, setSelectedArticle] = useState<any | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [hasLiked, setHasLiked] = useState<Record<string, boolean>>({});
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const handleToggleLike = (artId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const liked = !hasLiked[artId];
    setHasLiked(prev => ({ ...prev, [artId]: liked }));
    setLikes(prev => ({
      ...prev,
      [artId]: (prev[artId] ?? (BLOG_ARTICLES.find(a => a.id === artId)?.likesCount ?? 0)) + (liked ? 1 : -1)
    }));
  };

  const handleToggleBookmark = (artId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarks(prev => ({ ...prev, [artId]: !prev[artId] }));
  };

  // Helper parser for custom styled Markdown lines of DBA tutorials
  const renderArticleContent = (text: string) => {
    const parts = text.split(/(```[\s\S]*?```)/g);
    return parts.map((part, index) => {
      if (part.startsWith('```')) {
        const match = part.match(/```(\w*)\n([\s\S]*?)```/);
        const lang = match ? match[1] : '';
        const code = match ? match[2].trim() : part.replace(/```/g, '').trim();
        return (
          <div key={index} className="my-4 font-mono text-xs rounded-xl bg-[#080707] border border-redwood-900/40 overflow-hidden shadow-inner text-left max-w-full">
            <div className="flex items-center justify-between px-4 py-2 border-b border-redwood-900/30 bg-[#121111] text-[10px] text-slate-400 bg-slate-900/60">
              <span className="font-bold tracking-wider">{lang.toUpperCase() || 'CODE INTERPRETER'}</span>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(code);
                }}
                className="px-2.5 py-1 rounded bg-slate-850 hover:bg-slate-850 active:scale-95 text-xs text-white cursor-pointer font-bold transition-all border border-redwood-900/20"
              >
                Copy Execution Block
              </button>
            </div>
            <pre className="p-4 text-amber-500 overflow-x-auto whitespace-pre font-mono leading-relaxed">{code}</pre>
          </div>
        );
      }

      const lines = part.split('\n');
      return lines.map((line, lIdx) => {
        const trimmed = line.trim();
        if (trimmed.startsWith('####')) {
          return <h5 key={lIdx} className="text-sm font-extrabold text-slate-200 mt-5 mb-2 leading-relaxed">{trimmed.replace(/####/g, '').trim()}</h5>;
        }
        if (trimmed.startsWith('###')) {
          return <h4 key={lIdx} className="text-base font-extrabold text-white mt-6 mb-3 border-l-2 border-sky-400 pl-2.5 tracking-tight leading-relaxed">{trimmed.replace(/###/g, '').trim()}</h4>;
        }
        if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
          return <p key={lIdx} className="text-sm font-bold text-sky-400 my-2 leading-relaxed">{trimmed.replace(/\*\*/g, '').trim()}</p>;
        }
        if (trimmed.startsWith('-') || trimmed.startsWith('*')) {
          return (
            <li key={lIdx} className="text-xs sm:text-sm text-slate-300 list-none flex items-start gap-2.5 my-2 pl-2">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 mt-2 shrink-0 animate-pulse" />
              <span className="leading-relaxed">{trimmed.substring(1).trim()}</span>
            </li>
          );
        }
        if (trimmed === '') {
          return <div key={lIdx} className="h-2" />;
        }
        if (trimmed.includes('`')) {
          const subParts = trimmed.split(/`([^`]+)`/g);
          return (
            <p key={lIdx} className="text-xs sm:text-sm text-slate-350 leading-relaxed my-2.5">
              {subParts.map((sub, i) => i % 2 === 1 ? <code key={i} className="px-1.5 py-0.5 mx-0.5 bg-neutral-900 border border-slate-850 text-[#ffbc53] rounded font-mono text-[11px] font-semibold">{sub}</code> : sub)}
            </p>
          );
        }
        return <p key={lIdx} className="text-xs sm:text-sm text-slate-350 leading-relaxed my-2">{trimmed}</p>;
      });
    });
  };

  // Highlight stats with warm theme background pairs
  const stats = [
    { label: "Active Oracle Students", count: "14,500+", icon: UserCheck, color: "text-orared-600 dark:text-orared-500", bg: "bg-orared-100 dark:bg-orared-950/40" },
    { label: "Elite DBA Scripts", count: "7 Pro Blocks", icon: Terminal, color: "text-amberwood-500", bg: "bg-amberwood-500/10" },
    { label: "Oracle Cert Prep Guides", count: "100% Comprehensive", icon: Award, color: "text-emerald-500", bg: "bg-emerald-500/10" },
    { label: "Outage Scenarios Solved", count: "25+ Playbooks", icon: ShieldAlert, color: "text-indigo-500", bg: "bg-indigo-500/10" }
  ];

  return (
    <div className="space-y-20 py-4 animate-fade-in" id="ora-hub-home-view">
      {/* 1. HERO SECTION */}
      <section className={`relative rounded-3xl overflow-hidden border ${
        darkMode 
          ? 'bg-[#121111]/40 border-redwood-900' 
          : 'bg-[#faf8f5] border-redwood-200 shadow-sm'
      }`} id="home-hero-section">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_25%,rgba(235,16,0,0.04),transparent)] pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-orared-600/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Logo Badge in Hero */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <img 
                  src={heroLogo} 
                  alt="ORA HUB" 
                  className="w-[800px] h-[300px] max-w-full object-contain" 
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                    e.currentTarget.parentElement?.querySelector('.fallback-icon')?.classList.add('flex');
                  }}
                  referrerPolicy="no-referrer"
                />
                <div className="fallback-icon hidden w-12 h-12 rounded-xl bg-gradient-to-tr from-orared-600 to-amberwood-500 items-center justify-center text-white font-black text-sm">
                  <Database className="w-6 h-6" />
                </div>
              </div>
              <div className="inline-flex flex-col text-left">
                <span className="text-[10px] uppercase font-bold text-orared-600 dark:text-orared-500 tracking-wider">Oracle Architecture Launchpad</span>
                <span className="text-xs text-slate-400 font-mono">Autonomous • RAC • Grid • Cloud</span>
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-3xl font-black tracking-tight leading-tight">
              Master Enterprise
            </h1>
            
            <p className="text-sm sm:text-base text-slate-405 dark:text-redwood-300 max-w-xl leading-relaxed">
              Accelerate your DBA career. Access certified course pathways, 
              RAC high availability diagnostics, stand-by failover playbooks, 
              and actual severe system recovery scripts, structured for Oracle professionals.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <button 
                onClick={() => setActiveTab('roadmaps')}
                className="px-6 py-3.5 rounded-xl font-bold text-white bg-orared-600 hover:bg-orared-550 flex items-center gap-2 shadow-lg shadow-orared-600/25 transform hover:-translate-y-0.5 transition-all text-xs tracking-wider uppercase cursor-pointer"
              >
                Start Learning Paths
                <ArrowRight className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setActiveTab('scripts')}
                className={`px-6 py-3.5 rounded-xl font-bold tracking-wider uppercase border text-xs flex items-center gap-2 transition-all cursor-pointer ${
                  darkMode 
                    ? 'border-redwood-800 bg-redwood-900/40 text-redwood-200 hover:bg-redwood-900' 
                    : 'border-redwood-250 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                Explore Pro Scripts
                <Terminal className="w-4 h-4 text-orared-500" />
              </button>
            </div>
          </div>

          {/* SGA / DB Graphic */}
          <div className="lg:col-span-5 flex justify-center w-full" id="oracle-themed-diagram">
            <div className={`relative w-full max-w-[390px] aspect-square rounded-3xl p-6 flex flex-col justify-between shadow-2xl overflow-hidden border transition-all hover:shadow-orared-600/5 ${
              darkMode ? 'bg-[#100f0f] border-redwood-900' : 'bg-white border-redwood-200'
            }`}>
              {/* Decorative premium background blur */}
              <div className="absolute -top-12 -right-12 w-44 h-44 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />
              <div className="absolute -bottom-12 -left-12 w-44 h-44 bg-orared-600/10 rounded-full blur-2xl pointer-events-none" />
              
              {/* Top Bar Representation: LinkedIn Header */}
              <div className="flex items-center justify-between border-b dark:border-redwood-900 border-redwood-200 pb-3 z-10">
                <div className="flex items-center gap-2">
                  <Linkedin className="w-5 h-5 text-blue-500 fill-blue-500/10" />
                  <span className="font-mono text-[10px] font-bold text-blue-500 tracking-wider">Professional Profile</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  <span className="font-mono text-[9px] text-blue-500 uppercase font-black tracking-widest">Active Member</span>
                </div>
              </div>

              {/* Founder profile detailed preview content area */}
              <div className="my-4 flex-1 flex flex-col justify-center items-center text-center z-10 space-y-3.5">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-orared-500 rounded-2xl blur-md opacity-25 group-hover:opacity-60 transition duration-300 pointer-events-none" />
                  <img 
                    src={FOUNDER_INFO.photo} 
                    className="w-20 h-20 rounded-2xl border border-redwood-300 dark:border-redwood-800 object-cover relative z-10 shadow-lg" 
                    alt={`${FOUNDER_INFO.name} LinkedIn Profile Portrait`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 z-20 bg-blue-600 text-white rounded-full p-1 border-2 dark:border-neutral-900 border-white">
                    <Linkedin className="w-2.5 h-2.5 fill-current" />
                  </div>
                </div>

                <div className="space-y-0.5">
                  <h4 className={`text-base font-black tracking-tight flex items-center justify-center gap-1.5 ${darkMode ? 'text-white' : 'text-slate-950 text-slate-900'}`}>
                    {FOUNDER_INFO.name}
                    <svg className="w-4 h-4 text-blue-550 fill-blue-500 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </h4>
                  <p className="font-mono text-[10.5px] font-bold text-orared-500 uppercase tracking-widest">{FOUNDER_INFO.role}</p>
                  <p className="text-[11px] text-slate-400 max-w-sm px-2 mt-1 leading-snug">
                    Oracle & HA Solutions Expert | RAC, Data Guard, Exadata Cloud & Disaster Recovery Specialist.
                  </p>
                </div>

                {/* Professional Metrics row */}
                <div className="grid grid-cols-3 gap-2 w-full pt-1">
                  <div className={`p-2 rounded-xl border flex flex-col justify-center text-center ${
                    darkMode ? 'border-redwood-900 bg-neutral-950/40' : 'border-redwood-200 bg-slate-50'
                  }`}>
                    <span className="font-black text-[14px] text-blue-500">10+ Yrs</span>
                    <span className="text-[8px] uppercase tracking-wide text-slate-400 font-mono">DBA Experience</span>
                  </div>
                  <div className={`p-2 rounded-xl border flex flex-col justify-center text-center ${
                    darkMode ? 'border-redwood-900 bg-neutral-950/40' : 'border-redwood-200 bg-slate-50'
                  }`}>
                    <span className="font-black text-[14px] text-orared-500">OCP / OCI</span>
                    <span className="text-[8px] uppercase tracking-wide text-slate-400 font-mono">Certifications</span>
                  </div>
                  <div className={`p-2 rounded-xl border flex flex-col justify-center text-center ${
                    darkMode ? 'border-redwood-900 bg-neutral-950/40' : 'border-redwood-200 bg-slate-50'
                  }`}>
                    <span className="font-black text-[14px] text-blue-500">500+</span>
                    <span className="text-[8px] uppercase tracking-wide text-slate-400 font-mono">Connections</span>
                  </div>
                </div>
              </div>

              {/* Bottom connect button trigger */}
              <div className="border-t dark:border-redwood-900 border-redwood-200 pt-3 flex items-center justify-center z-10 w-full">
                <a 
                  href={FOUNDER_INFO.linkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 rounded-xl text-center font-bold text-xs bg-[#0077b5] hover:bg-[#006297] text-white flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10 active:scale-[0.98] transform transition-all cursor-pointer"
                >
                  <Linkedin className="w-4 h-4 fill-white text-transparent" />
                  Connect with me on LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="stats-section">
        {stats.map((st, i) => (
          <div 
            key={i}
            className={`p-6 rounded-2xl border flex items-center gap-4 transition-all duration-300 hover:scale-[1.02] ${
              darkMode 
                ? 'bg-[#181615] border-redwood-800 hover:border-redwood-500/25 shadow-xl shadow-black/30 text-[#f5f1ea]' 
                : 'bg-white border-redwood-200 shadow-sm hover:shadow-md text-slate-900'
            }`}
          >
            <div className={`p-3 rounded-xl ${st.bg} ${st.color}`}>
              <st.icon className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-2xl font-black tracking-tight block dark:text-sky-400 text-indigo-700">{st.count}</span>
              <span className="text-[11px] dark:text-sky-200/60 text-slate-500 font-bold block">{st.label}</span>
            </div>
          </div>
        ))}
      </section>

      {/* 3. FOUNDER FEATURE WELCOME BANNER (PROMINENT PORTRAIT DISPLAY) */}
      <section className={`p-6 sm:p-10 rounded-3xl border text-left overflow-hidden relative ${
        darkMode ? 'bg-[#121111] border-redwood-900' : 'bg-white border-redwood-200 shadow-md'
      }`} id="home-founder-spotlight">
        <div className="absolute right-0 bottom-0 w-96 h-96 bg-orared-600/5 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-11 gap-8 items-center">
          
          {/* Portrait Photo of Nagendrababu Guda */}
          <div className="lg:col-span-3 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-orared-500 to-amberwood-500 rounded-2xl blur opacity-30 group-hover:opacity-75 transition duration-500 animate-pulse" />
              <img 
                src={FOUNDER_INFO.photo} 
                className="w-52 h-52 rounded-2xl border border-redwood-300 dark:border-redwood-800 object-cover relative z-10 shadow-xl" 
                alt="Nagendrababu Guda Founder Profile"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Letter from the founder */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-orared-500">
              <Activity className="w-4 h-4 text-orared-500" />
              THE ARCHITECT'S WORKBENCH
            </div>
            <h2 className="text-xl sm:text-2xl font-black">Welcome to ORA HUB</h2>
            <p className="text-slate-400 text-xs mt-0.5 font-semibold font-mono">Message from {FOUNDER_INFO.name} — Founder & Advisor</p>
            
            <p className="text-xs sm:text-sm text-[#8c8276] dark:text-redwood-350 leading-relaxed font-semibold italic">
              "{FOUNDER_INFO.mission}"
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <button 
                onClick={() => setActiveTab('about')}
                className="px-5 py-2.5 rounded-lg bg-orared-600 hover:bg-orared-500 text-white font-bold text-xs transition-transform transform active:scale-95 cursor-pointer"
              >
                Read Founder's Journey
              </button>
              <a 
                href={FOUNDER_INFO.linkedIn}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg bg-[#252322] hover:bg-[#34312f] border border-redwood-850 text-white font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Linkedin className="w-4 h-4 text-blue-400" /> Connection on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LEARNING PATHS ROADMAP PREVIEW */}
      <section className="space-y-8 text-left" id="roadmap-preview-section">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">Structured DBA Roadmaps</h2>
            <p className="text-slate-450 text-xs mt-1">Zero-to-Hero Oracle curriculum mapped with extreme technical precision.</p>
          </div>
          <button 
            onClick={() => setActiveTab('roadmaps')}
            className="text-xs font-bold text-orared-600 dark:text-orared-500 hover:underline flex items-center gap-1 group whitespace-nowrap"
          >
            View All Roadmaps
            <ArrowRight className="w-4 h-4 ml-0.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEARNING_PATHS.map((path) => (
            <div 
              key={path.id}
              className={`p-6 rounded-2xl border flex flex-col justify-between relative group hover:-translate-y-1 transition-all duration-300 ${
                darkMode 
                  ? 'bg-[#121111] border-redwood-900 hover:border-[#3a3532]' 
                  : 'bg-white border-redwood-200 hover:shadow-lg hover:shadow-redwood-500/5'
              }`}
            >
              <div className="space-y-4 text-left">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-orared-500 border border-orared-200 dark:border-redwood-800 bg-orared-500/5">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                      path.difficulty === 'Beginner' ? 'bg-emerald-555/10 text-emerald-500' :
                      path.difficulty === 'Intermediate' ? 'bg-amberwood-500/10 text-amberwood-600' :
                      path.difficulty === 'Advanced' ? 'bg-orared-500/10 text-orared-500' :
                      'bg-purple-550/10 text-purple-400'
                    }`}>
                      {path.difficulty}
                    </span>
                    <span className="text-slate-500 font-mono text-xs">{path.duration}</span>
                  </div>
                  <h3 className="font-extrabold text-sm line-clamp-1">{path.title}</h3>
                  <p className="text-xs text-slate-450 mt-1.5 leading-relaxed line-clamp-2">{path.description}</p>
                </div>
              </div>

              <div className="border-t dark:border-[#222120] border-redwood-200 mt-5 pt-3 flex items-center justify-between text-xs font-semibold">
                <span className="text-slate-500">{path.modulesCount} Core Modules</span>
                <button 
                  onClick={() => setActiveTab('roadmaps')}
                  className="text-orared-600 dark:text-orared-500 group-hover:underline flex items-center gap-0.5 font-bold"
                >
                  Configure Path
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FEATURED REAL-TIME DBA SCRIPTS */}
      <section className="space-y-8 text-left" id="scripts-preview-section">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">Popular Oracle DBA Scripts</h2>
            <p className="text-slate-450 text-xs mt-1">Copy and run production-grade analytical diagnostic queries safely.</p>
          </div>
          <button 
            onClick={() => setActiveTab('scripts')}
            className="text-xs font-bold text-orared-600 dark:text-orared-500 hover:underline flex items-center gap-1 group whitespace-nowrap"
          >
            Visit Entire Scripts Library
            <ArrowRight className="w-4 h-4 ml-0.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {DBA_SCRIPTS.slice(0, 2).map((scr) => (
            <div 
              key={scr.id}
              className={`p-6 rounded-2xl border text-left overflow-hidden relative group hover:scale-[1.01] transition-all duration-300 ${
                darkMode 
                  ? 'bg-[#121111] border-redwood-900 hover:border-[#383330]' 
                  : 'bg-white border-redwood-200 hover:shadow-lg'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orared-500/10 text-orared-600 dark:text-orared-400 border border-orared-500/20 font-bold uppercase tracking-wide">
                    {scr.category}
                  </span>
                  <h3 className="font-extrabold text-sm sm:text-base mt-2">{scr.title}</h3>
                </div>
                <div className="flex items-center gap-1 text-slate-500 text-xs font-bold font-mono">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{scr.downloadsCount} uses</span>
                </div>
              </div>

              <p className="text-xs text-slate-405 mb-4 line-clamp-2">{scr.description}</p>

              {/* Minified code visualization */}
              <div className="p-3.5 rounded-lg bg-[#0e0d0d] border border-redwood-900 font-mono text-[10px] text-[#e0983a] overflow-hidden line-clamp-4 max-h-24 select-none">
                {scr.code}
              </div>

              <div className="flex justify-between items-center mt-4 pt-3 border-t dark:border-[#201f1f] border-redwood-200">
                <div className="flex gap-1.5 overflow-hidden">
                  {scr.tags.slice(0, 3).map((tg, i) => (
                    <span key={i} className="text-[9px] font-semibold font-mono tracking-wide bg-slate-500/5 text-slate-450 px-2 py-0.5 rounded">#{tg}</span>
                  ))}
                </div>
                <button 
                  onClick={() => setActiveTab('scripts')}
                  className="text-xs font-bold text-orared-600 dark:text-orared-500 flex items-center gap-1 hover:underline"
                >
                  View Full Assembly
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. LATEST EXPERT TUTORIALS */}
      <section className="space-y-8 text-left" id="blog-preview-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight font-sans text-gray-900">Latest Expert Tutorials</h2>
            <p className="text-slate-450 text-xs mt-1">Written by veteran database architects explaining mission-critical production errors.</p>
          </div>
        </div>

        {/* Categories Tabs & Live Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-2 border-y dark:border-redwood-900/40 border-slate-200/60">
          <div className="flex flex-wrap gap-2 animate-fade-in-delayed">
            {["All", "Oracle DBA", "Oracle SQL", "PL/SQL", "RAC", "Data Guard", "GoldenGate", "Performance Tuning", "Linux for DBAs", "Shell Scripting", "OCI Cloud", "Real-time Production Issues"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 text-xs font-bold rounded-full transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-orared-600 text-white shadow-md shadow-orared-600/20'
                    : darkMode
                      ? 'bg-slate-900 border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white'
                      : 'bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search active tutorials..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-9 pr-4 py-2 text-xs rounded-xl border outline-none transition-all ${
                darkMode
                  ? 'bg-neutral-900/60 border-slate-850 text-white focus:border-orared-600/60'
                  : 'bg-white border-slate-200 text-slate-800 focus:border-orared-600/40'
              }`}
            />
          </div>
        </div>

        {/* Grouped Tutorials Grid */}
        <div className="space-y-12">
          {["Oracle DBA", "Oracle SQL", "PL/SQL", "RAC", "Data Guard", "GoldenGate", "Performance Tuning", "Linux for DBAs", "Shell Scripting", "OCI Cloud", "Real-time Production Issues"].map((category) => {
            if (selectedCategory !== "All" && selectedCategory !== category) return null;

            const articlesInCategory = BLOG_ARTICLES.filter((art) => {
              const matchesCategory = art.category === category;
              const matchesSearch = searchQuery.trim() === "" || 
                art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                (art.tags && art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
              return matchesCategory && matchesSearch;
            });

            if (articlesInCategory.length === 0) return null;

            return (
              <div key={category} className="space-y-5">
                <div className="flex items-center gap-3 border-b pb-2 dark:border-redwood-900/50 border-slate-200">
                  <h3 className="text-xs font-black tracking-widest uppercase text-orared-600 dark:text-orared-450">
                    {category}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">({articlesInCategory.length} {articlesInCategory.length === 1 ? 'Tutorial' : 'Tutorials'})</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {articlesInCategory.map((art) => {
                    const isBookmarked = bookmarks[art.id] || false;
                    const totalLikes = likes[art.id] ?? art.likesCount;
                    const isLiked = hasLiked[art.id] || false;

                    return (
                      <div 
                        key={art.id}
                        onClick={() => setSelectedArticle(art)}
                        className={`rounded-3xl border overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5 hover:shadow-xl ${
                          darkMode 
                            ? 'bg-[#121111] border-redwood-900 hover:border-orared-600/40' 
                            : 'bg-white border-redwood-200 hover:border-orared-500/30 shadow-sm'
                        }`}
                      >
                        <div className="p-6 text-left space-y-4 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] uppercase font-mono tracking-wider bg-orared-500/5 text-orared-600 dark:text-orared-450 font-bold px-2 py-1 rounded">
                              {art.category}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">{art.readTime}</span>
                          </div>
                          <div>
                            <h3 className="font-extrabold text-sm sm:text-base group-hover:text-orared-600 transition-colors line-clamp-2 leading-snug">
                              {art.title}
                            </h3>
                            <p className="text-xs text-slate-450 mt-2 line-clamp-3 leading-relaxed">
                              {art.summary}
                            </p>
                          </div>
                        </div>

                        <div className="p-4 bg-slate-100/10 dark:bg-slate-950/20 border-t dark:border-redwood-900/50 border-redwood-200/50 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={(e) => handleToggleLike(art.id, e)}
                              className={`flex items-center gap-1.5 text-xs font-mono transition-colors ${
                                isLiked ? 'text-orared-500 font-bold' : 'text-slate-400 hover:text-orared-405'
                              }`}
                            >
                              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-orared-500 text-orared-500' : ''}`} />
                              {totalLikes}
                            </button>
                            <button 
                              onClick={(e) => handleToggleBookmark(art.id, e)}
                              className={`flex items-center gap-1 text-xs font-mono transition-colors ${
                                isBookmarked ? 'text-amber-500 font-bold' : 'text-slate-400 hover:text-amber-500'
                              }`}
                            >
                              <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-500' : ''}`} />
                              {isBookmarked ? 'Saved' : 'Save'}
                            </button>
                          </div>
                          <span className="text-xs font-bold text-orared-600 dark:text-orared-500 group-hover:underline flex items-center gap-0.5">
                            Read Tutorial
                            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {BLOG_ARTICLES.filter((art) => {
            const matchesCategory = selectedCategory === "All" || art.category === selectedCategory;
            const matchesSearch = searchQuery.trim() === "" || 
              art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
              (art.tags && art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
            return matchesCategory && matchesSearch;
          }).length === 0 && (
            <div className="py-12 text-center rounded-3xl border border-dashed dark:border-slate-800 border-slate-200">
              <BookOpen className="w-8 h-8 text-slate-500 mx-auto mb-2 animate-bounce-subtle" />
              <p className="text-sm font-medium text-slate-400">No matching tutorials found</p>
              <button
                onClick={() => { setSelectedCategory("All"); setSearchQuery(""); }}
                className="mt-3 text-xs font-bold text-orared-500 hover:underline"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 7. CERTIFICATIONS TIER SECTION */}
      <section className={`p-8 rounded-3xl border text-left ${
        darkMode ? 'bg-[#121111] border-redwood-900' : 'bg-white border-redwood-200 shadow-sm'
      }`} id="certifications-section">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs text-orared-600 dark:text-orared-500 font-extrabold tracking-wider uppercase mb-1">
            <Award className="w-4 h-4 text-orared-500" />
            Oracle Certification Master Tracks
          </div>
          <h2 className="text-xl sm:text-2xl font-black">Preach Advanced Oracle Certification</h2>
          <p className="text-slate-450 text-xs mt-2">
            Each workspace pathway maps directly to modern Oracle standard databases. Master DBA-I, Master-II and OCI platform exam structures with step-by-step guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert) => (
            <div key={cert.id} className="p-6 rounded-2xl border dark:border-redwood-900 border-redwood-200 dark:bg-redwood-950/25 bg-redwood-100/30 relative flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-orared-500/10 text-orared-600 dark:text-orared-405 border border-orared-500/20 font-bold uppercase">{cert.code}</span>
                  <span className="text-[10px] text-slate-400 uppercase font-extrabold font-mono text-amberwood-500">{cert.difficulty}</span>
                </div>
                <div>
                  <h3 className="font-extrabold text-sm leading-tight">{cert.title}</h3>
                  <p className="text-[11.5px] text-slate-450 mt-2 leading-relaxed">{cert.description}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t dark:border-redwood-900 border-redwood-200">
                <div className="text-[10px] font-mono text-slate-500 mb-2">{cert.examDetails}</div>
                <div className="flex flex-wrap gap-1">
                  {cert.modules.slice(0, 2).map((mod, i) => (
                    <span key={i} className="text-[9px] bg-slate-500/5 text-slate-450 px-2 py-0.5 rounded font-mono">✓ {mod}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPANSED FULL REVELATION MODAL OVERLAY */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-md animate-in fade-in duration-200">
          <div 
            className={`w-full h-full min-h-screen flex flex-col overflow-hidden ${
              darkMode 
                ? 'bg-[#0f0e0e] text-[#f5f1ea]' 
                : 'bg-[#faf9f6] text-[#1b1a19]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header bar */}
            <div className="border-b dark:border-redwood-900/40 border-slate-200 bg-slate-100/20 dark:bg-slate-900/30">
              <div className="max-w-4xl mx-auto w-full px-5 py-5 sm:px-6 flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-orared-500 px-2 py-0.5 rounded bg-orared-500/10">
                      {selectedArticle.category}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">• {selectedArticle.readTime}</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black tracking-tight leading-snug">
                    {selectedArticle.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="p-2 ml-4 rounded-full border dark:border-redwood-900/60 border-slate-200 hover:bg-orared-500/10 hover:text-orared-500 dark:hover:border-orared-555/30 transition-all font-bold cursor-pointer shrink-0 animate-pulse-subtle"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Scroll content body */}
            <div className="flex-1 overflow-y-auto scrollbar-thin">
              <div className="max-w-4xl mx-auto w-full px-6 py-8 space-y-6 text-left">
                {/* Written by author billing bar */}
                <div className="p-4 rounded-2xl dark:bg-neutral-900/40 bg-slate-100/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border dark:border-redwood-900/20 border-slate-200/50">
                  <div className="flex items-center gap-3">
                    <img 
                      src={selectedArticle.author.avatar} 
                      className="w-10 h-10 rounded-xl object-cover shrink-0 border border-slate-350 dark:border-slate-800" 
                      alt={selectedArticle.author.name} 
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h5 className="font-extrabold text-xs dark:text-white text-slate-900">{selectedArticle.author.name}</h5>
                      <p className="text-[10px] text-slate-400 font-medium">{selectedArticle.author.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
                    <span>Published: {selectedArticle.publishedAt}</span>
                    <span>•</span>
                    <span>Likes: {likes[selectedArticle.id] ?? selectedArticle.likesCount}</span>
                  </div>
                </div>

                {/* Parsed Blog Content Body */}
                <div className="space-y-3 prose prose-invert max-w-none text-slate-350 dark:text-slate-300">
                  {renderArticleContent(selectedArticle.content || selectedArticle.summary)}
                </div>

                {/* Tags and Metadata Footer inside modal */}
                <div className="pt-6 border-t dark:border-redwood-900/10 border-slate-200 flex flex-wrap gap-2">
                  {selectedArticle.tags?.map((tg: string, i: number) => (
                    <span key={i} className="text-[10px] font-mono bg-slate-500/5 text-slate-400 px-2.5 py-1 rounded">
                      #{tg}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Actions bottom bar */}
            <div className="border-t dark:border-redwood-900/30 border-slate-200 bg-slate-100/20 dark:bg-slate-900/30">
              <div className="max-w-4xl mx-auto w-full px-5 py-4 sm:px-6 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={(e) => handleToggleLike(selectedArticle.id, e)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                      hasLiked[selectedArticle.id]
                        ? 'bg-orared-500/15 border-orared-500/30 text-orared-500'
                        : 'dark:border-redwood-900/50 border-slate-200 hover:text-orared-400 hover:bg-orared-500/5'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${hasLiked[selectedArticle.id] ? 'fill-orared-500' : ''}`} />
                    Like Article ({likes[selectedArticle.id] ?? selectedArticle.likesCount})
                  </button>
                  <button 
                    onClick={(e) => handleToggleBookmark(selectedArticle.id, e)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-bold transition-all ${
                      bookmarks[selectedArticle.id]
                        ? 'bg-amber-500/15 border-amber-500/30 text-amber-500'
                        : 'dark:border-redwood-900/50 border-slate-200 hover:text-amber-500 hover:bg-amber-500/5'
                    }`}
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${bookmarks[selectedArticle.id] ? 'fill-amber-500' : ''}`} />
                    {bookmarks[selectedArticle.id] ? 'Bookmarked' : 'Bookmark Read'}
                  </button>
                </div>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#252322] hover:bg-[#34312f] text-white cursor-pointer transition-colors"
                >
                  Close Portal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
