import React, { useState } from 'react';
import { 
  Database, 
  Clock, 
  Award, 
  Download, 
  CheckCircle2, 
  ChevronRight, 
  ChevronDown,
  BookOpen,
  Sparkles,
  RefreshCw,
  Trophy,
  Lock,
  ArrowRight
} from 'lucide-react';
import { LearningPath, LearningModule, UserProfile } from '../types';
import InteractivePathMap from './InteractivePathMap';

interface LearningPathsViewProps {
  paths: LearningPath[];
  user: UserProfile;
  updateUserStats: (xp: number, completedModuleId: string, unlockedBadge?: string) => void;
  addNotification: (title: string, message: string, category: 'system' | 'badge' | 'forum') => void;
  darkMode: boolean;
}

export default function LearningPathsView({
  paths,
  user,
  updateUserStats,
  addNotification,
  darkMode
}: LearningPathsViewProps) {
  const [selectedPathId, setSelectedPathId] = useState<string>(paths[0].id);
  const [activeModuleId, setActiveModuleId] = useState<string | null>(paths[0].modules[0].id);

  const handleScrollToModule = (moduleId: string) => {
    const element = document.getElementById(`module-card-${moduleId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      const container = document.getElementById('learning-paths-container');
      if (container) {
        container.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };
  
  // Quiz state
  const [selectedQuestionIdx, setSelectedQuestionIdx] = useState<number>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({}); // qId -> selectedIndex
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);

  const activePath = paths.find(p => p.id === selectedPathId) || paths[0];
  const activeModule = activePath.modules.find(m => m.id === activeModuleId) || activePath.modules[0];

  const handleModuleClick = (modId: string) => {
    setActiveModuleId(modId);
    // Reset quiz state
    setSelectedQuestionIdx(0);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(null);
  };

  const handleLabToggle = (modId: string, labIdx: number) => {
    const key = `lab_completed_${modId}_${labIdx}`;
    const wasCompleted = localStorage.getItem(key) === 'true';
    if (!wasCompleted) {
      localStorage.setItem(key, 'true');
      updateUserStats(15, ""); // Award 15 XP for completing a hands-on lab
      addNotification("Lab Completed!", "Completed database lab task. +15 XP earned!", "system");
    } else {
      localStorage.removeItem(key);
      updateUserStats(-15, ""); // Deduct if unchecked
    }
  };

  const isLabCompleted = (modId: string, labIdx: number) => {
    return localStorage.getItem(`lab_completed_${modId}_${labIdx}`) === 'true';
  };

  const handleQuizAnswerSelect = (optionIdx: number) => {
    if (quizSubmitted) return;
    const currentQuizId = activeModule.quiz?.[selectedQuestionIdx]?.id || "";
    setQuizAnswers(prev => ({
      ...prev,
      [currentQuizId]: optionIdx
    }));
  };

  const handleSubmitQuiz = () => {
    if (!activeModule.quiz) return;
    setQuizSubmitted(true);
    
    let correctCount = 0;
    activeModule.quiz.forEach(q => {
      const selected = quizAnswers[q.id];
      if (selected === q.correctAnswerIndex) {
        correctCount++;
      }
    });

    setQuizScore(correctCount);

    const isPassed = correctCount === activeModule.quiz.length;
    const isModuleAlreadyDone = user.completedModules.includes(activeModule.id);

    if (isPassed && !isModuleAlreadyDone) {
      // Award major XP and complete module
      const xpAwarded = activeModule.xpValue;
      updateUserStats(xpAwarded, activeModule.id);
      addNotification(
        "Module Mastered!", 
        `You scored 100% on the ${activeModule.title} quiz! +${xpAwarded} XP awarded!`, 
        "system"
      );

      // Check if path is fully finished to unlock BADGE!
      const pathModules = activePath.modules.map(m => m.id);
      const userCompletedPathModules = [...user.completedModules, activeModule.id].filter(mid => pathModules.includes(mid));
      
      if (userCompletedPathModules.length === activePath.modules.length) {
        updateUserStats(100, "", activePath.badgeName);
        addNotification(
          "Badge Unlocked!", 
          `Unbelievable! You have unlocked the highly coveted '${activePath.badgeName}' certification badge!`, 
          "badge"
        );
      }
    }
  };

  const calculatePathProgress = (path: LearningPath) => {
    const pathModuleIds = path.modules.map(m => m.id);
    const completedInPath = user.completedModules.filter(id => pathModuleIds.includes(id)).length;
    return Math.round((completedInPath / path.modules.length) * 100);
  };

  return (
    <div className="space-y-8 py-2">
      {/* Interactive Visual Map Dashboard */}
      <InteractivePathMap
        paths={paths}
        selectedPathId={selectedPathId}
        setSelectedPathId={setSelectedPathId}
        activeModuleId={activeModuleId}
        setActiveModuleId={setActiveModuleId}
        user={user}
        darkMode={darkMode}
        onScrollToModule={handleScrollToModule}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left" id="learning-paths-container">
        {/* LEFT COLUMN: PATH CHOOSER & PROGRESS PANELS */}
      <div className="lg:col-span-4 space-y-6">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Database Syllabus</h1>
          <p className="text-slate-400 text-xs mt-1">Navigate structured tracks containing hands-on modules.</p>
        </div>

        {/* ROADMAP SELECT CARDS */}
        <div className="space-y-3">
          {paths.map(path => {
            const isSelected = selectedPathId === path.id;
            const progress = calculatePathProgress(path);
            const isCompleted = progress === 100;
            
            return (
              <div
                key={path.id}
                onClick={() => {
                  setSelectedPathId(path.id);
                  setActiveModuleId(path.modules[0].id);
                  // Reset quiz
                  setQuizSubmitted(false);
                  setQuizAnswers({});
                  setQuizScore(null);
                }}
                className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-orared-500 bg-orared-500/5' 
                    : darkMode 
                      ? 'border-slate-850 hover:border-slate-800 hover:bg-slate-900/40 bg-slate-950/20' 
                      : 'border-slate-200 hover:bg-slate-50 bg-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Database className={`w-4 h-4 ${isSelected ? 'text-orared-500' : 'text-slate-500'}`} />
                    <span className="text-[10px] uppercase tracking-wider font-mono font-bold dark:text-slate-400">{path.difficulty}</span>
                  </div>
                  {isCompleted && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 flex items-center gap-1">
                      <Trophy className="w-3 h-3" /> Complete
                    </span>
                  )}
                </div>

                <h3 className="font-bold text-sm tracking-tight">{path.title}</h3>
                
                {/* Micro progress line */}
                <div className="mt-4 space-y-1">
                  <div className="flex justify-between text-[11px] text-slate-400">
                    <span>{progress}% Track Mastered</span>
                    <span>{path.duration}</span>
                  </div>
                  <div className="w-full bg-slate-800 dark:bg-slate-800 h-1 rounded-full overflow-hidden border border-slate-700/30">
                    <div 
                      className={`h-full rounded-full transition-all duration-300 ${
                        isCompleted ? 'bg-emerald-500' : 'bg-orared-500'
                      }`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: MODULE INDEX & SELECTION CONTENTS */}
      <div className="lg:col-span-8 space-y-6">
        {/* Selected Path Stats */}
        <div className={`p-6 rounded-3xl border ${
          darkMode ? 'bg-slate-950/40 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1">
                <span className="text-xs font-bold text-orared-500 font-mono tracking-widest uppercase">Currently Studying</span>
                <span className="text-[11px] text-slate-400">• Est: {activePath.duration}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">{activePath.title}</h2>
              <p className="text-xs text-slate-400 mt-1">{activePath.description}</p>
            </div>
            
            <div className="flex gap-4 border-l dark:border-slate-800 border-slate-200 pl-4">
              <div className="text-left">
                <span className="text-xs text-slate-400 block">Course Badge</span>
                <span className="text-xs font-bold text-amber-500 flex items-center gap-1 mt-1">
                  <Award className="w-4 h-4" /> {activePath.badgeName}
                </span>
              </div>
            </div>
          </div>

          {/* MODULES ACCORDION LIST */}
          <div className="mt-8 space-y-4">
            {activePath.modules.map((mod, index) => {
              const isModuleCompleted = user.completedModules.includes(mod.id);
              const isSelectedModule = activeModuleId === mod.id;
              
              return (
                <div key={mod.id} id={`module-card-${mod.id}`} className={`rounded-3xl border transition-all duration-300 overflow-hidden ${
                  darkMode ? 'border-slate-800 bg-slate-950/40' : 'border-slate-200 bg-white'
                }`}>
                  {/* Module Header (Click to expand) */}
                  <button
                    onClick={() => handleModuleClick(isSelectedModule ? '' : mod.id)}
                    className={`w-full p-5 sm:p-6 text-left flex items-center justify-between transition-colors ${
                      isSelectedModule
                        ? darkMode ? 'bg-slate-900 border-b border-slate-800' : 'bg-slate-50 border-b border-slate-200'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-900/50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                        isModuleCompleted 
                          ? 'bg-emerald-500/10 text-emerald-500' 
                          : isSelectedModule 
                            ? 'bg-orared-655 text-white shadow-lg shadow-orared-550/30' 
                            : darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {isModuleCompleted ? <CheckCircle2 className="w-5 h-5" /> : index + 1}
                      </div>
                      <div>
                        <h3 className={`font-extrabold sm:text-lg ${isSelectedModule ? (darkMode ? 'text-white' : 'text-slate-900') : (darkMode ? 'text-slate-300' : 'text-slate-700')}`}>
                          {mod.title}
                        </h3>
                        <div className="flex items-center gap-2 mt-1 text-xs text-slate-400">
                          <span className="font-mono">Est: {mod.duration}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1 font-semibold text-amber-500">
                            <Award className="w-3.5 h-3.5" /> +{mod.xpValue} XP
                          </span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isSelectedModule ? 'rotate-180' : ''}`} />
                    </div>
                  </button>

                  {/* ACTIVE MODULE DETAIL WINDOW (Accordion Body) */}
                  {isSelectedModule && (
                    <div className="p-6 sm:p-8 space-y-8 animate-in slide-in-from-top-4 fade-in duration-300">
                      
                      <div className="pb-2">
                        <p className="text-sm text-slate-400 leading-relaxed font-medium">{mod.description}</p>
                      </div>

                      {/* HANDS-ON LAB TASKS CHANNELS */}
                      {mod.labs && mod.labs.length > 0 && (
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-sm tracking-tight text-white dark:text-white text-slate-800 flex items-center gap-1.5">
                              <Database className="w-4 h-4 text-amber-500" />
                              Hands-on Database Labs (+15 XP per task)
                            </h4>
                            <span className="text-[10px] text-slate-400 bg-slate-500/5 px-2 py-0.5 rounded font-mono">Sandbox</span>
                          </div>
                          
                          <div className="space-y-2.5">
                            {mod.labs.map((lab, labIdx) => {
                              const labDone = isLabCompleted(mod.id, labIdx);
                              return (
                                <div 
                                  key={labIdx} 
                                  onClick={() => handleLabToggle(mod.id, labIdx)}
                                  className={`p-3.5 rounded-xl border flex items-center gap-3.5 cursor-pointer transition-all ${
                                    labDone 
                                      ? 'border-emerald-500/20 bg-emerald-500/5 text-emerald-400' 
                                      : darkMode ? 'border-slate-800 bg-slate-900/40 hover:bg-slate-800 text-slate-300' : 'border-slate-200 bg-slate-50 hover:bg-slate-100/80 text-slate-700'
                                  }`}
                                >
                                  <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                                    labDone ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-slate-400 dark:border-slate-600'
                                  }`}>
                                    {labDone && <CheckCircle2 className="w-4 h-4" />}
                                  </div>
                                  <span className="text-xs sm:text-sm font-semibold select-none">{lab}</span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* DOWNLOADABLE PDF NOTES */}
                      <div className="p-4 rounded-2xl border border-slate-800 bg-black text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-orared-500/10 text-orared-500 rounded-lg">
                            <Download className="w-5 h-5" />
                          </div>
                          <div>
                            <h5 className="font-bold text-xs">{mod.downloadablePdf ? mod.downloadablePdf.title : `${mod.title} Study Guide`}</h5>
                            <span className="text-[10px] text-slate-400">PDF Guide • Size: {mod.downloadablePdf ? mod.downloadablePdf.fileSize : '1.2 MB'}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => {
                            const title = mod.downloadablePdf?.title || `${mod.title} Study Guide`;
                            const docMeta = `--- ORA HUB DIGITAL RESOURCE ---\nTitle: ${title}\nModule: ${mod.title}\nFormat: PDF (Simulated as TXT)\nCreated For: Oracle Professionals & DBAs\n\n=======================================\nMODULE DESCRIPTION & SUBJECT INFORMATION\n=======================================\n${mod.description}\n\n> Labs Included: ${mod.labs ? mod.labs.length : 0}\n> XP Value: ${mod.xpValue}\n\n[PRO-ARCHITECT METRICS LOGS]\nDownload Time: ${new Date().toISOString()}`;
                            const file = new Blob([docMeta], { type: "text/plain" });
                            const url = URL.createObjectURL(file);
                            const a = document.createElement("a");
                            a.href = url;
                            a.download = `${title.replace(/\s+/g, '_')}.txt`;
                            document.body.appendChild(a);
                            a.click();
                            document.body.removeChild(a);
                            URL.revokeObjectURL(url);
                            updateUserStats(10, ""); // Award 10 XP for utilizing academy resources
                          }}
                          className="px-4 py-2 rounded-lg bg-orared-600 hover:bg-orared-500 font-bold text-xs text-white flex items-center gap-1 cursor-pointer transition-colors shadow-md shadow-orared-555/10 active:scale-95"
                        >
                          Download Guide
                          <Download className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* MODULE EXAM / QUIZ SIMULATION ENGINE */}
                      {mod.quiz && mod.quiz.length > 0 && (
                        <div className="border-t dark:border-slate-800 border-slate-200 pt-6 space-y-4">
                          <div className="flex justify-between items-center">
                            <h4 className="font-bold text-sm dark:text-slate-200 text-slate-800 flex items-center gap-1.5">
                              <Award className="w-4 h-4 text-emerald-500" />
                              Module Examination (+{mod.xpValue} XP Mastery Award)
                            </h4>
                            {isModuleCompleted && (
                              <span className="text-[10px] font-bold tracking-wide bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded border border-emerald-500/20">
                                MASTERED MODULE
                              </span>
                            )}
                          </div>

                          {/* Individual Question Navigation dots */}
                          <div className="flex gap-1">
                            {mod.quiz.map((q, idx) => {
                              const isCurrent = selectedQuestionIdx === idx;
                              const isAnswered = quizAnswers[q.id] !== undefined;
                              return (
                                <button
                                  key={idx}
                                  onClick={() => setSelectedQuestionIdx(idx)}
                                  className={`w-10 h-2 rounded transition-all ${
                                    isCurrent 
                                      ? 'bg-orared-500' 
                                      : isAnswered 
                                        ? 'bg-slate-400 dark:bg-slate-600' 
                                        : 'bg-slate-200 dark:bg-slate-800'
                                  }`}
                                  aria-label={`Question ${idx + 1}`}
                                />
                              );
                            })}
                          </div>

                          {/* QA Details */}
                          <div className="p-5 rounded-2xl border border-slate-800 bg-black text-white space-y-5">
                            <div className="space-y-1.5 text-left">
                              <span className="text-[10px] font-mono text-slate-500 font-bold">QUESTION {selectedQuestionIdx + 1} OF {mod.quiz.length}</span>
                              <p className="text-xs sm:text-sm font-semibold text-white flex-wrap">
                                {mod.quiz[selectedQuestionIdx].question}
                              </p>
                            </div>

                            <div className="space-y-2">
                              {mod.quiz[selectedQuestionIdx].options.map((opt, optIdx) => {
                                const currentQId = mod.quiz?.[selectedQuestionIdx]?.id || "";
                                const selectedAnswer = quizAnswers[currentQId];
                                const isSelectedOpt = selectedAnswer === optIdx;
                                
                                const qObj = mod.quiz?.[selectedQuestionIdx];
                                const isCorrectOpt = qObj?.correctAnswerIndex === optIdx;

                                let blockStyle = 'border-slate-800 bg-neutral-900 hover:bg-neutral-800 text-white';

                                if (isSelectedOpt && !quizSubmitted) {
                                  blockStyle = 'border-orared-500 bg-orared-500/10 text-orared-100 font-bold';
                                }

                                if (quizSubmitted) {
                                  if (isCorrectOpt) {
                                    blockStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-bold';
                                  } else if (isSelectedOpt) {
                                    blockStyle = 'border-orared-500 bg-orared-500/10 text-orared-400 line-through';
                                  } else {
                                    blockStyle = 'border-slate-800 bg-transparent text-slate-500 opacity-45';
                                  }
                                }

                                return (
                                  <div
                                    key={optIdx}
                                    onClick={() => handleQuizAnswerSelect(optIdx)}
                                    className={`p-3 rounded-xl border flex items-center gap-3 text-xs sm:text-sm font-medium cursor-pointer transition-all ${blockStyle}`}
                                  >
                                    <span className={`w-5 h-5 rounded-full border flex-none text-[10px] flex items-center justify-center font-bold ${
                                      isSelectedOpt && !quizSubmitted ? 'border-orared-500 text-orared-500' : 'border-slate-600 text-slate-400'
                                    }`}>
                                      {String.fromCharCode(65 + optIdx)}
                                    </span>
                                    <span>{opt}</span>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Submit / Answers Explanations */}
                            {quizSubmitted && (
                              <div className="p-3.5 rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-[11.5px] text-slate-300 font-medium text-left">
                                <strong className="text-emerald-400 font-bold block mb-1">Architect Explanation:</strong>
                                {mod.quiz[selectedQuestionIdx].explanation}
                              </div>
                            )}

                            <div className="flex justify-between items-center pt-2">
                              <div className="text-xs text-slate-400 max-w-[200px] sm:max-w-none line-clamp-2">
                                {quizSubmitted ? (
                                  <span>
                                    Score: <span className="font-bold text-white">{quizScore} / {mod.quiz.length}</span> (Correct is required for mastery XP)
                                  </span>
                                ) : (
                                  <span>Complete entire form and tap submit to validate.</span>
                                )}
                              </div>
                              
                              <div className="flex gap-2 shrink-0">
                                {selectedQuestionIdx < mod.quiz.length - 1 ? (
                                  <button
                                    onClick={() => setSelectedQuestionIdx(prev => prev + 1)}
                                    className="px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-800 text-white text-xs font-bold hover:scale-105 transition-transform"
                                  >
                                    Next Question
                                  </button>
                                ) : (
                                  !quizSubmitted && (
                                    <button
                                      onClick={handleSubmitQuiz}
                                      disabled={Object.keys(quizAnswers).length < mod.quiz.length}
                                      className="px-4 py-1.5 rounded-lg bg-emerald-600 font-bold text-xs text-white hover:bg-emerald-500 disabled:opacity-45 disabled:pointer-events-none hover:scale-105 transition-transform"
                                    >
                                      Submit Examination
                                    </button>
                                  )
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
