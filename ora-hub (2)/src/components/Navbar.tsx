import React, { useState } from 'react';
import { 
  Database, 
  Award, 
  Bell, 
  Sun, 
  Moon, 
  User, 
  LogOut, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { UserProfile, Notification } from '../types';
import navbarLogo from '../assets/images/regenerated_image_1779696374058.png';

interface NavbarProps {
  user: UserProfile;
  notifications: Notification[];
  markNotificationsAsRead: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  setLoginModalOpen: (val: boolean) => void;
}

export default function Navbar({
  user,
  notifications,
  markNotificationsAsRead,
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  setLoginModalOpen
}: NavbarProps) {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'roadmaps', label: 'Learning Paths' },
    { id: 'scripts', label: 'Scripts Hub' },
    { id: 'scenarios', label: 'DBA Scenarios' },
    { id: 'interview', label: 'Interview Prep' },
    { id: 'downloads', label: 'Downloads' },
    { id: 'community', label: 'Forums' },
    { id: 'about', label: 'About Founder' }
  ];

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications && unreadCount > 0) {
      markNotificationsAsRead();
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-200" id="ora-hub-navbar">
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between transition-all duration-300 border-b ${
        darkMode 
          ? 'bg-[#100f0f]/80 border-redwood-900/60 text-slate-100 shadow-md shadow-black/20' 
          : 'bg-white/90 border-redwood-200/40 text-slate-800 shadow-sm shadow-slate-100'
      }`}>
        {/* Logo and Brand */}
        <div 
          className="flex items-center gap-2 cursor-pointer select-none group"
          onClick={() => setActiveTab('home')}
          id="navbar-brand"
        >
          <div className="relative flex items-center justify-center">
            <img 
              src={navbarLogo} 
              alt="ORA HUB" 
              className="w-[130px] h-[41px] object-contain mx-auto translate-y-2.5 transition-transform duration-200" 
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                e.currentTarget.parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                e.currentTarget.parentElement?.querySelector('.fallback-icon')?.classList.add('flex');
              }}
              referrerPolicy="no-referrer"
            />
            <div 
              className="fallback-icon hidden w-12 h-12 rounded-lg bg-gradient-to-tr from-orared-600 to-amberwood-500 items-center justify-center text-white shadow-md shadow-orared-600/20 group-hover:scale-105 transition-transform duration-200"
            >
              <Database className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Wide-screen Navigation */}
        <nav className="hidden lg:flex items-center space-x-1" id="navbar-menu">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-all relative ${
                activeTab === item.id
                  ? darkMode 
                    ? 'text-orared-500 bg-orared-500/10' 
                    : 'text-orared-700 bg-orared-100/50'
                  : 'text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-500/5'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-orared-500 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-4">
          {/* XP & Level Widget */}
          <div className="hidden md:flex items-center gap-2.5 px-3 py-1.5 rounded-full border border-orared-500/20 bg-orared-500/5 cursor-pointer hover:bg-orared-500/10 transition-colors" id="xp-widget">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <div className="text-xs text-left">
              <span className="font-bold text-slate-200 dark:text-slate-200 block -mb-0.5">Lvl {user.level}</span>
              <span className="text-[10px] text-slate-400">{user.xp} XP</span>
            </div>
            <div className="w-12 bg-slate-800 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden border border-slate-700">
              <div 
                className="bg-gradient-to-r from-orared-500 to-amberwood-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${(user.xp % 100)}%` }}
              />
            </div>
          </div>

          {/* Dark Mode Switcher */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-lg border transition-all duration-200 hover:scale-105 ${
              darkMode 
                ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800' 
                : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
            }`}
            aria-label="Toggle theme"
            id="theme-toggler"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications Trigger */}
          <div className="relative">
            <button
              onClick={handleNotificationClick}
              className={`p-2 rounded-lg border transition-all relative ${
                darkMode 
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800' 
                  : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
              }`}
              id="notifications-button"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-orared-600 rounded-full border border-slate-950 flex items-center justify-center text-[9px] font-bold text-white leading-none">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <div className={`absolute right-0 mt-2 w-80 rounded-xl border shadow-2xl z-50 overflow-hidden transform origin-top-right transition-all duration-300 ${
                darkMode 
                  ? 'bg-slate-950 border-slate-800' 
                  : 'bg-white border-slate-200'
              }`}>
                <div className={`p-3 border-b flex items-center justify-between ${
                  darkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-100 bg-slate-50'
                }`}>
                  <h3 className="font-bold text-sm">Notifications</h3>
                  <button 
                    onClick={() => markNotificationsAsRead()} 
                    className="text-xs text-orared-500 hover:underline"
                  >
                    Clear All
                  </button>
                </div>
                <div className="max-h-60 overflow-y-auto divide-y dark:divide-slate-900 divide-slate-100">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-xs text-slate-400">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.map(notif => (
                      <div key={notif.id} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/20 text-xs text-left">
                        <div className="flex justify-between items-start mb-0.5">
                          <span className={`font-semibold ${notif.isRead ? 'text-slate-400' : 'dark:text-slate-100 text-slate-800'}`}>
                            {notif.title}
                          </span>
                          <span className="text-[10px] text-slate-500">{notif.createdAt}</span>
                        </div>
                        <p className="text-slate-400 line-clamp-2">{notif.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile / Login (Removed) */}
        </div>
      </div>

      {/* Mobile Submenu Toolbar */}
      <div className="lg:hidden flex items-center overflow-x-auto justify-start px-2 py-1 gap-1 border-t dark:border-slate-900 border-slate-100 bg-slate-50 dark:bg-slate-950 scrollbar-none">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex-none px-3 py-1 text-xs font-medium rounded-full transition-all ${
              activeTab === item.id
                ? 'bg-orared-600 text-white shadow-md shadow-orared-500/10'
                : 'text-slate-400 hover:text-slate-100 dark:hover:text-slate-100 hover:bg-slate-500/5'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}
