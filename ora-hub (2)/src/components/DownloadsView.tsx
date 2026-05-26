import React, { useState } from 'react';
import { 
  Download, 
  FileText, 
  Layers, 
  CheckCircle2, 
  Search, 
  HelpCircle, 
  ExternalLink,
  ChevronDown,
  Info,
  Award
} from 'lucide-react';
import { DownloadMaterial } from '../types';

interface DownloadsViewProps {
  materials: DownloadMaterial[];
  updateUserStats: (xp: number, doneModId: string) => void;
  darkMode: boolean;
}

export default function DownloadsView({
  materials,
  updateUserStats,
  darkMode
}: DownloadsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadLogs, setDownloadLogs] = useState<Record<string, number>>({});

  const handleDownload = (mat: DownloadMaterial) => {
    // Generate text/plain raw download package dynamically
    const element = document.createElement("a");
    const docMeta = `--- ORA HUB DIGITAL RESOURCE ---\nTitle: ${mat.title}\nFormat: ${mat.type}\nCreated For: Oracle Professionals & DBAs\n\n=======================================\nMATERIAL SUMMARY / SUBJECT INFORMATION\n=======================================\n${mat.description}\n\n[PRO-ARCHITECT METRICS LOGS]\nFile Size: ${mat.fileSize}\nDownload Time: ${new Date().toISOString()}`;
    const file = new Blob([docMeta], {type: 'text/plain'});
    element.href = URL.createObjectURL(file);
    element.download = `${mat.title.toLowerCase().replace(/\s+/g, "_")}.txt`;
    document.body.appendChild(element);
    element.click();

    // Increment local state counters
    setDownloadLogs(prev => ({
      ...prev,
      [mat.id]: (prev[mat.id] || mat.downloadsCount) + 1
    }));

    // Gained student rewards!
    updateUserStats(10, "");
    alert(`Success: Download initialized for "${mat.title}". +10 Academy XP granted!`);
  };

  const getDocIcon = (type: string) => {
    switch (type) {
      case 'Architecture Diagram': return Layers;
      case 'Checklist': return CheckCircle2;
      default: return FileText;
    }
  };

  const filteredMaterials = materials.filter(mat => 
    mat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mat.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    mat.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 text-left py-4" id="downloads-container">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Downloads Center</h1>
        <p className="text-slate-400 text-xs mt-1">Acquire reference manuals, checklist parameters, and custom diagram flow structures.</p>
      </div>

      {/* Inner search box */}
      <div className="relative max-w-lg">
        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <Search className="w-4 h-4 text-slate-400" />
        </span>
        <input
          type="text"
          placeholder="Search diagrams, guides, checklists..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={`w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border outline-none transition-colors focus:border-orared-500 ${
            darkMode 
              ? 'bg-slate-950/80 border-slate-900 text-slate-100 placeholder-slate-500' 
              : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
          }`}
        />
      </div>

      {/* Grid of resources */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredMaterials.length === 0 ? (
          <div className="p-8 text-center text-xs text-slate-400 col-span-3">
            No materials matching search tags.
          </div>
        ) : (
          filteredMaterials.map(mat => {
            const IconComponent = getDocIcon(mat.type);
            const downloadsCount = downloadLogs[mat.id] || mat.downloadsCount;
            
            return (
              <div 
                key={mat.id}
                className={`p-6 rounded-3xl border flex flex-col justify-between transition-all hover:-translate-y-1 ${
                  darkMode 
                    ? 'bg-slate-950/40 border-slate-900 hover:border-slate-850' 
                    : 'bg-white border-slate-200 hover:shadow-xl'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="p-2.5 rounded-xl bg-orared-500/10 text-orared-550">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-500/5 px-2 py-0.5 rounded">
                      {mat.fileSize}
                    </span>
                  </div>

                  <div className="text-left space-y-1">
                    <span className="text-[10px] text-orared-500 font-mono font-bold tracking-widest uppercase block">{mat.type}</span>
                    <h3 className="font-bold text-sm leading-tight dark:text-slate-100 text-slate-900">{mat.title}</h3>
                    <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">{mat.description}</p>
                  </div>
                </div>

                <div className="border-t dark:border-slate-850 border-slate-100 mt-6 pt-4 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-400 font-medium font-mono text-[10.5px]">{downloadsCount} uses</span>
                  <button
                    onClick={() => handleDownload(mat)}
                    className="px-3.5 py-1.5 rounded-lg bg-orared-600 hover:bg-orared-500 font-bold text-white flex items-center gap-1 cursor-pointer select-none transition-colors text-xs shadow-md shadow-orared-550/10 active:scale-95"
                  >
                    Fetch Materials
                    <Download className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* DBA Checklists section */}
      <section className={`p-6 sm:p-8 rounded-3xl border text-left ${
        darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-200'
      }`}>
        <div className="max-w-2xl text-left space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs text-orared-500 font-bold tracking-wider uppercase">
            <Info className="w-4 h-4 scale-95" />
            Standard DBA Installation Verification Checklist
          </div>
          <h3 className="font-bold text-lg sm:text-xl">Enterprise System Deployment Checklist Parameters</h3>
          <p className="text-slate-400 text-xs">Essential steps that should be reviewed prior to starting heavy production SQL modifications.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {[
            { tag: "Linux OS Kernel", parameter: "Verify transparent hugepages is set to madvise or disabled to prevent SGA locking." },
            { tag: "Oracle Inventory", parameter: "Assign dedicated execution privileges (oinstall, dba) on Oracle homes." },
            { tag: "Disk Allocation", parameter: "Ensure separate underlying ASM diskgroups (+DATA, +FRA) exist." },
            { tag: "Memory Settings", parameter: "Verify lock SGA boundaries inside operating system limits (limits.conf)." }
          ].map((param, index) => (
            <div key={index} className="p-4 rounded-xl border dark:border-slate-900 border-slate-100 bg-slate-50 dark:bg-slate-950/40 flex items-start gap-3.5 text-xs">
              <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-500 flex-none flex items-center justify-center font-bold">✓</span>
              <div>
                <strong className="dark:text-slate-200 text-slate-800 font-bold block mb-0.5">{param.tag}</strong>
                <p className="text-slate-400 leading-relaxed">{param.parameter}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
