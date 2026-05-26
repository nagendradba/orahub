import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { UserProfile } from '../types';

interface AuthModalProps {
  user: UserProfile;
  saveUser: (newUser: UserProfile) => void;
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
}

export default function AuthModal({
  user,
  saveUser,
  isOpen,
  onClose,
  darkMode
}: AuthModalProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [role, setRole] = useState(user.role);
  const [avatar, setAvatar] = useState(user.avatar);

  if (!isOpen) return null;

  const avatarsList = [
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?fit=facearea&facepad=2&w=128&h=128&q=80", // male avatar
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?fit=facearea&facepad=2&w=128&h=128&q=80", // female avatar
    "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?fit=facearea&facepad=2&w=128&h=128&q=80", // tech avatar
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=facearea&facepad=2&w=128&h=128&q=80"  // corporate manager avatar
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveUser({
      ...user,
      name,
      email,
      role,
      avatar
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className={`w-full max-w-md p-6 rounded-3xl border text-left space-y-4 ${
        darkMode ? 'bg-slate-950 border-slate-850' : 'bg-white border-slate-200 text-slate-900'
      }`} id="auth-modal-window">
        
        <div className="flex justify-between items-center">
          <h3 className="font-extrabold text-base">Setup ORA HUB Profile</h3>
          <button onClick={onClose} className="p-1 hover:bg-slate-500/10 rounded">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
          
          {/* Avatar chooser */}
          <div className="space-y-1">
            <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">SELECT DB AVATAR</label>
            <div className="flex gap-2.5">
              {avatarsList.map((avUrl, i) => (
                <div 
                  key={i}
                  onClick={() => setAvatar(avUrl)}
                  className={`w-12 h-12 rounded-xl overflow-hidden cursor-pointer relative border-2 ${
                    avatar === avUrl ? 'border-orared-500' : 'border-transparent'
                  }`}
                >
                  <img src={avUrl} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                  {avatar === avUrl && (
                    <div className="absolute inset-0 bg-orared-500/25 flex items-center justify-center text-white">
                      <Check className="w-4 h-4 text-white font-bold" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">LEARNER NAME</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full p-2.5 rounded-xl border outline-none ${
                darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-250 text-slate-900'
              }`}
            />
          </div>

          <div>
            <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">EMAIL ADDRESS</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full p-2.5 rounded-xl border outline-none ${
                darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-250 text-slate-900'
              }`}
            />
          </div>

          <div>
            <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">DBA SPECIALIZATION LEVEL</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className={`w-full p-2.5 rounded-xl border outline-none ${
                darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-250 text-slate-900'
              }`}
            >
              <option>Oracle Enthusiast</option>
              <option>Junior Database Administrator</option>
              <option>Core Oracle DBA Professional</option>
              <option>Senior Solutions Cluster Architect</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-orared-600 hover:bg-orared-500 font-bold text-white text-xs transition-colors duration-250 shadow-md shadow-orared-500/10 active:scale-[0.98]"
          >
            Save Profile Progress Progress
          </button>

        </form>

      </div>
    </div>
  );
}
