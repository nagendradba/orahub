import React, { useState } from 'react';
import { 
  Database, 
  Terminal, 
  Search, 
  Copy, 
  Download, 
  Heart, 
  Check, 
  Info, 
  Sparkles,
  ChevronRight,
  Filter
} from 'lucide-react';
import { DbaScript, UserProfile } from '../types';

interface ScriptsHubViewProps {
  scripts: DbaScript[];
  user: UserProfile;
  toggleFavoriteScript: (scriptId: string) => void;
  updateUserStats: (xp: number, doneModId: string) => void;
  darkMode: boolean;
  addNotification?: (title: string, msg: string, cat: 'system' | 'badge' | 'forum') => void;
}

export default function ScriptsHubView({
  scripts,
  user,
  toggleFavoriteScript,
  updateUserStats,
  darkMode,
  addNotification
}: ScriptsHubViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeScriptId, setActiveScriptId] = useState<string>(scripts[0].id);
  const [copiedStatus, setCopiedStatus] = useState(false);

  const categories = [
    'All',
    'Monitoring Scripts',
    'Performance Scripts',
    'Backup Scripts',
    'Session Kill Scripts',
    'RMAN Scripts',
    'Health Check Scripts',
    'Data Guard Scripts'
  ];

  // Filtering logic
  const filteredScripts = scripts.filter(scr => {
    const matchesSearch = scr.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          scr.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          scr.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || scr.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const activeScript = scripts.find(s => s.id === activeScriptId) || scripts[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeScript.code);
    setCopiedStatus(true);
    updateUserStats(5, ""); // Award small XP for referencing resources
    setTimeout(() => setCopiedStatus(false), 2000);
  };

  const handleDownloadScript = () => {
    // Generate text/plain raw download file dynamically
    const element = document.createElement("a");
    const scriptContent = `-- --- ORA HUB DIGITAL RESOURCE ---\n-- Title: ${activeScript.title}\n-- Format: SQL Script File\n-- Created For: Oracle Professionals & DBAs\n-- \n-- =======================================\n-- MATERIAL SUMMARY / SUBJECT INFORMATION\n-- =======================================\n-- ${activeScript.description}\n-- \n-- [PRO-ARCHITECT METRICS LOGS]\n-- Download Time: ${new Date().toISOString()}\n\n${activeScript.code}`;
    const file = new Blob([scriptContent], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${activeScript.title.toLowerCase().replace(/\s+/g, "_")}.sql`;
    document.body.appendChild(element);
    element.click();
    
    // Simulate updating counter
    activeScript.downloadsCount++;
    updateUserStats(10, ""); // Award XP for saving files
    
    if (addNotification) {
      addNotification("Script Download Initiated", `Oracle schema file "${element.download}" downloaded successfully. +10 XP Awarded!`, "system");
    } else {
      alert(`Success: Downloaded script file "${element.download}" successfully. +10 XP awarded!`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left py-4" id="scripts-hub-container">
      {/* LEFT COLUMN: FILTERS, SEARCH AND SCRIPT LIST */}
      <div className="lg:col-span-4 space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Scripts Hub</h1>
          <p className="text-[#898075] dark:text-[#a09c95] text-xs mt-1">Search, copy, and run elite shell and PL/SQL diagnostic scripts.</p>
        </div>

        {/* Search Input */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="w-4 h-4 text-slate-400" />
          </span>
          <input
            type="text"
            placeholder="Search tablespaces, locks, backups..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-10 pr-4 py-2 text-sm rounded-xl border transition-colors outline-none focus:border-orared-500 ${
              darkMode 
                ? 'bg-redwood-950 border-redwood-900 text-slate-100 placeholder-slate-500' 
                : 'bg-white border-redwood-200 text-slate-900 placeholder-slate-400'
            }`}
          />
        </div>

        {/* Categories Tab Layout */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono font-bold text-slate-500 tracking-wider flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-orared-500" /> FILTER CATEGORY
          </label>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-xs rounded-full transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-orared-600 text-white shadow-sm'
                    : darkMode 
                      ? 'bg-redwood-950 hover:bg-redwood-900 border border-redwood-900 text-slate-400' 
                      : 'bg-white hover:bg-slate-50 border border-redwood-200 text-slate-705'
                }`}
              >
                {cat === 'All' ? 'All categories' : cat.replace(' Scripts', '')}
              </button>
            ))}
          </div>
        </div>

        {/* Script Row Selection List */}
        <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1">
          {filteredScripts.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No DBA scripts found matching criteria
            </div>
          ) : (
            filteredScripts.map(scr => {
              const isSelected = scr.id === activeScriptId;
              const isFav = user.savedScripts.includes(scr.id);
              
              return (
                <div
                  key={scr.id}
                  onClick={() => setActiveScriptId(scr.id)}
                  className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all relative ${
                    isSelected 
                      ? 'border-orared-500 bg-orared-500/5 dark:bg-orared-950/25' 
                      : darkMode 
                        ? 'border-redwood-900 bg-[#121111]/35 hover:border-redwood-800' 
                        : 'border-redwood-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-500/5 text-slate-400 border border-slate-500/10 uppercase tracking-wide">
                      {scr.category.replace(' Scripts', '')}
                    </span>
                    {isFav && <Heart className="w-3.5 h-3.5 fill-orared-600 text-orared-600 flex-none" />}
                  </div>

                  <h3 className="font-bold text-xs truncate">{scr.title}</h3>
                  <p className="text-[11px] text-[#8c857c] dark:text-[#a59f97] line-clamp-2 mt-1">{scr.description}</p>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: ACTIVE CONSOLE PREVIEW */}
      <div className="lg:col-span-8 space-y-6">
        {activeScript ? (
          <div className={`p-6 sm:p-8 rounded-3xl border space-y-8 ${
            darkMode ? 'bg-redwood-950/40 border-redwood-800' : 'bg-white border-redwood-200 shadow-xl'
          }`} id="active-script-detail-panel">
            
            {/* Title Block */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b dark:border-redwood-900 border-redwood-150 pb-5">
              <div className="text-left space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-orared-600 dark:text-orared-500 font-mono tracking-widest uppercase">{activeScript.category}</span>
                  <span className="text-xs text-slate-500">• {activeScript.downloadsCount} Uses</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold">{activeScript.title}</h2>
                <div className="flex gap-1.5 pt-1">
                  {activeScript.tags.map(t => (
                    <span key={t} className="text-[10px] font-bold bg-slate-500/5 text-slate-400 px-2 py-0.5 rounded">#{t}</span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                {/* Save as Favorite Button */}
                <button
                  onClick={() => toggleFavoriteScript(activeScript.id)}
                  className={`p-2.5 rounded-xl border hover:scale-105 transition-all cursor-pointer ${
                    user.savedScripts.includes(activeScript.id)
                      ? 'border-orared-500 bg-orared-500/10 text-orared-500'
                      : darkMode 
                        ? 'border-redwood-800 bg-[#161515] text-slate-400' 
                        : 'border-redwood-200 bg-slate-50 text-slate-700'
                  }`}
                  title="Bookmark script"
                >
                  <Heart className={`w-4 h-4 ${user.savedScripts.includes(activeScript.id) ? 'fill-current text-orared-650' : ''}`} />
                </button>

                <button
                  onClick={handleDownloadScript}
                  className="px-4 py-2.5 rounded-xl bg-orared-600 hover:bg-orared-500 text-xs font-bold text-white flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  Download .sql
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed text-left">{activeScript.description}</p>

            {/* Syntax Highlighted Terminal Console Block */}
            <div className="space-y-2">
              <div className="flex justify-between items-center bg-slate-900 p-2 border-t border-x border-[#23201e] rounded-t-xl text-[10px] text-slate-400 font-mono">
                <span>SQL*Plus Terminal Shell Console</span>
                <button
                  onClick={handleCopyCode}
                  className="p-1 px-2 hover:bg-slate-805 rounded text-slate-300 flex items-center gap-1 transition-colors cursor-pointer"
                >
                  {copiedStatus ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-500 font-bold">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 rounded-b-xl bg-slate-950 border-b border-x border-[#23201e] font-mono text-[11px] sm:text-xs text-amber-500 overflow-x-auto text-left leading-relaxed">
                <code>{activeScript.code}</code>
              </pre>
            </div>

            {/* Explanations section */}
            <div className="space-y-4 text-left">
              <h4 className="font-bold text-sm text-slate-200 dark:text-slate-200 text-slate-880 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-orared-500" />
                Line-by-Line Code Explanation
              </h4>
              <ul className="space-y-2 list-none">
                {activeScript.explanation.map((exp, idx) => (
                  <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-405 dark:text-redwood-300">
                    <ChevronRight className="w-4.5 h-4.5 text-orared-600 flex-none mt-0.5" />
                    <span>{exp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Expert Tips */}
            <div className="p-4 rounded-2xl border border-amberwood-500/20 bg-amberwood-550/10 text-[11.5px] text-[#aa8753] dark:text-[#dfaf70] font-medium text-left">
              <strong className="text-amberwood-500 font-bold block mb-1">✓ EXPERT ARCHITECT PRO-TIP:</strong>
              {activeScript.tips}
            </div>

          </div>
        ) : (
          <div className="p-10 text-center text-[#898075]">
            Please pick a script from the checklist to review code structures.
          </div>
        )}
      </div>
    </div>
  );
}
