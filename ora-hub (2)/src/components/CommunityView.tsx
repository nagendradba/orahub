import React, { useState, useEffect } from 'react';
import { 
  MessageSquare, 
  ThumbsUp, 
  Send, 
  User, 
  Plus, 
  Award, 
  Database,
  Search,
  Check,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { ForumPost, UserProfile, ForumComment } from '../types';
import { FORUM_THREADS } from '../data';

interface CommunityViewProps {
  user: UserProfile;
  updateUserStats: (xp: number, doneModId: string) => void;
  addNotification: (title: string, message: string, category: 'system' | 'badge' | 'forum') => void;
  darkMode: boolean;
}

export default function CommunityView({
  user,
  updateUserStats,
  addNotification,
  darkMode
}: CommunityViewProps) {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [activePostId, setActivePostId] = useState<string | null>(null);
  
  // Create Post states
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Oracle DBA');
  const [newContent, setNewContent] = useState('');
  
  // Search state
  const [searchQuery, setSearchQuery] = useState('');

  // Comment state
  const [commentContent, setCommentContent] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('orahub_threads');
    if (saved) {
      try {
        setPosts(JSON.parse(saved));
      } catch (e) {
        setPosts(FORUM_THREADS);
      }
    } else {
      setPosts(FORUM_THREADS);
      localStorage.setItem('orahub_threads', JSON.stringify(FORUM_THREADS));
    }
  }, []);

  const savePosts = (newPosts: ForumPost[]) => {
    setPosts(newPosts);
    localStorage.setItem('orahub_threads', JSON.stringify(newPosts));
  };

  const activePost = posts.find(p => p.id === activePostId);

  const handlePostUpvote = (postId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const upvotedKey = `post_upvoted_${postId}`;
    if (localStorage.getItem(upvotedKey) === 'true') {
      alert("You have already upvoted this topic.");
      return;
    }

    const updated = posts.map(p => {
      if (p.id === postId) {
        return { ...p, upvotes: p.upvotes + 1 };
      }
      return p;
    });

    savePosts(updated);
    localStorage.setItem(upvotedKey, 'true');
    updateUserStats(10, ""); // XP for participating in forum upvoting
    addNotification("Topic Upvoted!", "Upvote registered securely. +10 XP awarded!", "forum");
  };

  const handleCommentUpvote = (postId: string, commentId: string) => {
    const upvotedKey = `comment_upvoted_${commentId}`;
    if (localStorage.getItem(upvotedKey) === 'true') {
      alert("You have already upvoted this comment.");
      return;
    }

    const updated = posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: p.comments.map(c => {
            if (c.id === commentId) {
              return { ...c, upvotes: c.upvotes + 1 };
            }
            return c;
          })
        };
      }
      return p;
    });

    savePosts(updated);
    localStorage.setItem(upvotedKey, 'true');
    updateUserStats(5, "");
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;

    const newPost: ForumPost = {
      id: `post_${Date.now()}`,
      title: newTitle,
      authorName: user.name,
      authorRole: user.role,
      authorAvatar: user.avatar,
      content: newContent,
      category: newCategory,
      createdAt: "Today",
      upvotes: 0,
      commentsCount: 0,
      comments: []
    };

    const updated = [newPost, ...posts];
    savePosts(updated);

    // Clear and hide inputs
    setNewTitle('');
    setNewContent('');
    setShowCreateModal(false);

    updateUserStats(50, ""); // XP for starting a debate / posting question
    addNotification(
      "Question Published Successfully!",
      "Your database query has been submitted to current professionals. +50 XP granted!",
      "forum"
    );
  };

  const handleCreateComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentContent.trim() || !activePostId) return;

    const newComment: ForumComment = {
      id: `comment_${Date.now()}`,
      authorName: user.name,
      authorRole: user.role,
      authorAvatar: user.avatar,
      content: commentContent,
      createdAt: "Just now",
      upvotes: 0
    };

    const updated = posts.map(p => {
      if (p.id === activePostId) {
        return {
          ...p,
          commentsCount: p.commentsCount + 1,
          comments: [...p.comments, newComment]
        };
      }
      return p;
    });

    savePosts(updated);
    setCommentContent('');

    updateUserStats(25, ""); // XP for helping out
    addNotification(
      "Comment Posted Posted!",
      "Joined discussion actively. +25 DBA XP awarded!",
      "forum"
    );
  };

  const filteredPosts = posts.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 py-4" id="community-forums">
      
      {/* HEADER BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b dark:border-slate-800 border-slate-200 text-left">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Discussion Forums</h1>
          <p className="text-slate-400 text-xs mt-1">Converse with other Oracle database professionals, ask admin questions, and share solutions.</p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-orared-600 to-orared-500 hover:from-orared-500 hover:to-orared-500 font-bold text-xs text-white flex items-center gap-2 transform hover:-translate-y-0.5 transition-all w-fit cursor-pointer shadow-md shadow-orared-550/10 active:scale-95"
        >
          <Plus className="w-4 h-4" /> Ask DBA Question Question
        </button>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className={`w-full max-w-lg p-6 rounded-3xl border text-left space-y-4 ${
            darkMode ? 'bg-slate-950 border-slate-850' : 'bg-white border-slate-200'
          }`}>
            <h3 className="text-lg font-extrabold">Ask New DBA Question</h3>
            <form onSubmit={handleCreatePost} className="space-y-4">
              <div>
                <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">TOPIC TITLE</label>
                <input
                  type="text"
                  required
                  placeholder="e.g., Best setting for db_writer_processes dynamically?"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className={`w-full p-2.5 text-xs rounded-xl border outline-none ${
                    darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">CATEGORY</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className={`w-full p-2.5 text-xs rounded-xl border outline-none ${
                    darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                >
                  <option>Oracle DBA</option>
                  <option>SQL</option>
                  <option>PL/SQL</option>
                  <option>RAC</option>
                  <option>Data Guard</option>
                  <option>GoldenGate</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">DETAILED QUERY DESCRIPTION</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Explain your database environment details, error codes, and symptoms here..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className={`w-full p-2.5 text-xs rounded-xl border outline-none ${
                    darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-900'
                  }`}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-lg dark:bg-slate-800 bg-slate-200 text-xs font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-orared-600 hover:bg-orared-500 text-white text-xs font-bold transition-all shadow-md shadow-orared-550/10 active:scale-95"
                >
                  Publish Query
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DETAILED SPLIT VIEWS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
        {/* LEFT COLUMN: SEARCH & POST THREAD INDEX */}
        <div className="lg:col-span-5 space-y-4">
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-slate-400" />
            </span>
            <input
              type="text"
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 text-xs rounded-xl border outline-none transition-colors focus:border-orared-500 ${
                darkMode 
                  ? 'bg-slate-950/80 border-slate-900 text-slate-100 placeholder-slate-500' 
                  : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
              }`}
            />
          </div>

          <div className="space-y-2.5 max-h-[460px] overflow-y-auto index-thread-box">
            {filteredPosts.map(post => {
              const isActive = post.id === activePostId;
              return (
                <div
                  key={post.id}
                  onClick={() => setActivePostId(post.id)}
                  className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                    isActive
                      ? 'border-orared-500 bg-orared-500/5' 
                      : darkMode 
                        ? 'border-slate-850 hover:border-slate-800 hover:bg-slate-900/40 bg-slate-100/10' 
                        : 'border-slate-200 hover:bg-slate-50 bg-white shadow-sm'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-[9px] font-mono px-2 py-0.5 rounded bg-orared-500/10 text-orared-500 border border-orared-500/20 uppercase font-bold">
                      {post.category}
                    </span>
                    <span className="text-[10px] text-slate-500">{post.createdAt}</span>
                  </div>

                  <h3 className="font-bold text-xs sm:text-sm line-clamp-1">{post.title}</h3>
                  <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{post.content}</p>

                  <div className="flex justify-between items-center mt-4 pt-2.5 border-t dark:border-slate-902 border-slate-100 text-[10.5px]">
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <img src={post.authorAvatar} className="w-5 h-5 rounded-full object-cover" alt="" referrerPolicy="no-referrer" />
                      <span className="truncate max-w-[90px]">{post.authorName}</span>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={(e) => handlePostUpvote(post.id, e)}
                        className="flex items-center gap-1.5 text-slate-400 hover:text-orared-500 transition-colors"
                        title="Upvote topic"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{post.upvotes}</span>
                      </button>

                      <div className="flex items-center gap-1 text-slate-400">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{post.commentsCount} replies</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: DETAILED VIEW WITH ANSWERS/COMMENTS */}
        <div className="lg:col-span-12 lg:col-start-6">
          {activePost ? (
            <div className={`p-6 sm:p-8 rounded-3xl border space-y-6 ${
              darkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-200'
            }`} id="active-forum-detail-thread">
              
              {/* Target Post */}
              <div className="space-y-4 text-left">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2.5">
                    <img src={activePost.authorAvatar} className="w-8 h-8 rounded-full border border-orared-500/30 object-cover" alt="" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm">{activePost.authorName}</h4>
                      <p className="text-[10px] text-slate-500">{activePost.authorRole}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orared-500/10 text-orared-500 border border-orared-500/20 font-bold uppercase">
                    {activePost.category}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">{activePost.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-350 dark:text-slate-300 text-slate-600 leading-relaxed font-medium whitespace-pre-wrap">{activePost.content}</p>
                </div>

                <div className="flex justify-between items-center border-b dark:border-slate-900 border-slate-200 pb-4 text-xs">
                  <span className="text-slate-400 font-mono text-[10px]">Posted SCN: {activePost.createdAt}</span>
                  <button
                    onClick={(e) => handlePostUpvote(activePost.id, e)}
                    className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5"
                  >
                    <ThumbsUp className="w-3.5 h-3.5" />
                    <span>Upvote Thread ({activePost.upvotes})</span>
                  </button>
                </div>
              </div>



              {/* Submit reply */}
              <form onSubmit={handleCreateComment} className="border-t dark:border-slate-900 border-slate-150 pt-4 space-y-2 text-left">
                <label className="text-[10px] font-mono font-bold text-slate-400 block mb-1">PROPOSE SYSTEM ACTION SOLUTION</label>
                <div className="flex gap-2.5">
                  <input
                    type="text"
                    required
                    placeholder="Provide your commands, explanations or debug checks here..."
                    value={commentContent}
                    onChange={(e) => setCommentContent(e.target.value)}
                    className={`flex-1 p-2.5 text-xs rounded-xl border outline-none ${
                      darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200'
                    }`}
                  />
                  <button
                    type="submit"
                    className="p-2.5 px-4 rounded-xl bg-orared-600 hover:bg-orared-500 font-bold text-white flex items-center gap-1 text-xs transition-colors shadow-md shadow-orared-500/10 active:scale-95"
                  >
                    Reply
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>

            </div>
          ) : (
            <div className="p-10 text-center text-slate-400 border border-dashed dark:border-slate-850 rounded-2xl flex flex-col items-center justify-center gap-2">
              <MessageSquare className="w-10 h-10 text-slate-500" />
              <p className="text-sm font-bold">No Discussion Thread Highlighted</p>
              <p className="text-xs">Pick an active student conversation to read responses, post dynamic comments, and explore architectural advice.</p>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
