import React, { useState } from 'react';
import { 
  Database, 
  CheckCircle2, 
  Lock, 
  Award, 
  Clock, 
  Play, 
  BookOpen, 
  Sparkles,
  ChevronRight,
  Shield,
  Trophy,
  ArrowRight
} from 'lucide-react';
import { LearningPath, LearningModule, UserProfile } from '../types';

interface InteractivePathMapProps {
  paths: LearningPath[];
  selectedPathId: string;
  setSelectedPathId: (id: string) => void;
  activeModuleId: string | null;
  setActiveModuleId: (id: string | null) => void;
  user: UserProfile;
  darkMode: boolean;
  onScrollToModule: (moduleId: string) => void;
}

// Ordered sequence of all modules in ORA HUB database schema
const ALL_MODULES_SEQUENCE = [
  'beg_mod1', 'beg_mod2', 'beg_mod3', 'beg_mod4',
  'int_mod1', 'int_mod2', 'int_mod3', 'int_mod4',
  'adv_mod1', 'adv_mod2', 'adv_mod3', 'adv_mod4', 'adv_mod5',
  'exp_mod1', 'exp_mod2', 'exp_mod3', 'exp_mod4'
];

export default function InteractivePathMap({
  paths,
  selectedPathId,
  setSelectedPathId,
  activeModuleId,
  setActiveModuleId,
  user,
  darkMode,
  onScrollToModule
}: InteractivePathMapProps) {
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const activePathIndex = paths.findIndex(p => p.id === selectedPathId);
  const activePath = paths[activePathIndex] || paths[0];

  const getModulePrerequisiteId = (modId: string): string | null => {
    const idx = ALL_MODULES_SEQUENCE.indexOf(modId);
    if (idx <= 0) return null;
    return ALL_MODULES_SEQUENCE[idx - 1];
  };

  const getPrerequisiteDetails = (modId: string): { title: string; pathTitle: string; id: string } | null => {
    const prereqId = getModulePrerequisiteId(modId);
    if (!prereqId) return null;

    for (const path of paths) {
      const found = path.modules.find(m => m.id === prereqId);
      if (found) {
        return {
          id: prereqId,
          title: found.title,
          pathTitle: path.title
        };
      }
    }
    return null;
  };

  const isModuleLocked = (modId: string): boolean => {
    const prereqId = getModulePrerequisiteId(modId);
    if (!prereqId) return false; // First beginner module is never locked
    return !user.completedModules.includes(prereqId);
  };

  // SVG coordinate calculations
  const numModules = activePath.modules.length;
  const svgWidth = 1000;
  const svgHeight = 280;
  const startX = 100;
  const endX = 900;
  const deltaX = numModules > 1 ? (endX - startX) / (numModules - 1) : 0;

  // Alternate heights on a beautiful wave
  const getNodeCoordinates = (index: number) => {
    const x = startX + index * deltaX;
    // Fluid sine-wave wave height fluctuation
    const y = 140 + Math.sin(index * Math.PI / 1.5) * 45;
    return { x, y };
  };

  // Calculate track progress
  const getPathMetrics = (path: LearningPath) => {
    const completed = path.modules.filter(m => user.completedModules.includes(m.id)).length;
    const progressPercent = Math.round((completed / path.modules.length) * 100);
    return { completed, total: path.modules.length, progressPercent };
  };

  const activeMetrics = getPathMetrics(activePath);

  // Focus module and navigate downstream
  const handleLaunchModule = (modId: string) => {
    setActiveModuleId(modId);
    setTimeout(() => {
      onScrollToModule(modId);
    }, 100);
  };

  return (
    <div className={`p-6 rounded-3xl border transition-all duration-300 shadow-2xl ${
      darkMode 
        ? 'bg-slate-950/85 border-redwood-900/60 shadow-black/80' 
        : 'bg-white border-redwood-200/90 shadow-slate-100'
    }`} id="ora-interactive-visualization-panel">
      
      {/* HEADER BAR FOR VISUALIZER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b pb-5 mb-6 dark:border-slate-950/20 border-slate-100 gap-4">
        <div>
          <span className="flex items-center gap-1.5 text-xs font-bold text-orared-500 font-mono tracking-widest uppercase mb-1">
            <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-500" />
            Oracle DB Diagnostic Architecture Map
          </span>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">Interactive Syllabus Pipeline</h2>
          <p className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Track prerequisites, audit core DBA timelines & explore real-time execution flows.
          </p>
        </div>

        {/* Global Progress indicators */}
        <div className="flex flex-wrap items-center gap-3">
          {paths.map((p, idx) => {
            const metrics = getPathMetrics(p);
            const isSelected = selectedPathId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => {
                  setSelectedPathId(p.id);
                  setActiveModuleId(p.modules[0].id);
                }}
                className={`px-3 py-1.5 rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all text-left ${
                  isSelected
                    ? 'bg-orared-600 text-white shadow-lg shadow-orared-550/25 scale-[1.03]'
                    : darkMode
                      ? 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800/80 hover:text-white'
                      : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <div className={`w-1.5 h-1.5 rounded-full ${metrics.progressPercent === 100 ? 'bg-emerald-400' : isSelected ? 'bg-white' : 'bg-orared-500'}`} />
                <span className="font-semibold">{p.difficulty}</span>
                <span className={`opacity-75 font-mono text-[10px] px-1 py-0.2 ml-0.5 rounded ${isSelected ? 'bg-white/20' : darkMode ? 'bg-slate-800' : 'bg-slate-200/55'}`}>
                  {metrics.completed}/{metrics.total}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TIMELINE OVERVIEW PRE-REQS TRACKS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
        {paths.map((p, idx) => {
          const metrics = getPathMetrics(p);
          const isSelected = selectedPathId === p.id;
          const isCompleted = metrics.progressPercent === 100;
          
          // Check if previous path completed
          const isLockedByPriorPath = idx > 0 && getPathMetrics(paths[idx - 1]).progressPercent < 100;

          return (
            <div
              key={p.id}
              onClick={() => {
                setSelectedPathId(p.id);
                setActiveModuleId(p.modules[0].id);
              }}
              className={`p-3.5 rounded-2xl border cursor-pointer relative transition-all duration-300 overflow-hidden ${
                isSelected 
                  ? 'border-orared-500 bg-orared-500/5' 
                  : isLockedByPriorPath
                    ? 'border-slate-800/40 opacity-55 hover:opacity-100 bg-slate-950/5'
                    : darkMode 
                      ? 'border-slate-900 bg-slate-950/40 hover:bg-slate-900/40' 
                      : 'border-slate-100 bg-slate-50 hover:bg-slate-100/50'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                  Tier {idx + 1} Certificate
                </span>
                {isCompleted ? (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500 flex items-center gap-0.5 animate-pulse">
                    <Trophy className="w-3 h-3" /> Master
                  </span>
                ) : isLockedByPriorPath ? (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 flex items-center gap-0.5">
                    <Lock className="w-3 h-3" /> Locked
                  </span>
                ) : (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500">
                    Active
                  </span>
                )}
              </div>
              <h4 className="font-extrabold text-xs text-left truncate">{p.title}</h4>
              
              <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>{metrics.progressPercent}% syllabus sync</span>
                <span>{p.duration}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* SVG INTERACTIVE WORKING CANVAS */}
      <div className={`relative rounded-3xl border w-full overflow-hidden mb-6 ${
        darkMode 
          ? 'bg-slate-950 border-slate-900/50' 
          : 'bg-[#faf9f6] border-slate-200'
      }`}>
        {/* Subtle dynamic grid overlay */}
        <div className="absolute inset-0 z-0 opacity-40 dark:opacity-60 bg-[size:40px_40px] bg-[linear-gradient(to_right,#0c0b0a_1px,transparent_1px),linear-gradient(to_bottom,#0c0b0a_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1f1a15_1px,transparent_1px),linear-gradient(to_bottom,#1f1a15_1px,transparent_1px)]" />

        {/* SVG Wrapper */}
        <div className="relative z-10 w-full overflow-x-auto scrollbar-none">
          <svg
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full min-w-[800px] h-full object-contain"
          >
            {/* SVG Filter defs for dynamic glows */}
            <defs>
              <filter id="svg-glow-emerald" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <filter id="svg-glow-orared" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              <linearGradient id="gradient-emerald" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="gradient-orared" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#df0900" />
                <stop offset="100%" stopColor="#b80d00" />
              </linearGradient>
            </defs>

            {/* DRAW BACKWARD BEZIER CONNECTORS FIRST */}
            {activePath.modules.map((mod, index) => {
              if (index === numModules - 1) return null;
              
              const startCoords = getNodeCoordinates(index);
              const endCoords = getNodeCoordinates(index + 1);
              
              const isStartCompleted = user.completedModules.includes(mod.id);
              const isEndCompleted = user.completedModules.includes(activePath.modules[index + 1].id);
              const isEndLocked = isModuleLocked(activePath.modules[index + 1].id);

              let strokeColor = '#334155'; // default slate-700
              let animated = false;
              let strokeDash = '';
              let glowEffect = '';

              if (isStartCompleted && isEndCompleted) {
                // Fully mastered path link
                strokeColor = '#10b981'; // emerald-500
                glowEffect = 'url(#svg-glow-emerald)';
              } else if (isStartCompleted && !isEndLocked) {
                // Next active link under current study
                strokeColor = '#df0900'; // orared
                strokeDash = '6,4';
                animated = true;
                glowEffect = 'url(#svg-glow-orared)';
              } else if (!isEndLocked) {
                // Available next step links
                strokeColor = '#f59e0b'; // amber-500
                strokeDash = '4,4';
              } else {
                // Completely locked links
                strokeColor = darkMode ? '#1e293b' : '#cbd5e1';
                strokeDash = '15,5';
              }

              // Bezier Control points calculation
              const ctrlX1 = startCoords.x + deltaX / 2;
              const ctrlY1 = startCoords.y;
              const ctrlX2 = endCoords.x - deltaX / 2;
              const ctrlY2 = endCoords.y;

              const pathDefinition = `M ${startCoords.x} ${startCoords.y} C ${ctrlX1} ${ctrlY1}, ${ctrlX2} ${ctrlY2}, ${endCoords.x} ${endCoords.y}`;

              return (
                <g key={`link-${index}`}>
                  {/* Subtle Background shadow line for depth */}
                  <path
                    d={pathDefinition}
                    stroke="black"
                    strokeWidth="8"
                    strokeOpacity="0.15"
                    fill="none"
                  />
                  {/* Master Link Colored Line */}
                  <path
                    d={pathDefinition}
                    stroke={strokeColor}
                    strokeWidth={isStartCompleted && isEndCompleted ? "4" : "3"}
                    strokeDasharray={strokeDash}
                    fill="none"
                    className={animated ? "animate-[dash_20s_linear_infinite]" : ""}
                    filter={glowEffect}
                    strokeLinecap="round"
                  />
                </g>
              );
            })}

            {/* DRAW INDIVIDUAL NODES OVER THE LINKS */}
            {activePath.modules.map((mod, index) => {
              const { x, y } = getNodeCoordinates(index);
              const isCompleted = user.completedModules.includes(mod.id);
              const isLocked = isModuleLocked(mod.id);
              const isSelected = activeModuleId === mod.id;
              const isHovered = hoveredNodeId === mod.id;

              // Compute color indicators
              let cardBg = darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200';
              let badgeColor = 'text-slate-400 bg-slate-500/10 border-slate-500/20';
              let statusText = `Module ${index + 1}`;
              
              if (isCompleted) {
                cardBg = darkMode ? 'bg-emerald-950/20 border-emerald-500/35 hover:border-emerald-500' : 'bg-emerald-50 border-emerald-300 text-emerald-950';
                badgeColor = 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
                statusText = "Mastered";
              } else if (isSelected) {
                cardBg = 'bg-orared-500/10 border-orared-500 hover:border-orared-400';
                badgeColor = 'text-orared-500 bg-orared-500/10 border-orared-500/20 font-bold animate-pulse';
                statusText = "Studying";
              } else if (isLocked) {
                cardBg = 'bg-slate-950/10 border-slate-900 opacity-45';
                badgeColor = 'text-slate-500 bg-slate-800/40 border-slate-700/20';
                statusText = "Prereq Locked";
              } else {
                cardBg = darkMode ? 'bg-amber-500/5 border-amber-500/30' : 'bg-amber-50/50 border-amber-300';
                badgeColor = 'text-amber-500 bg-amber-500/10 border-amber-500/20';
                statusText = "Ready to Start";
              }

              return (
                <g key={`node-${mod.id}`}>
                  {/* Click/Hover Node interactive circle outline */}
                  <circle
                    cx={x}
                    cy={y}
                    r="40"
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNodeId(mod.id)}
                    onMouseLeave={() => setHoveredNodeId(null)}
                    onClick={() => handleLaunchModule(mod.id)}
                  />

                  {/* Dynamic popup details in SVG using ForeignObject */}
                  <foreignObject
                    x={x - 90}
                    y={y - 50}
                    width="180"
                    height="100"
                    className="overflow-visible"
                  >
                    <div xmlns="http://www.w3.org/1999/xhtml" className="w-full h-full p-1 h-32 select-none">
                      <div
                        onClick={() => handleLaunchModule(mod.id)}
                        onMouseEnter={() => setHoveredNodeId(mod.id)}
                        onMouseLeave={() => setHoveredNodeId(null)}
                        className={`w-full h-full rounded-2xl border p-2.5 flex flex-col text-left justify-between cursor-pointer transition-all duration-300 shadow-lg ${cardBg} ${
                          isHovered ? 'scale-[1.06] -translate-y-1 z-50' : 'scale-100 z-10'
                        } ${isSelected ? 'shadow-orared-500/10' : ''}`}
                      >
                        {/* Upper row: Module Number & badge status icon */}
                        <div className="flex items-center justify-between gap-1">
                          <span className={`text-[9px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded border ${badgeColor}`}>
                            {statusText}
                          </span>
                          <div className="flex-none">
                            {isCompleted ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            ) : isLocked ? (
                              <Lock className="w-3.5 h-3.5 text-slate-500" />
                            ) : isSelected ? (
                              <Play className="w-3.5 h-3.5 text-orared-500 fill-orared-500" />
                            ) : (
                              <div className="w-3.5 h-3.5 rounded-full border border-amber-500/50 bg-amber-500/10" />
                            )}
                          </div>
                        </div>

                        {/* Middle row: Module Title */}
                        <h5 className={`font-extrabold text-[11px] line-clamp-2 tracking-tight flex-1 flex items-center mt-1 leading-snug ${
                          darkMode ? 'text-slate-100' : 'text-slate-800'
                        }`}>
                          {mod.title}
                        </h5>

                        {/* Lower row: Micro logs metrics */}
                        <div className="flex items-center justify-between text-[9px] font-mono text-slate-400 mt-1.5">
                          <span className="flex items-center gap-0.5 text-[9px]">
                            <Clock className="w-3 h-3" /> {mod.duration}
                          </span>
                          <span className="text-amber-500 font-bold flex items-center gap-0.5">
                            +{mod.xpValue} XP
                          </span>
                        </div>
                      </div>
                    </div>
                  </foreignObject>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* EXPANDED INTERACTIVE WORKSPACE CARD DETAILS */}
      {(() => {
        // Find selected node detail state
        const detailModId = activeModuleId || activePath.modules[0].id;
        const detailMod = activePath.modules.find(m => m.id === detailModId) || activePath.modules[0];
        const isCompleted = user.completedModules.includes(detailMod.id);
        const isLocked = isModuleLocked(detailMod.id);
        const prereq = getPrerequisiteDetails(detailMod.id);

        return (
          <div className={`p-5 rounded-2xl border text-left ${
            darkMode ? 'bg-[#0f0e0d] border-redwood-900/60' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-orared-500/10 text-orared-500 font-bold">
                    {activePath.difficulty} Course Detail
                  </span>
                  <span className="text-xs text-slate-400">• Estimated Master Period: {detailMod.duration}</span>
                </div>
                <h3 className="text-lg font-extrabold tracking-tight dark:text-white text-slate-950 flex items-center gap-2">
                  {detailMod.title}
                </h3>
              </div>
              
              <div className="flex flex-wrap items-center gap-2.5">
                {isCompleted ? (
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-emerald-500/10 text-emerald-400 flex items-center gap-1 border border-emerald-500/20">
                    <CheckCircle2 className="w-4 h-4" /> Certification Step Complete
                  </span>
                ) : isLocked ? (
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-slate-800 text-slate-400 flex items-center gap-1 border border-slate-700/10">
                    <Lock className="w-3.5 h-3.5" /> Prerequisites Missing
                  </span>
                ) : (
                  <span className="px-3 py-1 text-xs font-bold rounded-full bg-amber-500/10 text-amber-500 flex items-center gap-1 border border-amber-500/20">
                    <Play className="w-3.5 h-3.5 text-amber-500" /> Active Syllabus Node
                  </span>
                )}
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              {detailMod.description}
            </p>

            {/* PREREQUISITE WARNING BANNER */}
            {prereq && (
              <div className={`p-3 rounded-xl border mb-4 flex items-center gap-3 ${
                isLocked 
                  ? darkMode 
                    ? 'bg-orared-950/30 border-orared-500/25 text-slate-200/90' 
                    : 'bg-orared-50/70 border-orared-200 text-orared-800'
                  : darkMode 
                    ? 'bg-emerald-950/25 border-emerald-500/25 text-emerald-200/90'
                    : 'bg-emerald-50/80 border-emerald-200 text-emerald-800'
              }`}>
                {isLocked ? (
                  <Lock className="w-5 h-5 shrink-0 text-orared-500" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-500" />
                )}
                <div className="text-xs text-left">
                  <span className="font-bold block">
                    {isLocked ? "PREREQUISITE LOCKED" : "PREREQUISITE MET ✔"}
                  </span>
                  This module builds directly upon SQL concepts completed inside{' '}
                  <span className="font-mono text-[11px] underline decor-dotted">
                    "{prereq.title}"
                  </span>{' '}
                  from the the <strong className="font-extrabold">{prereq.pathTitle}</strong> track.
                </div>
              </div>
            )}

            {/* LABS AND ACTIONS */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3.5 border-t border-slate-800/10 dark:border-slate-800/40">
              <div className="flex items-center gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block pb-0.5">Hands-on Labs</span>
                  <span className="font-bold dark:text-slate-200 text-slate-800 flex items-center gap-1">
                    <Database className="w-3.5 h-3.5 text-amber-500" />
                    {detailMod.labs?.length || 0} Practical Exercises
                  </span>
                </div>
                <div className="border-l dark:border-slate-800 border-slate-200 pl-4">
                  <span className="text-slate-400 block pb-0.5">Syllabus Reward</span>
                  <span className="font-bold text-amber-500 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    +{detailMod.xpValue} System XP
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => handleLaunchModule(detailMod.id)}
                  className="px-4 py-2 text-xs font-bold font-mono tracking-wide rounded-xl bg-orared-600 hover:bg-orared-500 text-white flex items-center gap-1.5 shadow-lg shadow-orared-600/10 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                >
                  Configure Laboratory Tasks
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
