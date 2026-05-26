import React, { useState } from 'react';
import { 
  Linkedin, 
  Mail, 
  Award, 
  Sparkles, 
  Send, 
  Database,
  Globe,
  Star,
  BookOpen
} from 'lucide-react';
import { FOUNDER_INFO } from '../data';

interface AboutViewProps {
  darkMode: boolean;
  addNotification: (title: string, msg: string, cat: string) => void;
}

export default function AboutView({ darkMode, addNotification }: AboutViewProps) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Syllabus Enquiry', message: '' });
  const [sentMessage, setSentMessage] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSentMessage(true);
    addNotification("Contact Form Submitted", "Nagendrababu Guda will get back to you! Email sent to nagendraji.dba@gmail.com", "system");
    setTimeout(() => {
      setSentMessage(false);
      setFormData({ name: '', email: '', subject: 'Syllabus Enquiry', message: '' });
    }, 4000);
  };

  return (
    <div className="space-y-12 py-4" id="about-hub-view">
      
      {/* 1. FOUNDER HERO PROFILE PANEL */}
      <section className={`p-6 sm:p-10 rounded-3xl border text-left overflow-hidden relative ${
        darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-200 shadow-xl'
      }`}>
        <div className="absolute top-0 right-0 w-80 h-80 bg-orared-650/5 rounded-full blur-3xl" />
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
          {/* Photo */}
          <div className="md:col-span-3 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-orared-500 to-amberwood-500 rounded-2xl blur opacity-70 group-hover:opacity-100 transition duration-1000" />
              <img 
                src={FOUNDER_INFO.photo} 
                className="w-48 h-48 rounded-2xl border border-redwood-300 dark:border-redwood-800 object-cover relative z-10 shadow-2xl" 
                alt="Nagendrababu Guda - Founder & Principal Oracle Architect"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Intro Information */}
          <div className="md:col-span-9 space-y-4 text-left">
            <div>
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-orared-600 dark:text-orared-500 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-amberwood-500" /> FOUNDER & ARCHITECT
              </span>
              <h2 className="text-2xl sm:text-3xl font-black">{FOUNDER_INFO.name}</h2>
              <p className="text-xs text-slate-400 font-medium font-mono mt-0.5">{FOUNDER_INFO.role}</p>
            </div>

            <p className="text-xs sm:text-sm text-slate-350 dark:text-slate-300 text-slate-650 font-medium leading-relaxed italic">
              "ORA HUB was founded by Nagendrababu Guda with the vision of building a complete, enterprise-grade Oracle DBA knowledge platform for beginners, professionals, and database administrators, converting deep system outages into highly structured educational playbooks."
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              <a 
                href={FOUNDER_INFO.linkedIn}
                target="_blank" 
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-slate-850 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 font-bold text-xs text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Linkedin className="w-4 h-4 text-blue-400" /> Connecting LinkedIn
              </a>

              <a 
                href={`mailto:${FOUNDER_INFO.email}`}
                className="px-4 py-2 rounded-lg bg-orared-500/10 text-orared-600 dark:text-orared-500 border border-orared-500/20 hover:bg-orared-500/15 font-bold text-xs flex items-center gap-1.5 transition-colors"
              >
                <Mail className="w-4 h-4" /> nagendraji.dba@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISION & TIMELINE PROFILE TABS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
        {/* Journey checklist */}
        <div className={`p-6 sm:p-8 rounded-3xl border space-y-5 ${
          darkMode ? 'bg-slate-950/40 border-slate-900' : 'bg-white border-slate-200'
        }`}>
          <h3 className="font-extrabold text-lg flex items-center gap-1.5">
            <Award className="w-5 h-5 text-amber-500" /> Professional Experience Journey
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Curated over years of high-volume engineering operations inside finance and cloud clusters:
          </p>

          <div className="space-y-4">
            {FOUNDER_INFO.journey.map((item, id) => (
              <div key={id} className="flex gap-3 text-xs leading-relaxed text-slate-400">
                <span className="w-5 h-5 rounded-md bg-orared-500/10 text-orared-600 dark:text-orared-500 font-mono font-bold flex-none flex items-center justify-center">
                  0{id + 1}
                </span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission card */}
        <div className={`p-6 sm:p-8 rounded-3xl border space-y-4 ${
          darkMode ? 'bg-slate-950/40 border-slate-900' : 'bg-white border-slate-200'
        }`}>
          <h3 className="font-extrabold text-lg flex items-center gap-1.5">
            <Globe className="w-5 h-5 text-orared-600 dark:text-orared-500" /> Mission & Vision
          </h3>
          <p className="text-xs sm:text-sm text-slate-350 dark:text-slate-300 text-slate-650 font-medium leading-relaxed">
            {FOUNDER_INFO.mission}
          </p>

          <div className="p-4 rounded-xl border dark:border-slate-900 border-slate-100 bg-slate-50 dark:bg-slate-950/40 flex items-start gap-3 mt-4 text-xs">
            <span className="w-4 h-4 bg-emerald-550/15 text-emerald-500 font-bold flex-none flex items-center justify-center text-sm">✓</span>
            <div>
              <strong className="dark:text-slate-200 text-slate-800 font-bold block mb-0.5">Enterprise Ready</strong>
              <p className="text-[11.5px] text-slate-400 leading-relaxed">Each playbook matches critical security parameters used by actual enterprise database administrators.</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CONTACT FORM / SUBMISSION CHANNELS */}
      <section className={`p-6 sm:p-8 rounded-3xl border text-left ${
        darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-200 shadow-xl'
      }`}>
        <div className="max-w-2xl text-left space-y-2 mb-8">
          <span className="text-xs text-orared-600 dark:text-orared-500 font-bold tracking-widest font-mono uppercase block">REACH OUT</span>
          <h3 className="font-bold text-lg sm:text-xl">DBA Advisor Query Channel</h3>
          <p className="text-slate-400 text-xs">Send custom diagnostic proposals, course syllabus validations, or enterprise collaboration details.</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4 col-span-1">
            <div>
              <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">STUDENT FULL NAME</label>
              <input
                type="text"
                required
                placeholder="Ramesh Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className={`w-full p-2.5 text-xs rounded-xl border outline-none ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50/70 border-slate-200 text-slate-800'
                }`}
              />
            </div>

            <div>
              <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">EMAIL ADDRESS</label>
              <input
                type="email"
                required
                placeholder="ramesh@dbas.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className={`w-full p-2.5 text-xs rounded-xl border outline-none ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50/70 border-slate-200 text-slate-800'
                }`}
              />
            </div>

            <div>
              <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">REASON FOR ADVISING</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className={`w-full p-2.5 text-xs rounded-xl border outline-none ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50/70 border-slate-200 text-slate-800'
                }`}
              >
                <option>Syllabus Enquiry</option>
                <option>Emergency Script Review</option>
                <option>Enterprise Collaboration</option>
                <option>Other Other</option>
              </select>
            </div>
          </div>

          <div className="space-y-4 col-span-1 flex flex-col justify-between">
            <div>
              <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">QUERY SPECIFICATION</label>
              <textarea
                required
                rows={5}
                placeholder="Type your question or request parameters here..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className={`w-full p-2.5 text-xs rounded-xl border outline-none ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50/70 border-slate-200 text-slate-800'
                }`}
              />
            </div>

            <button
              type="submit"
              disabled={sentMessage}
              className="w-full py-3.5 rounded-xl bg-orared-600 hover:bg-orared-550 font-bold text-xs text-white flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md shadow-orared-600/10"
            >
              {sentMessage ? (
                <>
                  <span>Message Sent successfully! SCN Logged</span>
                </>
              ) : (
                <>
                  <span>Dispatch Query to Nagendrababu</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      </section>

    </div>
  );
}
