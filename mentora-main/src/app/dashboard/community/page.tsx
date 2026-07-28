'use client';

import React, { useState } from 'react';
import { 
  MessageSquare, HelpCircle, Users, Bell, Search, Filter, Plus, 
  ThumbsUp, Bookmark, Share2, MoreHorizontal, Image as ImageIcon, FileText,
  BarChart2, Calendar, Check, ArrowRight, Sparkles, Code, Brain, Laptop, Database, X
} from 'lucide-react';
import { useUserProfile } from '../../../hooks/useUserProfile';

interface Comment {
  id: string;
  author: string;
  avatar: string;
  time: string;
  text: string;
}

interface PostItem {
  id: string;
  author: string;
  avatar: string;
  role: string;
  badge: 'Top Contributor' | 'Member' | 'Moderator' | 'AI Mentor';
  time: string;
  category: 'Discussions' | 'Questions' | 'Study Groups' | 'Announcements';
  title?: string;
  content: string;
  tag?: string;
  likes: number;
  commentsCount: number;
  comments: Comment[];
  isLiked: boolean;
  isSaved: boolean;
  imageUrl?: string;
  documentUrl?: string;
  documentName?: string;
  documentSize?: string;
  pollOptions?: { label: string; votes: number }[];
}

interface GroupItem {
  id: string;
  name: string;
  members: string;
  iconBg: string;
  iconColor: string;
  iconType: 'code' | 'brain' | 'laptop' | 'database';
  joined: boolean;
}

interface EventItem {
  id: string;
  month: string;
  day: string;
  title: string;
  by: string;
  time: string;
  registered: boolean;
}

export default function CommunityPage() {
  const { profile } = useUserProfile();
  const userName = profile.name || 'Ananya';

  // Filter & Sort State
  const [activeCategory, setActiveCategory] = useState<'All Posts' | 'Discussions' | 'Questions' | 'Study Groups' | 'Announcements'>('All Posts');
  const [sortBy, setSortBy] = useState<'Latest' | 'Popular'>('Latest');

  // New Post Form State
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<'Discussions' | 'Questions' | 'Study Groups' | 'Announcements'>('Discussions');
  const [newPostTag, setNewPostTag] = useState('#General');
  const [showAttachModal, setShowAttachModal] = useState<'none' | 'image' | 'doc' | 'poll' | 'event'>('none');
  const [imageUrlDraft, setImageUrlDraft] = useState('');
  const [docFileDraft, setDocFileDraft] = useState<{ name: string; size: string; url: string } | null>(null);
  const [pollOptionsDraft, setPollOptionsDraft] = useState<string[]>(['Option 1', 'Option 2']);

  // File Upload Handlers
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageUrlDraft(reader.result as string);
        showToast('📷 Image attached to post!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDocFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      const sizeKb = (file.size / 1024).toFixed(0);
      const formattedSize = file.size > 1024 * 1024 ? `${sizeMb} MB` : `${sizeKb} KB`;
      const url = URL.createObjectURL(file);
      setDocFileDraft({
        name: file.name,
        size: formattedSize,
        url: url
      });
      showToast(`📄 Document "${file.name}" attached!`);
    }
  };

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Expandable Comments State
  const [expandedPostComments, setExpandedPostComments] = useState<{ [postId: string]: boolean }>({});
  const [commentDrafts, setCommentDrafts] = useState<{ [postId: string]: string }>({});

  // Main Posts Data State
  const [posts, setPosts] = useState<PostItem[]>([
    {
      id: '1',
      author: 'Arjun Patel',
      avatar: '👨‍🎓',
      role: 'Software Engineer',
      badge: 'Top Contributor',
      time: '2h ago',
      category: 'Discussions',
      content: 'Just completed a project on AI-Powered Code Reviewer using LLMs. It automatically detects bugs, suggests improvements and explains the changes. Would love your feedback!',
      tag: '#MachineLearning',
      likes: 128,
      commentsCount: 36,
      isLiked: false,
      isSaved: false,
      comments: [
        { id: 'c1', author: 'Meera Iyer', avatar: '👩‍🎓', time: '1h ago', text: 'This looks super clean! Did you use LangChain for orchestrating the LLM calls?' },
        { id: 'c2', author: 'Arjun Patel', avatar: '👨‍🎓', time: '45m ago', text: 'Thanks Meera! Yes, built with LangChain and Next.js.' }
      ]
    },
    {
      id: '2',
      author: 'Meera Iyer',
      avatar: '👩‍🎓',
      role: 'Data Scientist',
      badge: 'Member',
      time: '4h ago',
      category: 'Questions',
      title: 'How to handle overfitting in Machine Learning models?',
      content: "I'm working on a classification problem and my model performs well on training data but poorly on validation data. Any tips or best practices?",
      tag: '#MachineLearning',
      likes: 89,
      commentsCount: 24,
      isLiked: false,
      isSaved: false,
      comments: [
        { id: 'c3', author: 'Rohan Verma', avatar: '👨‍🎓', time: '3h ago', text: 'Try adding L2 Regularization or Dropout layers, and increase your training sample size!' }
      ]
    },
    {
      id: '3',
      author: 'Rohan Verma',
      avatar: '👨‍🎓',
      role: 'ML Engineer',
      badge: 'Member',
      time: '6h ago',
      category: 'Questions',
      title: 'Resources to learn System Design step by step?',
      content: 'Looking for beginner-friendly and advanced resources. Please share your go-to resources and roadmap.',
      tag: '#SystemDesign',
      likes: 64,
      commentsCount: 18,
      isLiked: false,
      isSaved: false,
      comments: [
        { id: 'c4', author: 'Diya Singh', avatar: '👩‍🎓', time: '5h ago', text: 'System Design Primer on GitHub is the gold standard! Highly recommend it.' }
      ]
    }
  ]);

  // Recommended Groups State
  const [groups, setGroups] = useState<GroupItem[]>([
    { id: 'g1', name: 'DSA Study Group', members: '12.5K members', iconBg: 'bg-purple-100', iconColor: 'text-purple-600', iconType: 'code', joined: false },
    { id: 'g2', name: 'AI & ML Learners', members: '9.8K members', iconBg: 'bg-emerald-100', iconColor: 'text-emerald-600', iconType: 'brain', joined: false },
    { id: 'g3', name: 'Web Dev Collaborators', members: '7.2K members', iconBg: 'bg-amber-100', iconColor: 'text-amber-600', iconType: 'laptop', joined: false },
    { id: 'g4', name: 'System Design Hub', members: '8.1K members', iconBg: 'bg-blue-100', iconColor: 'text-blue-600', iconType: 'database', joined: false },
  ]);

  // Upcoming Events State
  const [events, setEvents] = useState<EventItem[]>([
    { id: 'e1', month: 'MAY', day: '25', title: 'Live Session: Roadmap to Crack Placements', by: 'By Mentora AI Team', time: '7:00 PM IST', registered: false },
    { id: 'e2', month: 'MAY', day: '28', title: 'DSA Contest (Weekly Challenge)', by: 'By Community', time: '8:00 PM IST', registered: false },
    { id: 'e3', month: 'JUN', day: '02', title: 'Build with AI: Project Showcase', by: 'By Community', time: '7:30 PM IST', registered: false },
  ]);

  // Handle Post Creation
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const createdPost: PostItem = {
      id: Date.now().toString(),
      author: userName,
      avatar: '👩‍🎓',
      role: 'Student Learner',
      badge: 'Member',
      time: 'Just now',
      category: newPostCategory,
      title: newPostTitle.trim() ? newPostTitle.trim() : undefined,
      content: newPostContent.trim(),
      tag: newPostTag.startsWith('#') ? newPostTag : `#${newPostTag}`,
      likes: 1,
      commentsCount: 0,
      isLiked: true,
      isSaved: false,
      imageUrl: imageUrlDraft.trim() ? imageUrlDraft.trim() : undefined,
      documentUrl: docFileDraft?.url,
      documentName: docFileDraft?.name,
      documentSize: docFileDraft?.size,
      pollOptions: showAttachModal === 'poll' && pollOptionsDraft.filter(o => o.trim()).length > 0
        ? pollOptionsDraft.map(o => ({ label: o, votes: 0 }))
        : undefined,
      comments: []
    };

    setPosts([createdPost, ...posts]);
    setNewPostContent('');
    setNewPostTitle('');
    setImageUrlDraft('');
    setDocFileDraft(null);
    setShowAttachModal('none');
    showToast('🚀 Your post has been published to the community!');
  };

  // Toggle Like Post
  const toggleLikePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const nextLiked = !p.isLiked;
        return {
          ...p,
          isLiked: nextLiked,
          likes: nextLiked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    }));
  };

  // Toggle Save Post
  const toggleSavePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const nextSaved = !p.isSaved;
        showToast(nextSaved ? '🔖 Post saved to your bookmarks!' : 'Removed from bookmarks');
        return { ...p, isSaved: nextSaved };
      }
      return p;
    }));
  };

  // Share Post
  const handleSharePost = (postId: string) => {
    navigator.clipboard.writeText(`http://localhost:3000/dashboard/community#post-${postId}`);
    showToast('🔗 Post link copied to clipboard!');
  };

  // Toggle Comments Drawer
  const toggleCommentsDrawer = (postId: string) => {
    setExpandedPostComments(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  // Submit Comment
  const handleAddComment = (postId: string) => {
    const text = commentDrafts[postId];
    if (!text || !text.trim()) return;

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const newComm: Comment = {
          id: Date.now().toString(),
          author: userName,
          avatar: '👩‍🎓',
          time: 'Just now',
          text: text.trim()
        };
        return {
          ...p,
          commentsCount: p.commentsCount + 1,
          comments: [...p.comments, newComm]
        };
      }
      return p;
    }));

    setCommentDrafts(prev => ({ ...prev, [postId]: '' }));
    showToast('💬 Comment posted!');
  };

  // Toggle Join Group
  const toggleJoinGroup = (groupId: string) => {
    setGroups(prev => prev.map(g => {
      if (g.id === groupId) {
        const nextJoined = !g.joined;
        showToast(nextJoined ? `🎉 Joined ${g.name}!` : `Left ${g.name}`);
        return { ...g, joined: nextJoined };
      }
      return g;
    }));
  };

  // Toggle Register Event
  const toggleRegisterEvent = (eventId: string) => {
    setEvents(prev => prev.map(ev => {
      if (ev.id === eventId) {
        const nextReg = !ev.registered;
        showToast(nextReg ? `🎟️ Registered for ${ev.title}!` : `Registration cancelled`);
        return { ...ev, registered: nextReg };
      }
      return ev;
    }));
  };

  // Filtered & Sorted Posts
  const filteredPosts = posts
    .filter(p => activeCategory === 'All Posts' || p.category === activeCategory)
    .sort((a, b) => sortBy === 'Popular' ? b.likes - a.likes : 0);

  return (
    <main className="p-6 sm:p-8 max-w-[1450px] mx-auto w-full space-y-7 pb-20 bg-[#FFFDF7] text-slate-900 font-sans">
      
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl bg-slate-900 text-white text-xs font-bold shadow-2xl flex items-center gap-2 animate-bounce">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP WELCOME HEADER */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          Welcome back, {userName}! 👋
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm font-medium">
          Share ideas, ask questions and learn from the community.
        </p>
      </div>

      {/* MAIN DUAL COLUMN WORKSPACE GRID (Left 8-cols Feed | Right 4-cols Sidebar) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

        {/* LEFT 8-COLS MAIN FEED AREA */}
        <div className="lg:col-span-8 space-y-6">

          {/* CREATE POST CARD (TOP CARD) */}
          <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-purple-600 p-0.5 shrink-0">
                <div className="w-full h-full rounded-full bg-amber-100 flex items-center justify-center text-lg">
                  👩‍🎓
                </div>
              </div>
              <input
                type="text"
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full bg-[#FAF8F5] border border-[#EBE4D8] text-slate-800 placeholder-slate-400 text-sm font-medium rounded-2xl px-4 py-2.5 focus:outline-none focus:border-purple-500 focus:bg-white transition-all"
              />
            </div>

            {/* Sub Inputs for Image, Docs, Poll or Event if toggled */}
            {showAttachModal === 'image' && (
              <div className="p-3 bg-[#FAF8F5] border border-[#EBE4D8] rounded-2xl space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-700 block">Attach Image:</label>
                  <label className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-[11px] rounded-xl cursor-pointer transition-all">
                    <span>📁 Upload Image File</span>
                    <input type="file" accept="image/*" onChange={handleImageFileUpload} className="hidden" />
                  </label>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block mb-1">OR Enter Image URL:</span>
                  <input
                    type="text"
                    value={imageUrlDraft}
                    onChange={(e) => setImageUrlDraft(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="w-full bg-white border border-[#EBE4D8] px-3 py-1.5 rounded-xl text-xs focus:outline-none"
                  />
                </div>
                {imageUrlDraft && (
                  <div className="relative w-32 h-20 rounded-xl overflow-hidden border border-purple-300">
                    <img src={imageUrlDraft} alt="Preview" className="w-full h-full object-cover" />
                    <button
                      onClick={() => setImageUrlDraft('')}
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-slate-900/80 text-white flex items-center justify-center text-[10px] font-bold"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            )}

            {showAttachModal === 'doc' && (
              <div className="p-3 bg-[#FAF8F5] border border-[#EBE4D8] rounded-2xl space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <label className="font-bold text-slate-700 block">Attach Document / PDF:</label>
                  <label className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-[11px] rounded-xl cursor-pointer transition-all">
                    <span>📄 Upload Document File</span>
                    <input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" onChange={handleDocFileUpload} className="hidden" />
                  </label>
                </div>
                {docFileDraft && (
                  <div className="p-2.5 rounded-xl bg-white border border-purple-200 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-base">📄</span>
                      <div>
                        <p className="font-extrabold text-slate-900 text-xs">{docFileDraft.name}</p>
                        <span className="text-[10px] text-slate-400 font-medium">{docFileDraft.size}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => setDocFileDraft(null)}
                      className="text-slate-400 hover:text-slate-600 font-bold text-xs"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            )}

            {showAttachModal === 'poll' && (
              <div className="p-3 bg-[#FAF8F5] border border-[#EBE4D8] rounded-2xl space-y-2 text-xs">
                <label className="font-bold text-slate-700 block">Poll Options:</label>
                {pollOptionsDraft.map((opt, idx) => (
                  <input
                    key={idx}
                    type="text"
                    value={opt}
                    onChange={(e) => {
                      const copy = [...pollOptionsDraft];
                      copy[idx] = e.target.value;
                      setPollOptionsDraft(copy);
                    }}
                    placeholder={`Option ${idx + 1}`}
                    className="w-full bg-white border border-[#EBE4D8] px-3 py-1.5 rounded-xl text-xs focus:outline-none mb-1"
                  />
                ))}
                <button
                  onClick={() => setPollOptionsDraft([...pollOptionsDraft, `Option ${pollOptionsDraft.length + 1}`])}
                  className="text-[11px] font-bold text-purple-600 hover:underline"
                >
                  + Add Option
                </button>
              </div>
            )}

            {/* Bottom Actions Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F3EFEA] pt-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAttachModal(showAttachModal === 'image' ? 'none' : 'image')}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                    showAttachModal === 'image'
                      ? 'bg-purple-100 border-purple-300 text-purple-700'
                      : 'bg-white border-[#EBE4D8] text-slate-700 hover:bg-[#FAF8F5]'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5 text-slate-500" />
                  <span>Image</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowAttachModal(showAttachModal === 'doc' ? 'none' : 'doc')}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                    showAttachModal === 'doc'
                      ? 'bg-purple-100 border-purple-300 text-purple-700'
                      : 'bg-white border-[#EBE4D8] text-slate-700 hover:bg-[#FAF8F5]'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-slate-500" />
                  <span>Doc</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowAttachModal(showAttachModal === 'poll' ? 'none' : 'poll')}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
                    showAttachModal === 'poll'
                      ? 'bg-purple-100 border-purple-300 text-purple-700'
                      : 'bg-white border-[#EBE4D8] text-slate-700 hover:bg-[#FAF8F5]'
                  }`}
                >
                  <BarChart2 className="w-3.5 h-3.5 text-slate-500" />
                  <span>Poll</span>
                </button>

                <button
                  type="button"
                  onClick={() => showToast('📅 Event details attached!')}
                  className="px-3 py-1.5 rounded-xl bg-white border border-[#EBE4D8] text-slate-700 hover:bg-[#FAF8F5] text-xs font-bold flex items-center gap-1.5 transition-all"
                >
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>Event</span>
                </button>

                <button
                  type="button"
                  className="px-2 py-1.5 rounded-xl bg-white border border-[#EBE4D8] text-slate-700 hover:bg-[#FAF8F5] text-xs font-bold flex items-center justify-center transition-all"
                >
                  <MoreHorizontal className="w-4 h-4 text-slate-500" />
                </button>
              </div>

              <button
                onClick={handleCreatePost}
                disabled={!newPostContent.trim()}
                className="px-6 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-extrabold text-xs shadow-sm transition-all shrink-0"
              >
                Post
              </button>
            </div>
          </div>

          {/* CATEGORY FILTER PILLS & SORT BAR */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(['All Posts', 'Discussions', 'Questions', 'Study Groups', 'Announcements'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-extrabold transition-all ${
                    activeCategory === cat
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'bg-white border border-[#EBE4D8] text-slate-700 hover:bg-[#FAF8F5]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'Latest' | 'Popular')}
                className="bg-white border border-[#EBE4D8] text-slate-700 font-extrabold text-xs rounded-xl px-3 py-1.5 focus:outline-none cursor-pointer"
              >
                <option value="Latest">Latest ▾</option>
                <option value="Popular">Popular ▾</option>
              </select>
            </div>
          </div>

          {/* MAIN POST FEED CARDS */}
          <div className="space-y-4">
            {filteredPosts.map((post) => (
              <div key={post.id} className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-3.5 hover:border-purple-200 transition-all">
                {/* Author Info Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-100 border border-[#EBE4D8] text-lg flex items-center justify-center font-bold shrink-0">
                      {post.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-slate-900 text-sm">{post.author}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                          post.badge === 'Top Contributor'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}>
                          {post.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 font-medium">
                        {post.role} • {post.time} • 🌐
                      </p>
                    </div>
                  </div>

                  <button className="text-slate-400 hover:text-slate-600 p-1">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                {/* Optional Post Title */}
                {post.title && (
                  <h4 className="font-extrabold text-slate-900 text-sm sm:text-base leading-snug">
                    {post.title}
                  </h4>
                )}

                {/* Post Content Text */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  {post.content}
                </p>

                {/* Optional Attached Image */}
                {post.imageUrl && (
                  <div className="rounded-2xl overflow-hidden border border-[#EBE4D8] max-h-80">
                    <img src={post.imageUrl} alt="Attached media" className="w-full h-full object-cover" />
                  </div>
                )}

                {/* Optional Attached Document */}
                {post.documentName && (
                  <div className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center text-lg shrink-0">
                        📄
                      </div>
                      <div>
                        <p className="font-extrabold text-slate-900 text-xs">{post.documentName}</p>
                        <span className="text-[10px] text-slate-400 font-semibold">{post.documentSize || 'Document File'}</span>
                      </div>
                    </div>
                    {post.documentUrl && (
                      <a
                        href={post.documentUrl}
                        download={post.documentName}
                        className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs shadow-xs transition-all flex items-center gap-1"
                      >
                        📥 Download
                      </a>
                    )}
                  </div>
                )}

                {/* Tag Pill */}
                {post.tag && (
                  <div>
                    <span className="px-3 py-1 rounded-full bg-purple-50 text-purple-700 text-xs font-bold inline-block">
                      {post.tag}
                    </span>
                  </div>
                )}

                {/* Bottom Card Actions (Likes, Comments, Save, Share) */}
                <div className="flex items-center justify-between border-t border-[#F3EFEA] pt-3 text-xs font-bold text-slate-600">
                  <div className="flex items-center gap-5">
                    <button
                      onClick={() => toggleLikePost(post.id)}
                      className={`flex items-center gap-1.5 transition-colors ${
                        post.isLiked ? 'text-purple-600' : 'hover:text-slate-900'
                      }`}
                    >
                      <ThumbsUp className={`w-4 h-4 ${post.isLiked ? 'fill-purple-600' : ''}`} />
                      <span>{post.likes}</span>
                    </button>

                    <button
                      onClick={() => toggleCommentsDrawer(post.id)}
                      className="flex items-center gap-1.5 hover:text-slate-900 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>{post.commentsCount}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => toggleSavePost(post.id)}
                      className={`flex items-center gap-1.5 transition-colors ${
                        post.isSaved ? 'text-purple-600' : 'hover:text-slate-900'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${post.isSaved ? 'fill-purple-600' : ''}`} />
                      <span>{post.isSaved ? 'Saved' : 'Save'}</span>
                    </button>

                    <button
                      onClick={() => handleSharePost(post.id)}
                      className="flex items-center gap-1.5 hover:text-slate-900 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                      <span>Share</span>
                    </button>
                  </div>
                </div>

                {/* Expandable Comments Drawer */}
                {expandedPostComments[post.id] && (
                  <div className="pt-3 border-t border-[#F3EFEA] space-y-3">
                    <div className="space-y-2">
                      {post.comments.map((comm) => (
                        <div key={comm.id} className="p-3 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] flex items-start gap-2.5 text-xs">
                          <span className="text-base">{comm.avatar}</span>
                          <div className="space-y-0.5 flex-1">
                            <div className="flex items-center justify-between">
                              <span className="font-extrabold text-slate-900">{comm.author}</span>
                              <span className="text-[10px] text-slate-400">{comm.time}</span>
                            </div>
                            <p className="text-slate-700">{comm.text}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add Comment Input */}
                    <div className="flex items-center gap-2 pt-1">
                      <input
                        type="text"
                        value={commentDrafts[post.id] || ''}
                        onChange={(e) => setCommentDrafts({ ...commentDrafts, [post.id]: e.target.value })}
                        placeholder="Write a comment..."
                        className="flex-1 bg-[#FAF8F5] border border-[#EBE4D8] rounded-xl px-3 py-1.5 text-xs focus:outline-none"
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        className="px-3 py-1.5 rounded-xl bg-purple-600 text-white font-bold text-xs"
                      >
                        Reply
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT 4-COLS SIDEBAR AREA */}
        <div className="lg:col-span-4 space-y-6">

          {/* CARD 1: RECOMMENDED GROUPS */}
          <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900">Recommended Groups</h3>
              <button onClick={() => showToast('👥 Showing all recommended groups')} className="text-xs font-bold text-purple-600 hover:underline">
                View All
              </button>
            </div>

            <div className="space-y-3.5">
              {groups.map((grp) => (
                <div key={grp.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-2xl ${grp.iconBg} ${grp.iconColor} flex items-center justify-center shrink-0`}>
                      {grp.iconType === 'code' && <Code className="w-4 h-4" />}
                      {grp.iconType === 'brain' && <Brain className="w-4 h-4" />}
                      {grp.iconType === 'laptop' && <Laptop className="w-4 h-4" />}
                      {grp.iconType === 'database' && <Database className="w-4 h-4" />}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-900 text-xs">{grp.name}</h4>
                      <p className="text-[10px] text-slate-400 font-semibold">{grp.members}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleJoinGroup(grp.id)}
                    className={`px-4 py-1.5 rounded-xl text-xs font-extrabold border transition-all shrink-0 ${
                      grp.joined
                        ? 'bg-purple-50 text-purple-700 border-purple-200'
                        : 'bg-white border-[#EBE4D8] text-slate-800 hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {grp.joined ? 'Joined ✓' : 'Join'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* CARD 2: UPCOMING EVENTS */}
          <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900">Upcoming Events</h3>
              <button onClick={() => showToast('📅 Showing all upcoming events')} className="text-xs font-bold text-purple-600 hover:underline">
                View All
              </button>
            </div>

            <div className="space-y-4">
              {events.map((ev) => (
                <div key={ev.id} className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    {/* Date Box */}
                    <div className="w-11 h-11 rounded-2xl bg-[#FAF8F5] border border-[#EBE4D8] flex flex-col items-center justify-center shrink-0">
                      <span className="text-[9px] font-extrabold text-purple-600 tracking-wider uppercase leading-none">{ev.month}</span>
                      <span className="text-sm font-extrabold text-slate-900 leading-none mt-0.5">{ev.day}</span>
                    </div>

                    <div className="space-y-0.5">
                      <h4 className="font-extrabold text-slate-900 text-xs leading-snug">{ev.title}</h4>
                      <p className="text-[10px] text-slate-400 font-semibold">{ev.by}</p>
                      <p className="text-[10px] text-slate-500 font-bold">{ev.time}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleRegisterEvent(ev.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all shrink-0 ${
                      ev.registered
                        ? 'bg-purple-50 text-purple-700 border-purple-200'
                        : 'bg-white border-[#EBE4D8] text-slate-800 hover:bg-[#FAF8F5]'
                    }`}
                  >
                    {ev.registered ? 'Registered ✓' : 'Register'}
                  </button>
                </div>
              ))}
            </div>
          </div>



        </div>

      </div>

    </main>
  );
}
