import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import LearningPathsView from './components/LearningPathsView';
import ScriptsHubView from './components/ScriptsHubView';
import RealTimeScenariosView from './components/RealTimeScenariosView';
import InterviewPrepView from './components/InterviewPrepView';
import DownloadsView from './components/DownloadsView';
import CommunityView from './components/CommunityView';
import AboutView from './components/AboutView';
import AiChatbot from './components/AiChatbot';
import AuthModal from './components/AuthModal';
import footerLogo from './assets/images/regenerated_image_1779696369031.png';
import userAvatar from './assets/images/regenerated_image_1779696379117.jpg';

import { LEARNING_PATHS, BLOG_ARTICLES, DBA_SCRIPTS, TROUBLESHOOTING_SCENARIOS, DOWNLOAD_MATERIALS, FOUNDER_INFO, INTERVIEW_QUESTIONS } from './data';
import { UserProfile, Notification, LearningPath } from './types';
import { Database, Linkedin, Mail, Sparkles, Award } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);

  // User Gamification State Setup
  const [user, setUser] = useState<UserProfile>({
    name: "Enterprise DBA",
    email: "learner@orahub.com",
    role: "Junior Database Administrator",
    avatar: userAvatar,
    xp: 60,
    level: 1,
    badges: ["Oracle Aspirant"],
    completedModules: [],
    bookmarkedArticles: [],
    savedScripts: [],
    certificationRegistered: []
  });

  // Notifications State Setup
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "n1",
      title: "Welcome to ORA HUB HUB!",
      message: "Start learning pathways, execute diagnostic scripts and earn Oracle badges.",
      category: "system",
      isRead: false,
      createdAt: "10m ago"
    }
  ]);

  // Load profile from localStorage if exists
  useEffect(() => {
    const saved = localStorage.getItem('orahub_profile');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
    
    const theme = localStorage.getItem('orahub_theme');
    if (theme) {
      setDarkMode(theme === 'dark');
    }
  }, []);

  const saveUserAndPersist = (newUser: UserProfile) => {
    setUser(newUser);
    localStorage.setItem('orahub_profile', JSON.stringify(newUser));
  };

  const addNotification = (title: string, message: string, category: 'system' | 'badge' | 'forum') => {
    const newNotif: Notification = {
      id: `not_${Date.now()}`,
      title,
      message,
      category,
      isRead: false,
      createdAt: "Just now"
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  // Upgradable and Gamification Stat Trigger Handler
  const updateUserStats = (xpAwarded: number, completedModuleId?: string, unlockedBadge?: string) => {
    let nextXp = user.xp + xpAwarded;
    let nextLevel = user.level;
    const levelXpThreshold = 100;

    // Upgrades level dynamically
    if (nextXp >= levelXpThreshold) {
      nextLevel += Math.floor(nextXp / levelXpThreshold);
      nextXp = nextXp % levelXpThreshold;
      addNotification("Level Upgrade Unlocked!", `Congratulations! You climbed to Level ${nextLevel} secure practitioner status!`, "system");
    }

    const updatedCompleted = completedModuleId && !user.completedModules.includes(completedModuleId)
      ? [...user.completedModules, completedModuleId]
      : user.completedModules;

    const updatedBadges = unlockedBadge && !user.badges.includes(unlockedBadge)
      ? [...user.badges, unlockedBadge]
      : user.badges;

    saveUserAndPersist({
      ...user,
      xp: nextXp,
      level: nextLevel,
      completedModules: updatedCompleted,
      badges: updatedBadges
    });
  };

  // Toggle dynamic scripts in Favorite Bookmark database
  const toggleFavoriteScript = (scriptId: string) => {
    const saved = [...user.savedScripts];
    const idx = saved.indexOf(scriptId);

    if (idx !== -1) {
      saved.splice(idx, 1);
      addNotification("Script Bookmarks Cleaned", "Successfully un-favorited script.", "system");
    } else {
      saved.push(scriptId);
      updateUserStats(10, ""); // XP gained for bookmarking useful assets
      addNotification("Script Bookmark Safe!", "DBA admin script added to dashboard bookmarks. +10 XP awarded!", "system");
    }

    saveUserAndPersist({
      ...user,
      savedScripts: saved
    });
  };

  const triggerScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectActiveView = () => {
    const wrapperTabSetter = (tab: string) => {
      setActiveTab(tab);
      triggerScrollToTop();
    };

    switch (activeTab) {
      case 'home':
        return <HomeView setActiveTab={wrapperTabSetter} darkMode={darkMode} />;
      case 'roadmaps':
        return (
          <LearningPathsView 
            paths={LEARNING_PATHS} 
            user={user} 
            updateUserStats={updateUserStats} 
            addNotification={addNotification}
            darkMode={darkMode}
          />
        );
      case 'scripts':
        return (
          <ScriptsHubView 
            scripts={DBA_SCRIPTS} 
            user={user} 
            toggleFavoriteScript={toggleFavoriteScript} 
            updateUserStats={updateUserStats}
            darkMode={darkMode}
            addNotification={addNotification}
          />
        );
      case 'scenarios':
        return (
          <RealTimeScenariosView 
            scenarios={TROUBLESHOOTING_SCENARIOS} 
            updateUserStats={updateUserStats}
            darkMode={darkMode}
          />
        );
      case 'interview':
        return (
          <InterviewPrepView 
            questions={INTERVIEW_QUESTIONS} 
            updateUserStats={updateUserStats}
            darkMode={darkMode}
          />
        );
      case 'downloads':
        return (
          <DownloadsView 
            materials={DOWNLOAD_MATERIALS} 
            updateUserStats={updateUserStats}
            darkMode={darkMode}
          />
        );
      case 'community':
        return (
          <CommunityView 
            user={user} 
            updateUserStats={updateUserStats} 
            addNotification={addNotification}
            darkMode={darkMode}
          />
        );
      case 'about':
        return <AboutView darkMode={darkMode} addNotification={addNotification} />;
      default:
        return <HomeView setActiveTab={wrapperTabSetter} darkMode={darkMode} />;
    }
  };

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-200 ${
      darkMode ? 'bg-redwood-950 text-[#f5f1ea]' : 'bg-redwood-100 text-[#1b1a19]'
    }`} id="ora-hub-root-app">
      
      {/* Upper Navigation Header */}
      <Navbar 
        user={user} 
        notifications={notifications} 
        markNotificationsAsRead={markNotificationsAsRead}
        activeTab={activeTab} 
        setActiveTab={(tab) => { setActiveTab(tab); triggerScrollToTop(); }}
        darkMode={darkMode} 
        setDarkMode={(val) => { setDarkMode(val); localStorage.setItem('orahub_theme', val ? 'dark' : 'light'); }} 
        setLoginModalOpen={setLoginModalOpen}
      />

      {/* Main Container contents */}
      <main className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative transition-all duration-300 rounded-3xl my-4 ${
        darkMode 
          ? 'bg-[#141313]/45 border border-redwood-900/50 shadow-2xl backdrop-blur-[2px]' 
          : 'bg-white/50 border border-slate-200/45 shadow-sm'
      }`}>
        {/* Transparent background image wrapper */}
        <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center bg-fixed opacity-[0.03] dark:opacity-[0.05] pointer-events-none rounded-3xl" />
        
        <div className="relative z-10 w-full">
          {selectActiveView()}
        </div>
      </main>

      {/* FOOTER SECTION */}
      <footer className={`border-t py-12 text-left text-xs transition-colors duration-200 ${
        darkMode 
          ? 'bg-[#0b0a0a] border-redwood-900/50 text-slate-400 shadow-[0_-8px_30px_rgb(0,0,0,0.5)]' 
          : 'bg-[#faf9f6] border-redwood-200 text-slate-600 shadow-inner'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo & Slogan */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="relative">
                <img 
                  src={footerLogo} 
                  alt="ORA HUB" 
                  className="w-32 h-10 object-contain hover:scale-105 transition-transform duration-200"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                    e.currentTarget.parentElement?.querySelector('.fallback-icon')?.classList.add('flex');
                  }}
                  referrerPolicy="no-referrer"
                />
                <div className="fallback-icon hidden w-10 h-10 rounded-lg bg-gradient-to-tr from-orared-600 to-amberwood-500 items-center justify-center text-white font-black text-sm">
                  <Database className="w-5.5 h-5.5" />
                </div>
              </div>
            </div>
            <p className="text-[11.5px] leading-relaxed dark:text-slate-400">
              A comprehensive Oracle Database architectural learning flight simulator. Master SQL diagnostics, 
              RAC high availability clusters, Active Data Guard, RMAN disaster recovery drills, and GoldenGate replications.
            </p>
            <p className="font-mono text-[10px] uppercase font-bold text-orared-500">
              © 2026 ORA HUB — Built for Oracle Professionals
            </p>
          </div>

          {/* Core Paths list */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-slate-900 dark:text-white text-xs">Learning Channels</h4>
            <ul className="space-y-2 list-none p-0">
              {['Oracle Basics & SGA', 'PL/SQL Optimization', 'RMAN Backups', 'Active Data Guard', 'RAC Cluster Fusion'].map((item) => (
                <li key={item}>
                  <button onClick={() => { setActiveTab('roadmaps'); triggerScrollToTop(); }} className="hover:text-orared-500 transition-colors">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Shortcuts */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-slate-900 dark:text-white text-xs">Resources Quick</h4>
            <ul className="space-y-2 list-none p-0">
              {[
                { label: 'Admin Scripts Hub', dest: 'scripts' },
                { label: 'Incident Outage Scenarios', dest: 'scenarios' },
                { label: 'Interview Preparation', dest: 'interview' },
                { label: 'PDF Guides & Charts', dest: 'downloads' },
                { label: 'Student forums', dest: 'community' }
              ].map((item) => (
                <li key={item.label}>
                  <button onClick={() => { setActiveTab(item.dest); triggerScrollToTop(); }} className="hover:text-orared-500 transition-colors">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Nagendrababu details */}
          <div className="space-y-3">
            <h4 className="font-extrabold text-slate-900 dark:text-white text-xs">Founder Information</h4>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <img 
                  src={FOUNDER_INFO.photo} 
                  className="w-10 h-10 rounded-xl object-cover border border-redwood-300 dark:border-redwood-800 shadow-md hover:scale-105 transition-transform duration-200" 
                  alt="Nagendrababu Guda - Founder & Advisor" 
                  referrerPolicy="no-referrer" 
                />
                <div>
                  <h5 className="font-bold text-[11px] dark:text-slate-200 text-slate-900">{FOUNDER_INFO.name}</h5>
                  <span className="text-[9.5px] text-slate-400">Founder & Advisor</span>
                </div>
              </div>

              <div className="flex gap-2">
                <a href={FOUNDER_INFO.linkedIn} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-500/5 dark:bg-slate-950/40 text-[#898075] dark:text-redwood-300 hover:text-orared-500 hover:bg-orared-500/10 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href={`mailto:${FOUNDER_INFO.email}`} className="p-2 rounded-lg bg-slate-500/5 dark:bg-slate-950/40 text-[#898075] dark:text-redwood-300 hover:text-orared-500 hover:bg-orared-500/10 transition-colors">
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating conversational ORA HUB AI assistant */}
      <AiChatbot darkMode={darkMode} />

      {/* Login profile modal handler */}
      <AuthModal 
        user={user} 
        saveUser={saveUserAndPersist} 
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)} 
        darkMode={darkMode}
      />

    </div>
  );
}
