'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, Code2, Compass, Bot, Check, ChevronDown, Calendar, Bell, Menu, Search, X, Home, Users, HelpCircle, FileText, Settings, Trophy, Activity, CalendarDays, FolderKanban, Upload, SlidersHorizontal, Sparkles, Map, Target, Briefcase, Plus, Play, Pause, RotateCcw, Send, PlayCircle, Lock, LogOut, FileCode2, Edit3, MessageSquare, ArrowUpRight, Brain, Clock, ChevronRight, Hash, Eye, Heart, Filter, Globe, Zap, Layers, Mic, ArrowRight, Sun, Maximize2, FolderPlus, Folder, Star, MoreVertical, ChevronLeft, Database, Bookmark, AlertCircle
} from 'lucide-react';

import { useUserProfile } from '../../../hooks/useUserProfile';

export default function Page() {
  const router = useRouter();
  const { profile, updateProfile, logoutUser } = useUserProfile();

  const [settingsTab, setSettingsTab] = useState('Account');

  // User Profile state synced with useUserProfile hook
  const userName = profile.name;
  const userEmail = profile.email;
  const userBio = profile.bio || 'Passionate Learner & Developer';
  const [userAvatar, setUserAvatar] = useState('👩‍🎓');

  // Modals state
  const [showEditProfileModal, setShowEditProfileModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  // Edit Profile draft state
  const [editNameDraft, setEditNameDraft] = useState(userName);
  const [editEmailDraft, setEditEmailDraft] = useState(userEmail);
  const [editBioDraft, setEditBioDraft] = useState(userBio);
  const [editAvatarDraft, setEditAvatarDraft] = useState(userAvatar);

  // Password Form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);

  // Linked Accounts state
  const [linkedAccounts, setLinkedAccounts] = useState<{ [key: string]: boolean }>({
    Google: true,
    GitHub: true,
    LinkedIn: false,
    Discord: false,
  });

  // Export Data state
  const [isExporting, setIsExporting] = useState(false);

  // Preferences Form states
  const [learningGoal, setLearningGoal] = useState('Master DSA');
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [studyTime, setStudyTime] = useState('1 - 2 hours');

  // Notifications Form states
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [reminderAlerts, setReminderAlerts] = useState(true);

  // Appearance & Language states
  const [theme, setTheme] = useState('System');
  const [accentColor, setAccentColor] = useState('purple');
  const [language, setLanguage] = useState('English');

  // Toast Notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Handlers
  const handleOpenEditProfile = () => {
    setEditNameDraft(userName);
    setEditEmailDraft(userEmail);
    setEditBioDraft(userBio);
    setEditAvatarDraft(userAvatar);
    setShowEditProfileModal(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editNameDraft.trim()) return;
    updateProfile({
      name: editNameDraft,
      email: editEmailDraft,
      bio: editBioDraft,
    });
    setUserAvatar(editAvatarDraft);
    setShowEditProfileModal(false);
    showToast('📝 Profile updated successfully!');
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }
    if (newPassword.length < 6) {
      setPasswordError('New password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }
    setPasswordError('');
    setShowChangePasswordModal(false);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    showToast('🔑 Password changed successfully!');
  };

  const toggleAccountLink = (provider: string) => {
    setLinkedAccounts((prev) => {
      const isConnected = !prev[provider];
      showToast(isConnected ? `🔗 ${provider} account connected!` : `Unlinked ${provider} account`);
      return { ...prev, [provider]: isConnected };
    });
  };

  const handleDownloadData = () => {
    setIsExporting(true);
    setTimeout(() => {
      const exportObject = {
        app: 'Mentora AI',
        user: {
          name: userName,
          email: userEmail,
          bio: userBio,
          level: 7,
          joined: 'Jan 15, 2024',
          plan: 'Free Plan',
        },
        activity: {
          studyTime: '48h 25m',
          quizzesCompleted: 128,
          streak: '14 days',
          xp: 2450,
        },
        preferences: {
          learningGoal,
          difficulty,
          studyTime,
          theme,
          language,
        },
        exportedAt: new Date().toISOString(),
      };

      const blob = new Blob([JSON.stringify(exportObject, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `mentora_data_${userName.toLowerCase().replace(/\s+/g, '_')}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setIsExporting(false);
      showToast('📥 Your data archive has been downloaded!');
    }, 800);
  };

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    logoutUser();
    showToast('🚪 Logged out successfully. Redirecting...');
    setTimeout(() => {
      router.push('/');
    }, 800);
  };

  const handleQuickAction = (actionTitle: string) => {
    if (actionTitle === 'Edit Profile') {
      handleOpenEditProfile();
    } else if (actionTitle === 'Change Password') {
      setShowChangePasswordModal(true);
    } else if (actionTitle === 'Linked Accounts') {
      setSettingsTab('Quick Settings');
    } else if (actionTitle === 'Download My Data') {
      handleDownloadData();
    } else if (actionTitle === 'Log Out') {
      setShowLogoutModal(true);
    }
  };

  return (
    <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-7 pb-20">
      {/* HERO HEADER */}
      <div className="space-y-1">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 flex items-center gap-2">
          Settings <Settings className="w-8 h-8 text-purple-600" />
        </h1>
        <p className="text-navy-600 text-sm max-w-2xl font-medium">
          Manage your account, preferences and learning experience.
        </p>
      </div>

      {/* Scope Filter Pills / Tabs Bar */}
      <div className="flex flex-wrap items-center gap-6 border-b border-[#EFEBE4] pb-2 text-xs font-extrabold">
        {[
          { id: 'Account', label: 'Account' },
          { id: 'Preferences', label: 'Preferences' },
          { id: 'Notifications', label: 'Notifications' },
          { id: 'Privacy & Security', label: 'Privacy & Security' },
          { id: 'Appearance', label: 'Appearance' },
          { id: 'Data & Storage', label: 'Data & Storage' },
          { id: 'Integrations', label: 'Integrations' },
          { id: 'Quick Settings', label: '⚡ Quick Settings' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setSettingsTab(tab.id)}
            className={`pb-2 relative transition-all ${settingsTab === tab.id
              ? 'text-purple-600 font-extrabold border-b-2 border-purple-600'
              : 'text-navy-600 hover:text-navy-900'
              }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* DUAL WORKSPACE GRID (Left 8 Cols Workspace Settings | Right 4 Cols Quick Settings) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT 8 COLS WORKSPACE */}
        <div className="lg:col-span-8 space-y-6">
          {/* SECTION 1: ACCOUNT SETTINGS & OVERVIEW */}
          {settingsTab === 'Account' && (
            <div className="space-y-6">
              {/* Profile Card */}
              <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 shrink-0">
                      <div className="w-full h-full rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 p-0.5">
                        <div className="w-full h-full rounded-full bg-amber-100 text-navy-900 font-extrabold text-2xl flex items-center justify-center">
                          {userAvatar}
                        </div>
                      </div>
                      <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-purple-600 text-white text-[9px] font-extrabold flex items-center justify-center border border-white">
                        7
                      </span>
                    </div>

                    <div>
                      <h3 className="font-extrabold text-navy-900 text-base">{userName}</h3>
                      <p className="text-xs text-navy-400 font-medium">{userEmail}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 text-[10px] font-extrabold">
                          Level 7 Learner
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-extrabold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          Active Account
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleOpenEditProfile}
                    className="px-4 py-2 rounded-xl bg-white border border-amber-200 text-purple-700 font-extrabold text-xs shadow-2xs hover:bg-cream-100 flex items-center gap-1.5 self-start sm:self-auto transition-all"
                  >
                    <span>✏️ Edit Profile</span>
                  </button>
                </div>
              </div>

              {/* Account Overview Section */}
              <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-5">
                <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-sm shrink-0">
                      📊
                    </div>
                    <div>
                      <h3 className="font-extrabold text-navy-900 text-sm">Account Overview</h3>
                      <p className="text-xs text-navy-500 font-medium">Complete summary of your account status, metrics, and membership details.</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-extrabold">
                    Free Plan Learner
                  </span>
                </div>

                {/* Key Account Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-2xl bg-[#FFF9EE] border border-[#FDE8C3] space-y-1">
                    <span className="text-[10px] font-extrabold text-navy-400 uppercase tracking-wider block">Member Since</span>
                    <span className="text-sm font-extrabold text-navy-900 block">Jan 15, 2024</span>
                    <span className="text-[10px] text-amber-700 font-semibold">2+ Years Active</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-purple-50/60 border border-purple-100 space-y-1">
                    <span className="text-[10px] font-extrabold text-navy-400 uppercase tracking-wider block">Account Type</span>
                    <span className="text-sm font-extrabold text-purple-700 block">Free Plan</span>
                    <span className="text-[10px] text-purple-600 font-semibold hover:underline cursor-pointer">Upgrade Tier ↗</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-1">
                    <span className="text-[10px] font-extrabold text-navy-400 uppercase tracking-wider block">Study Time</span>
                    <span className="text-sm font-extrabold text-navy-900 block">48h 25m</span>
                    <span className="text-[10px] text-emerald-700 font-semibold">+8h this week</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-blue-50/60 border border-blue-100 space-y-1">
                    <span className="text-[10px] font-extrabold text-navy-400 uppercase tracking-wider block">Current Streak</span>
                    <span className="text-sm font-extrabold text-navy-900 block">14 Days 🔥</span>
                    <span className="text-[10px] text-blue-700 font-semibold">Personal Best</span>
                  </div>
                </div>

                {/* Grouped Account Details */}
                <div className="space-y-3 pt-2 text-xs">
                  <h4 className="font-extrabold text-navy-900 text-xs">Grouped Account Details</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-base">📧</span>
                        <div>
                          <h5 className="font-extrabold text-navy-900">Email Address</h5>
                          <span className="text-[10px] text-navy-400 font-semibold">{userEmail}</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold">Verified</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-base">🎯</span>
                        <div>
                          <h5 className="font-extrabold text-navy-900">Quizzes Completed</h5>
                          <span className="text-[10px] text-navy-400 font-semibold">128 quizzes completed</span>
                        </div>
                      </div>
                      <span className="font-extrabold text-navy-900 text-xs">94.2% Accuracy</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-base">🛡️</span>
                        <div>
                          <h5 className="font-extrabold text-navy-900">Security & 2FA</h5>
                          <span className="text-[10px] text-navy-400 font-semibold">Two-factor protection enabled</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold">Protected</span>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-base">⚡</span>
                        <div>
                          <h5 className="font-extrabold text-navy-900">Total Experience</h5>
                          <span className="text-[10px] text-navy-400 font-semibold">2,450 XP accumulated</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-extrabold">Top 5%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 2: LEARNING PREFERENCES */}
          {settingsTab === 'Preferences' && (
            <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-sm shrink-0">
                    📖
                  </div>
                  <div>
                    <h3 className="font-extrabold text-navy-900 text-sm">Learning Preferences</h3>
                    <p className="text-xs text-navy-500 font-medium">Customize your learning experience according to your goals and interests.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="text-[10px] font-extrabold text-navy-400 block mb-1">Learning Goal</label>
                  <select value={learningGoal} onChange={(e) => setLearningGoal(e.target.value)} className="w-full bg-cream-100 border border-amber-200 text-navy-900 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none">
                    <option value="Master DSA">Master DSA ▾</option>
                    <option>Fullstack Development</option>
                    <option>Machine Learning</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-extrabold text-navy-400 block mb-1">Difficulty Level</label>
                  <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-full bg-cream-100 border border-amber-200 text-navy-900 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none">
                    <option value="Intermediate">Intermediate ▾</option>
                    <option>Beginner</option>
                    <option>Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-extrabold text-navy-400 block mb-1">Daily Study Time</label>
                  <select value={studyTime} onChange={(e) => setStudyTime(e.target.value)} className="w-full bg-cream-100 border border-amber-200 text-navy-900 text-xs font-bold rounded-xl px-3 py-2 focus:outline-none">
                    <option value="1 - 2 hours">1 - 2 hours ▾</option>
                    <option>30 mins - 1 hour</option>
                    <option>2+ hours</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 3: NOTIFICATION SETTINGS */}
          {settingsTab === 'Notifications' && (
            <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-sm shrink-0">
                  🔔
                </div>
                <div>
                  <h3 className="font-extrabold text-navy-900 text-sm">Notification Settings</h3>
                  <p className="text-xs text-navy-500 font-medium">Choose how and when you want to receive notifications.</p>
                </div>
              </div>

              <div className="space-y-3 pt-2 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-base">✉️</span>
                    <div>
                      <h4 className="font-extrabold text-navy-900">Email Notifications</h4>
                      <span className="text-[10px] text-navy-400 font-semibold">Receive updates on your email</span>
                    </div>
                  </div>
                  <input type="checkbox" checked={emailNotifs} onChange={(e) => setEmailNotifs(e.target.checked)} className="w-4 h-4 accent-emerald-500 rounded cursor-pointer" />
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-base">🔔</span>
                    <div>
                      <h4 className="font-extrabold text-navy-900">Push Notifications</h4>
                      <span className="text-[10px] text-navy-400 font-semibold">Receive instant push notifications</span>
                    </div>
                  </div>
                  <input type="checkbox" checked={pushNotifs} onChange={(e) => setPushNotifs(e.target.checked)} className="w-4 h-4 accent-emerald-500 rounded cursor-pointer" />
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-base">⏰</span>
                    <div>
                      <h4 className="font-extrabold text-navy-900">Reminder Alerts</h4>
                      <span className="text-[10px] text-navy-400 font-semibold">Get study reminders and streak alerts</span>
                    </div>
                  </div>
                  <input type="checkbox" checked={reminderAlerts} onChange={(e) => setReminderAlerts(e.target.checked)} className="w-4 h-4 accent-emerald-500 rounded cursor-pointer" />
                </div>
              </div>
            </div>
          )}

          {/* SECTION 4: PRIVACY & SECURITY */}
          {settingsTab === 'Privacy & Security' && (
            <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm shrink-0">
                  🛡️
                </div>
                <div>
                  <h3 className="font-extrabold text-navy-900 text-sm">Privacy & Security</h3>
                  <p className="text-xs text-navy-500 font-medium">Manage your privacy settings and keep your account secure.</p>
                </div>
              </div>

              <div className="space-y-3 pt-2 text-xs">
                <div onClick={() => setShowChangePasswordModal(true)} className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between cursor-pointer hover:border-amber-200">
                  <div className="flex items-center gap-3">
                    <span className="text-base">🔑</span>
                    <div>
                      <h4 className="font-extrabold text-navy-900">Change Password</h4>
                      <span className="text-[10px] text-navy-400 font-semibold">Update your account password</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-navy-400" />
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between cursor-pointer hover:border-amber-200">
                  <div className="flex items-center gap-3">
                    <span className="text-base">🔐</span>
                    <div>
                      <h4 className="font-extrabold text-navy-900">Two-Factor Authentication</h4>
                      <span className="text-[10px] text-navy-400 font-semibold">Add an extra layer of security</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold">Enabled</span>
                    <ChevronRight className="w-4 h-4 text-navy-400" />
                  </div>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between cursor-pointer hover:border-amber-200">
                  <div className="flex items-center gap-3">
                    <span className="text-base">📱</span>
                    <div>
                      <h4 className="font-extrabold text-navy-900">Login Activity</h4>
                      <span className="text-[10px] text-navy-400 font-semibold">View your recent login activity</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-navy-400" />
                </div>
              </div>
            </div>
          )}

          {/* SECTION 5: APPEARANCE */}
          {settingsTab === 'Appearance' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold text-sm shrink-0">
                    🎨
                  </div>
                  <div>
                    <h3 className="font-extrabold text-navy-900 text-sm">Appearance</h3>
                    <p className="text-[10px] text-navy-500 font-medium">Customize how Mentora AI looks and feels.</p>
                  </div>
                </div>

                <div className="space-y-3 text-xs pt-1">
                  <div>
                    <label className="text-[10px] font-extrabold text-navy-400 block mb-1">Theme</label>
                    <div className="flex gap-2">
                      <button onClick={() => setTheme('Light')} className={`flex-1 py-1.5 rounded-xl font-extrabold ${theme === 'Light' ? 'bg-purple-600 text-white' : 'border border-amber-200 text-navy-700 bg-white'}`}>Light</button>
                      <button onClick={() => setTheme('Dark')} className={`flex-1 py-1.5 rounded-xl font-extrabold ${theme === 'Dark' ? 'bg-purple-600 text-white' : 'border border-amber-200 text-navy-700 bg-white'}`}>Dark</button>
                      <button onClick={() => setTheme('System')} className={`flex-1 py-1.5 rounded-xl font-extrabold ${theme === 'System' ? 'bg-purple-600 text-white' : 'border border-amber-200 text-navy-700 bg-white'}`}>System</button>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-extrabold text-navy-400 block mb-1">Accent Color</label>
                    <div className="flex items-center gap-2 pt-1">
                      {['purple', 'blue', 'emerald', 'amber', 'rose'].map((color) => (
                        <span
                          key={color}
                          onClick={() => setAccentColor(color)}
                          className={`w-6 h-6 rounded-full cursor-pointer ${accentColor === color ? 'border-2 border-white ring-2 ring-purple-600 flex items-center justify-center text-white text-[10px]' : ''} ` + (color === 'purple' ? 'bg-purple-600' : color === 'blue' ? 'bg-blue-500' : color === 'emerald' ? 'bg-emerald-500' : color === 'amber' ? 'bg-amber-500' : 'bg-rose-500')}
                        >
                          {accentColor === color && '✓'}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center font-bold text-sm shrink-0">
                    🌐
                  </div>
                  <div>
                    <h3 className="font-extrabold text-navy-900 text-sm">Language</h3>
                    <p className="text-[10px] text-navy-500 font-medium">Choose your preferred language.</p>
                  </div>
                </div>

                <div className="pt-2">
                  <select value={language} onChange={(e) => setLanguage(e.target.value)} className="w-full bg-cream-100 border border-amber-200 text-navy-900 text-xs font-bold rounded-xl px-3 py-2.5 focus:outline-none">
                    <option value="English">English ▾</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>Hindi</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 6: DATA & STORAGE */}
          {settingsTab === 'Data & Storage' && (
            <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-cyan-100 text-cyan-600 flex items-center justify-center font-bold text-sm shrink-0">
                  💾
                </div>
                <div>
                  <h3 className="font-extrabold text-navy-900 text-sm">Data & Storage</h3>
                  <p className="text-xs text-navy-500 font-medium">Manage your data, downloads and storage preferences.</p>
                </div>
              </div>

              <div className="space-y-3 pt-2 text-xs">
                <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between">
                  <div>
                    <h4 className="font-extrabold text-navy-900">Clear Cache</h4>
                    <span className="text-[10px] text-navy-400 font-semibold">Free up temporary data</span>
                  </div>
                  <button onClick={() => showToast('🧹 Cache cleared successfully!')} className="px-4 py-1.5 rounded-xl bg-white border border-amber-200 text-purple-700 font-extrabold text-xs shadow-2xs hover:bg-cream-100">
                    Clear
                  </button>
                </div>

                <div className="p-3.5 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] flex items-center justify-between">
                  <div>
                    <h4 className="font-extrabold text-navy-900">Download My Data</h4>
                    <span className="text-[10px] text-navy-400 font-semibold">Export JSON copy of your account data</span>
                  </div>
                  <button onClick={handleDownloadData} disabled={isExporting} className="px-4 py-1.5 rounded-xl bg-white border border-amber-200 text-purple-700 font-extrabold text-xs shadow-2xs hover:bg-cream-100">
                    {isExporting ? 'Exporting...' : 'Export JSON'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* SECTION 7: INTEGRATIONS */}
          {settingsTab === 'Integrations' && (
            <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm shrink-0">
                  🔌
                </div>
                <div>
                  <h3 className="font-extrabold text-navy-900 text-sm">Integrations</h3>
                  <p className="text-xs text-navy-500 font-medium">Connect Mentora AI with your favorite tools.</p>
                </div>
              </div>
              <div className="pt-4 text-center">
                <p className="text-sm font-bold text-navy-400">No integrations available yet.</p>
              </div>
            </div>
          )}

          {/* SECTION 8: QUICK SETTINGS TAB */}
          {settingsTab === 'Quick Settings' && (
            <div className="space-y-6">
              <div className="bg-white border border-[#EFEBE4] rounded-3xl p-6 shadow-sm space-y-4">
                <div className="space-y-4 pt-2">
                  {/* Linked Accounts */}
                  <div className="p-4 rounded-2xl bg-[#FAFAFA] border border-[#F0F0EE] space-y-4">
                    <div className="flex items-center gap-3.5">
                      <span className="text-2xl p-2.5 rounded-2xl bg-emerald-100/80">🔗</span>
                      <div>
                        <h4 className="font-extrabold text-navy-900 text-sm">Linked Accounts</h4>
                        <p className="text-xs text-navy-500 font-medium">Manage connected OAuth providers and external account integrations.</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs">
                      {[
                        { name: 'Google', icon: '🌐', detail: 'ananya@gmail.com' },
                        { name: 'GitHub', icon: '💻', detail: '@ananya-dev' },
                        { name: 'LinkedIn', icon: '💼', detail: 'Professional Profile' },
                        { name: 'Discord', icon: '💬', detail: 'Community Handle' },
                      ].map((acc) => {
                        const isConnected = linkedAccounts[acc.name];
                        return (
                          <div key={acc.name} className="p-3 rounded-xl bg-white border border-[#EFEBE4] flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <span className="text-base">{acc.icon}</span>
                              <div>
                                <h5 className="font-extrabold text-navy-900">{acc.name}</h5>
                                <span className="text-[10px] text-navy-400 font-semibold">{acc.detail}</span>
                              </div>
                            </div>
                            <button
                              onClick={() => toggleAccountLink(acc.name)}
                              className={`px-3 py-1 rounded-lg text-[10px] font-extrabold transition-all ${isConnected
                                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200'
                                  : 'bg-cream-100 text-navy-700 border border-amber-200 hover:bg-purple-50 hover:text-purple-700'
                                }`}
                            >
                              {isConnected ? 'Connected ✓' : 'Connect'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT 4 COLS WORKSPACE PANEL */}
        <div className="lg:col-span-4 space-y-6">
          {/* Card 2: Need Help? */}
          <div className="bg-white border border-[#EFEBE4] rounded-3xl p-5 shadow-sm space-y-4">
            <div>
              <h3 className="font-extrabold text-sm text-navy-900">Need Help?</h3>
              <p className="text-[10px] text-navy-500 font-medium">We're here to help you with any settings or account issues.</p>
            </div>

            <button
              onClick={() => router.push('/dashboard/help-support')}
              className="w-full py-2.5 rounded-xl bg-white border border-amber-200 text-purple-700 font-extrabold text-xs shadow-2xs hover:bg-cream-100 flex items-center justify-center gap-1.5"
            >
              <span>❓ Visit Help Center</span>
            </button>

            <div className="pt-2 border-t border-[#F0F0EE] flex items-center justify-between text-xs font-bold text-navy-700 cursor-pointer hover:text-purple-600">
              <span className="flex items-center gap-2">✉️ Contact Support</span>
              <ChevronRight className="w-3.5 h-3.5 text-navy-400" />
            </div>
          </div>
        </div>
      </div>

      {/* MODAL 1: EDIT PROFILE */}
      <AnimatePresence>
        {showEditProfileModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 border border-[#EFEBE4] max-w-md w-full shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-3">
                <h3 className="font-extrabold text-navy-900 text-base flex items-center gap-2">
                  📝 Edit Profile
                </h3>
                <button onClick={() => setShowEditProfileModal(false)} className="p-1 text-navy-400 hover:text-navy-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                <div>
                  <label className="font-extrabold text-navy-700 block mb-1">Avatar Preset</label>
                  <div className="flex items-center gap-2">
                    {['👩‍🎓', '💻', '🚀', '🎓', '⚡', '🧠'].map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => setEditAvatarDraft(emoji)}
                        className={`w-9 h-9 rounded-2xl text-lg flex items-center justify-center transition-all ${editAvatarDraft === emoji
                          ? 'bg-purple-100 border-2 border-purple-600 scale-110'
                          : 'bg-cream-100 border border-amber-200 hover:bg-amber-100'
                          }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-extrabold text-navy-700 block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={editNameDraft}
                    onChange={(e) => setEditNameDraft(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-amber-200 font-bold text-navy-900 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
                    required
                  />
                </div>

                <div>
                  <label className="font-extrabold text-navy-700 block mb-1">Email Address</label>
                  <input
                    type="email"
                    value={editEmailDraft}
                    onChange={(e) => setEditEmailDraft(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-amber-200 font-bold text-navy-900 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
                    required
                  />
                </div>

                <div>
                  <label className="font-extrabold text-navy-700 block mb-1">Headline / Bio</label>
                  <input
                    type="text"
                    value={editBioDraft}
                    onChange={(e) => setEditBioDraft(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-amber-200 font-semibold text-navy-900 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowEditProfileModal(false)}
                    className="px-4 py-2 rounded-xl bg-white border border-amber-200 text-navy-700 font-bold text-xs hover:bg-cream-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs shadow-sm"
                  >
                    Save Profile Changes
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 2: CHANGE PASSWORD */}
      <AnimatePresence>
        {showChangePasswordModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 border border-[#EFEBE4] max-w-md w-full shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-[#F0F0EE] pb-3">
                <h3 className="font-extrabold text-navy-900 text-base flex items-center gap-2">
                  🔑 Change Password
                </h3>
                <button onClick={() => setShowChangePasswordModal(false)} className="p-1 text-navy-400 hover:text-navy-900">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {passwordError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              <form onSubmit={handleSavePassword} className="space-y-3 text-xs">
                <div>
                  <label className="font-extrabold text-navy-700 block mb-1">Current Password</label>
                  <input
                    type={showPasswords ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-amber-200 font-bold text-navy-900 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
                    required
                  />
                </div>

                <div>
                  <label className="font-extrabold text-navy-700 block mb-1">New Password</label>
                  <input
                    type={showPasswords ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-amber-200 font-bold text-navy-900 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
                    required
                  />
                </div>

                <div>
                  <label className="font-extrabold text-navy-700 block mb-1">Confirm New Password</label>
                  <input
                    type={showPasswords ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-cream-100 border border-amber-200 font-bold text-navy-900 text-xs focus:outline-none focus:ring-2 focus:ring-purple-400"
                    required
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="showPass"
                    checked={showPasswords}
                    onChange={(e) => setShowPasswords(e.target.checked)}
                    className="accent-purple-600 rounded cursor-pointer"
                  />
                  <label htmlFor="showPass" className="text-navy-600 font-semibold text-[11px] cursor-pointer">
                    Show passwords
                  </label>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowChangePasswordModal(false)}
                    className="px-4 py-2 rounded-xl bg-white border border-amber-200 text-navy-700 font-bold text-xs hover:bg-cream-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-xs shadow-sm"
                  >
                    Update Password
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 3: LOG OUT CONFIRMATION */}
      <AnimatePresence>
        {showLogoutModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-3xl p-6 border border-[#EFEBE4] max-w-sm w-full shadow-2xl space-y-4 text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-600 font-extrabold text-2xl flex items-center justify-center mx-auto">
                🚪
              </div>
              <div>
                <h3 className="font-extrabold text-navy-900 text-base">Confirm Log Out</h3>
                <p className="text-xs text-navy-500 font-medium mt-1">
                  Are you sure you want to log out of your Mentora AI account?
                </p>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className="flex-1 py-2.5 rounded-xl bg-white border border-amber-200 text-navy-700 font-bold text-xs hover:bg-cream-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmLogout}
                  className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs shadow-sm"
                >
                  Yes, Log Out
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOAST FEEDBACK NOTIFICATION */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 bg-navy-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-navy-700 text-xs font-extrabold flex items-center gap-2.5"
          >
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
