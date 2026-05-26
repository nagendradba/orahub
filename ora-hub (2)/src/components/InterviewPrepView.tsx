import React, { useState } from 'react';
import { 
  Award, 
  Search, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Flame, 
  Sparkles, 
  CheckCircle2, 
  RefreshCw,
  Trophy,
  Filter
} from 'lucide-react';
import { InterviewQuestion } from '../types';

interface InterviewPrepViewProps {
  questions: InterviewQuestion[];
  updateUserStats: (xp: number, doneModId: string) => void;
  darkMode: boolean;
}

export default function InterviewPrepView({
  questions,
  updateUserStats,
  darkMode
}: InterviewPrepViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Mock quiz state
  const [quizActive, setQuizActive] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedAns, setSelectedAns] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const categories = ['All', 'Oracle DBA', 'SQL', 'PL/SQL', 'RAC', 'Data Guard', 'GoldenGate', 'Performance Tuning'];

  // Filter QA pool
  const filteredQList = questions.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.detailedAnswer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || q.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleToggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
    // Award minor XP for reading answers
    if (expandedId !== id) {
      updateUserStats(5, "");
    }
  };

  // Mock Quiz Questions
  const mockQuizQA = [
    {
      q: "Which dynamic routing path parameter stores the exact redo logs shipping lag in Data Guard configurations?",
      options: ["v$log", "v$dataguard_stats", "v$database", "v$archive_gap"],
      correct: 1,
      exp: "v$dataguard_stats measures latency metrics including transport lag and apply lag continuously."
    },
    {
      q: "If transactions fail due to full FRA space allocations, what emergency dynamic parameter should you expand?",
      options: ["db_recovery_file_dest_size", "db_create_file_dest", "undo_retention", "control_files"],
      correct: 0,
      exp: "Increasing db_recovery_file_dest_size immediately grants more space, allowing the Archiver process to resume writes."
    },
    {
      q: "What cluster processor is charged with Voting Files checks and active membership lock allocations?",
      options: ["LMON", "CSSD", "CRSD", "EVMD"],
      correct: 1,
      exp: "CSSD (Cluster Synchronization Services Daemon) handles core node membership locking, preventing split brain scenarios."
    }
  ];

  const handleQuizAnswer = (idx: number) => {
    if (selectedAns !== null) return;
    setSelectedAns(idx);
    if (idx === mockQuizQA[quizIndex].correct) {
      setQuizScore(prev => prev + 1);
      updateUserStats(15, ""); // Earn 15 XP per correct response
    }
  };

  const handleNextQuiz = () => {
    setSelectedAns(null);
    if (quizIndex < mockQuizQA.length - 1) {
      setQuizIndex(prev => prev + 1);
    } else {
      setQuizDone(true);
      // Extra reward XP upon finishing test successfully
      updateUserStats(30, "");
    }
  };

  const handleRestartQuiz = () => {
    setQuizIndex(0);
    setSelectedAns(null);
    setQuizScore(0);
    setQuizDone(false);
    setQuizActive(true);
  };

  return (
    <div className="space-y-12 text-left py-4" id="interview-prep-view">
      
      {/* HEADER TIER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b dark:border-slate-800 border-slate-200">
        <div className="text-left">
          <h1 className="text-3xl font-extrabold tracking-tight">Interview Preparation</h1>
          <p className="text-slate-400 text-xs mt-1">Study advanced real-world concepts or complete interactive test validations.</p>
        </div>

        {/* Action button to launch test model */}
        <button
          onClick={() => { setQuizActive(!quizActive); setQuizIndex(0); setQuizDone(false); setSelectedAns(null); }}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-orared-600 to-orared-500 hover:opacity-95 text-white font-bold text-xs flex items-center gap-2 transform hover:-translate-y-0.5 transition-all w-fit shadow-md shadow-orared-555/10 active:scale-95"
        >
          <Flame className="w-4 h-4 text-amber-400 animate-pulse" />
          {quizActive ? "Close Interactive Mock Test" : "Launch Interactive Mock Test (+30 XP BONUS)"}
        </button>
      </div>

      {/* INTERACTIVE MOCK QUIZ PANEL */}
      {quizActive && (
        <div className="p-6 rounded-3xl border border-orared-500/10 bg-gradient-to-tr dark:from-slate-950 dark:to-slate-900 from-slate-50 to-white relative overflow-hidden" id="interactive-interview-test">
          <div className="absolute top-0 right-0 w-36 h-36 bg-orared-600/5 rounded-full blur-2xl" />
          
          <div className="flex items-center gap-2 text-xs text-orared-500 font-bold mb-4 font-mono">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>ORA HUB CERTIFIED MOCK CHALLENGE</span>
          </div>

          {!quizDone ? (
            <div className="space-y-6">
              <div className="flex justify-between text-xs text-slate-400">
                <span>QUESTION {quizIndex + 1} OF {mockQuizQA.length}</span>
                <span>Current Score: <strong className="text-emerald-500">{quizScore} / {mockQuizQA.length}</strong></span>
              </div>

              <h4 className="font-extrabold text-base">{mockQuizQA[quizIndex].q}</h4>

              <div className="space-y-2 max-w-2xl">
                {mockQuizQA[quizIndex].options.map((option, oIdx) => {
                  const isSelected = selectedAns === oIdx;
                  const isCorrect = oIdx === mockQuizQA[quizIndex].correct;
                  
                  let optStyle = 'border-slate-300 bg-white hover:bg-slate-50 text-slate-700';
                  if (darkMode) {
                    optStyle = 'border-slate-800 bg-slate-950/20 hover:bg-slate-900 text-slate-300';
                  }

                  if (selectedAns !== null) {
                    if (isCorrect) {
                      optStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-500 font-bold';
                    } else if (isSelected) {
                      optStyle = 'border-orared-500 bg-orared-500/10 text-orared-500 font-bold';
                    } else {
                      optStyle = 'border-inherit opacity-45';
                    }
                  }

                  return (
                    <div
                      key={oIdx}
                      onClick={() => handleQuizAnswer(oIdx)}
                      className={`p-3.5 rounded-xl border flex items-center gap-3 text-xs sm:text-sm font-medium cursor-pointer transition-all ${optStyle}`}
                    >
                      <span className="w-5 h-5 rounded-full border dark:border-slate-800 text-[10px] flex items-center justify-center font-bold font-mono">
                        {oIdx + 1}
                      </span>
                      <span>{option}</span>
                    </div>
                  );
                })}
              </div>

              {selectedAns !== null && (
                <div className="p-4 rounded-xl border dark:border-emerald-500/10 bg-emerald-500/5 text-xs text-slate-400 text-left">
                  <strong className="text-emerald-500 font-bold block mb-1">Architect Insight:</strong>
                  {mockQuizQA[quizIndex].exp}
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  onClick={handleNextQuiz}
                  disabled={selectedAns === null}
                  className="px-5 py-2 rounded-lg bg-orared-600 hover:bg-orared-500 disabled:opacity-45 disabled:pointer-events-none text-white text-xs font-bold font-mono transition-transform active:scale-95 shadow-md shadow-orared-555/10"
                >
                  {quizIndex < mockQuizQA.length - 1 ? "NEXT EXAM QUERY" : "CONCLUDE EXAM"}
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
                <Trophy className="w-8 h-8" />
              </div>
              <div>
                <h4 className="font-extrabold text-xl">Exam Completed successfully!</h4>
                <p className="text-slate-400 text-xs mt-1">
                  You successfully parsed the diagnostic exam. Total Score: <strong className="text-emerald-500 font-black">{quizScore} / {mockQuizQA.length}</strong>
                </p>
                <p className="text-[10px] text-amber-500 font-bold mt-2 font-mono">Mastery Completed: +30 XP added!</p>
              </div>
              <button
                onClick={handleRestartQuiz}
                className="px-4 py-2 rounded-lg dark:bg-slate-850 bg-slate-200 text-xs font-bold hover:scale-105 transition-transform"
              >
                Restart Test Challenge
              </button>
            </div>
          )}
        </div>
      )}

      {/* CORE INT PREP SEARCH & SELECTOR SECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT FILTERS */}
        <div className="lg:col-span-3 space-y-4">
          <label className="text-[10px] font-mono font-bold text-slate-500 tracking-wider flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> SUBJECT CHECKS
          </label>
          <div className="flex flex-col gap-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`w-full text-left px-4 py-2 text-xs font-bold rounded-lg border transition-all ${
                  selectedCategory === cat
                    ? 'border-orared-500 bg-orared-500/10 text-orared-500'
                    : darkMode 
                      ? 'border-slate-900 bg-slate-950/20 hover:bg-slate-900 text-slate-400' 
                      : 'border-slate-250 bg-white hover:bg-slate-50 text-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT QUESTIONS STREAM */}
        <div className="lg:col-span-9 space-y-4">
          
          {/* Inner Search Bar */}
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-slate-400" />
            </span>
            <input
              type="text"
              placeholder="Search interview queries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border outline-none transition-colors focus:border-orared-500 ${
                darkMode 
                  ? 'bg-slate-950/80 border-slate-900 text-slate-100 placeholder-slate-500' 
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>

          {/* QA Accordions */}
          <div className="space-y-3">
            {filteredQList.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                No preparation questions match current search tags.
              </div>
            ) : (
              filteredQList.map(q => {
                const isExpanded = expandedId === q.id;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl border transition-all duration-300 ${
                      isExpanded 
                        ? 'border-orared-500 bg-orared-50/[0.15] dark:bg-slate-900/40 shadow-xl shadow-orared-500/5' 
                        : darkMode 
                          ? 'border-slate-800 bg-slate-950 hover:border-slate-705 hover:shadow-md' 
                          : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'
                    }`}
                  >
                    {/* Header trigger */}
                    <div
                      onClick={() => handleToggleExpand(q.id)}
                      className="p-4.5 flex items-center justify-between gap-4 cursor-pointer select-none"
                    >
                      <div className="text-left space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                            darkMode ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {q.category}
                          </span>
                          <span className={`text-[9px] font-mono font-bold ${
                            q.difficulty === 'Beginner' ? 'text-emerald-500' :
                            q.difficulty === 'Intermediate' ? 'text-amber-500' : 'text-orared-505'
                          }`}>
                            {q.difficulty}
                          </span>
                        </div>
                        <h4 className={`font-extrabold text-sm sm:text-base tracking-tight leading-snug ${
                          darkMode ? 'text-white' : 'text-slate-850'
                        }`}>{q.question}</h4>
                      </div>
                      
                      <div className={`p-2 rounded-xl flex-none ${
                        darkMode ? 'bg-slate-900 text-slate-200 hover:text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}>
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>

                    {/* Expandable answer panels */}
                    {isExpanded && (
                      <div className={`px-5 pb-6 border-t pt-5 text-left text-xs sm:text-sm space-y-5 ${
                        darkMode ? 'border-slate-900 text-slate-200' : 'border-slate-150 text-slate-700'
                      }`}>
                        <div className={`p-4 rounded-xl border ${
                          darkMode ? 'border-amber-500/20 bg-amber-500/5 text-slate-200' : 'border-amber-500/10 bg-amber-500/5 text-slate-800'
                        } leading-relaxed`}>
                          <strong className="text-amber-500 font-extrabold flex items-center gap-1.5 mb-1.5 text-xs tracking-wider">
                            <CheckCircle2 className="w-4 h-4 text-amber-500" /> EXECUTIVE EXAM ANSWER SUMMARY:
                          </strong>
                          <span className="font-semibold">{q.answerSummary}</span>
                        </div>
                        
                        <div className={`text-xs sm:text-sm sm:leading-relaxed space-y-3 font-medium font-sans leading-relaxed whitespace-pre-wrap ${
                          darkMode ? 'text-slate-300' : 'text-slate-600'
                        }`}>
                          {q.detailedAnswer}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
