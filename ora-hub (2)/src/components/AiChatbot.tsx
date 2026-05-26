import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  X, 
  MessageSquare,
  MessageCircle,
  Database, 
  Terminal, 
  RefreshCw,
  HelpCircle,
  Clock
} from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AiChatbotProps {
  darkMode: boolean;
}

export default function AiChatbot({ darkMode }: AiChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: "Hello! I am ORA HUB's AI Database Assistant trained on Oracle principles. How can I help you resolve production outages, write diagnostic queries, tune SQL, or design RAC environments today?" 
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const initialPrompts = [
    { title: "Diagnose ORA-01555", query: "Can you explain how to troubleshoot and resolve 'ORA-01555: snapshot too old' error in Oracle?" },
    { title: "Monitor Tablespace", query: "Could you write a DBA SQL script to monitor tablespace percentage usage and datafile locations?" },
    { title: "Standby Apply Lag", query: "What commands are used to check and remediate Managed Recovery (MRP) replication lag on Active Data Guard?" },
    { title: "Cache Fusion RAC", query: "Explain what Cache Fusion does in Oracle Real Application Clusters (RAC)." }
  ];

  // Auto-scroll on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, loading]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim() || loading) return;

    const userMessage: Message = { role: 'user', content: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...messages, userMessage] })
      });

      const data = await response.json();
      
      if (data.error) {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: `Oracle Interconnect Alert: ${data.error}` 
        }]);
      } else {
        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: data.text || "No response received." 
        }]);
      }
    } catch (e: any) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: `Emergency Interconnect Timeout: Failed to reach ORA HUB mind. Check if the server is healthy.` 
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" id="orahub-ai-floater">
      {/* 1. FLOATING CHAT BALL BUTTON */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="p-4 rounded-full bg-[#25D366] hover:bg-[#128C7E] shadow-2xl text-white transform hover:scale-105 active:scale-95 transition-all flex items-center gap-2 border border-green-500/25 group select-none animate-bounce"
          id="chatbot-floating-button"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="font-bold text-sm pr-1">WhatsApp</span>
        </button>
      )}

      {/* 2. CHAT DRAWER PANEL WINDOW */}
      {isOpen && (
        <div className={`w-96 max-w-[calc(100vw-2rem)] h-[540px] rounded-3xl border flex flex-col shadow-2xl relative overflow-hidden transform duration-200 ${
          darkMode 
            ? 'bg-slate-950 border-slate-850' 
            : 'bg-white border-slate-200'
        }`} id="chatbot-drawer-window">
          
          {/* Header */}
          <div className="p-4 border-b dark:border-slate-900 border-slate-200 bg-orared-600 flex items-center justify-between text-white bg-gradient-to-r from-orared-700 to-orared-600 shadow-md">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 animate-spin-slow" />
              <div>
                <h4 className="font-extrabold text-xs">ORA HUB AI Mentor</h4>
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  <span className="text-[9px] font-mono tracking-wide text-slate-200">Online DB Expert</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded hover:bg-white/10 text-white/80 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body dialog stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 text-xs select-text text-left dark:bg-slate-950/20 bg-slate-50">
            {messages.map((m, idx) => {
              const isUser = m.role === 'user';
              return (
                <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-3 rounded-2xl max-w-[85%] leading-relaxed whitespace-pre-wrap font-medium font-sans ${
                    isUser
                      ? 'bg-orared-600 text-white shadow-md shadow-orared-500/10'
                      : darkMode 
                        ? 'bg-slate-900 border border-slate-850 text-slate-250 text-slate-300 font-mono' 
                        : 'bg-white border border-slate-200 text-slate-700 font-mono shadow-sm'
                  }`}>
                    {m.content}
                  </div>
                </div>
              );
            })}

            {/* Loading sequence block */}
            {loading && (
              <div className="flex justify-start">
                <div className="p-3 rounded-2xl bg-slate-500/5 text-slate-400 border border-slate-500/5 flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Parsing database parameters...</span>
                </div>
              </div>
            )}
            
            <div ref={scrollRef} />
          </div>

          {/* Prebuilt Prompts Tray (only visible when loading is inactive and logs are default) */}
          {messages.length === 1 && !loading && (
            <div className="px-4 py-2 flex gap-1.5 overflow-x-auto border-t dark:border-slate-900 border-slate-150 bg-slate-50 dark:bg-slate-950/40 scrollbar-none">
              {initialPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p.query)}
                  className="flex-none px-3 py-1.5 rounded-lg border dark:border-slate-900 border-slate-200 dark:bg-slate-900/40 bg-white text-[10px] font-semibold text-slate-400 hover:text-orared-500 hover:border-orared-500/20 transition-all select-none"
                >
                  {p.title}
                </button>
              ))}
            </div>
          )}

          {/* Form input field */}
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}
            className="p-3.5 border-t dark:border-slate-900 border-slate-150 flex gap-2"
          >
            <input
              type="text"
              required
              disabled={loading}
              placeholder="Query tablespaces, backups, Data Guard..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className={`flex-1 p-2 bg-transparent text-xs rounded-xl border outline-none outline-0 transition-all ${
                darkMode 
                  ? 'border-slate-900 bg-slate-900 text-slate-100 focus:border-orared-500' 
                  : 'border-slate-200 bg-slate-50 text-slate-900 focus:border-orared-400'
              }`}
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2.5 rounded-xl bg-orared-650 hover:bg-orared-600 disabled:opacity-45 text-white flex-none transition-colors duration-250 cursor-pointer shadow-md shadow-orared-500/10 active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
}
