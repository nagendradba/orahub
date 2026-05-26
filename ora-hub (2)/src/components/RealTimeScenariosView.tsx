import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Activity, 
  AlertOctagon, 
  ChevronRight, 
  Terminal, 
  BookOpen, 
  Activity as Heartbeat, 
  Copy, 
  Check, 
  ArrowRight,
  HelpCircle
} from 'lucide-react';
import { TroubleshootingScenario } from '../types';

interface RealTimeScenariosViewProps {
  scenarios: TroubleshootingScenario[];
  updateUserStats: (xp: number, doneModId: string) => void;
  darkMode: boolean;
}

export default function RealTimeScenariosView({
  scenarios,
  updateUserStats,
  darkMode
}: RealTimeScenariosViewProps) {
  const [activeScenarioId, setActiveScenarioId] = useState<string>(scenarios[0].id);
  const [copiedResCode, setCopiedResCode] = useState(false);

  const activeScenario = scenarios.find(s => s.id === activeScenarioId) || scenarios[0];

  const handleCopyResolution = () => {
    if (activeScenario.resolutionCode) {
      navigator.clipboard.writeText(activeScenario.resolutionCode);
      setCopiedResCode(true);
      updateUserStats(10, ""); // XP gained for learning incidents
      setTimeout(() => setCopiedResCode(false), 2000);
    }
  };

  const severityColors = (sev: string) => {
    switch (sev) {
      case 'Critical': return 'bg-orared-500/10 text-orared-500 border-orared-500/20';
      case 'Major': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      default: return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left py-4" id="scenarios-view-container">
      {/* LEFT COLUMN: ACTIVE INCIDENTS INCIDENT LIST PANEL */}
      <div className="lg:col-span-4 space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Production Playbooks</h1>
          <p className="text-slate-400 text-xs mt-1">Isolate and resolve critical real-time database disaster recoveries.</p>
        </div>

        {/* Severity Indicators Info Box */}
        <div className="p-3.5 rounded-2xl border border-orared-500/15 bg-orared-500/5 text-xs text-slate-400 flex items-start gap-2.5">
          <ShieldAlert className="w-5 h-5 text-orared-555 flex-none animate-pulse" />
          <div className="space-y-0.5">
            <span className="font-bold text-slate-200">Production Incident Response:</span>
            <p>Diagnose dynamic locking hold-ups, disk leaks, and tablespace outages safely inside standard procedures.</p>
          </div>
        </div>

        {/* List of active scenarios */}
        <div className="space-y-2.5">
          {scenarios.map(sc => {
            const isSelected = sc.id === activeScenarioId;
            return (
              <div
                key={sc.id}
                onClick={() => setActiveScenarioId(sc.id)}
                className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-orared-500 bg-orared-500/5' 
                    : darkMode 
                      ? 'border-slate-850 hover:border-slate-800 hover:bg-slate-900/40 bg-slate-950/20' 
                      : 'border-slate-200 hover:bg-slate-50 bg-white'
                }`}
              >
                <div className="flex justify-between items-center mb-1.5">
                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${severityColors(sc.severity)} uppercase font-bold`}>
                    {sc.severity} ALERT
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">{sc.category}</span>
                </div>
                
                <h3 className="font-bold text-xs sm:text-sm line-clamp-1">{sc.title}</h3>
                <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{sc.problem}</p>

                <div className="flex items-center gap-1 text-[10px] text-orared-500 font-bold mt-3 hover:underline">
                  <span>Diagnose Plan</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: DETAILED DIAGNOSTICS & PLAYBOOK DATA */}
      <div className="lg:col-span-8 space-y-6">
        {activeScenario ? (
          <div className={`p-6 sm:p-8 rounded-3xl border space-y-8 ${
            darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-200 shadow-xl'
          }`} id="active-scenario-playbook-win">
            
            {/* Header Block */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b dark:border-slate-900 border-slate-200 pb-5">
              <div className="text-left space-y-1">
                <div className="flex items-center gap-2">
                  <span className={`text-xs font-mono px-2 py-0.5 rounded border ${severityColors(activeScenario.severity)} font-bold uppercase`}>
                    {activeScenario.severity} PRODUCTION LEVEL
                  </span>
                  <span className="text-xs text-slate-400 font-mono">• {activeScenario.category}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold">{activeScenario.title}</h2>
              </div>
            </div>

            {/* Incident Summary Card Panel */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-orared-500/15 bg-orared-500/5 text-xs text-left">
                <strong className="text-orared-500 font-bold flex items-center gap-1 mb-1.5">
                  <AlertOctagon className="w-4 h-4" /> THE PRODUCTION PROBLEM
                </strong>
                <p className="dark:text-slate-300 text-slate-700 font-medium">{activeScenario.problem}</p>
              </div>

              <div className="p-4 rounded-xl border dark:border-amber-500/10 bg-amber-500/5 text-xs text-left">
                <strong className="text-amber-500 font-bold flex items-center gap-1 mb-1.5">
                  <Activity className="w-4 h-4" /> UNDERLYING ROOT CAUSE
                </strong>
                <p className="dark:text-slate-300 text-slate-700 font-medium">{activeScenario.rootCause}</p>
              </div>
            </div>

            {/* Diagnostic Logs (Troubleshooting steps) */}
            <div className="space-y-4 text-left">
              <h4 className="font-bold text-sm dark:text-slate-200 text-slate-800 flex items-center gap-1.5">
                <Terminal className="w-4.5 h-4.5 text-orared-500" />
                Step-by-Step Diagnostic Procedures
              </h4>
              <ol className="space-y-2 list-none">
                {activeScenario.troubleshootingSteps.map((step, idx) => (
                  <li key={idx} className="p-3.5 rounded-xl border dark:border-slate-900 border-slate-100 bg-slate-50 dark:bg-slate-950/40 flex gap-3 text-xs text-slate-400 leading-relaxed">
                    <span className="w-5 h-5 rounded-full bg-orared-500/10 text-orared-500 flex-none flex items-center justify-center font-bold tracking-tight">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Active Resolution Code Blocks with Copy button */}
            {activeScenario.resolutionCode && (
              <div className="space-y-2 text-left">
                <div className="flex justify-between items-center bg-slate-900 p-2 border-t border-x border-slate-800 rounded-t-xl text-[10px] text-slate-400 font-mono">
                  <span>Emergency System Repair Commands</span>
                  <button
                    onClick={handleCopyResolution}
                    className="p-1 px-2 hover:bg-slate-800 rounded text-slate-300 flex items-center gap-1 transition-colors"
                  >
                    {copiedResCode ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span className="text-emerald-500 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Plan</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="p-4 rounded-b-xl bg-slate-950 border-b border-x border-slate-850 font-mono text-[11.5px] text-amber-500 overflow-x-auto leading-relaxed">
                  <code>{activeScenario.resolutionCode}</code>
                </pre>
              </div>
            )}

            {/* Prevention Best practices */}
            <div className="space-y-4 text-left border-t dark:border-slate-900 border-slate-200 pt-6">
              <h4 className="font-bold text-sm dark:text-slate-200 text-slate-800 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-emerald-500" />
                Architect's Long-Term Preventative Guidelines
              </h4>
              <ul className="space-y-2 list-none">
                {activeScenario.preventionTips.map((tip, idx) => (
                  <li key={idx} className="flex gap-2 items-start text-xs text-slate-400">
                    <ChevronRight className="w-4 h-4 text-emerald-500 flex-none mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        ) : (
          <div className="p-10 text-center text-slate-400">
            Please select an incident scenario from the on-call list to diagnose.
          </div>
        )}
      </div>
    </div>
  );
}
