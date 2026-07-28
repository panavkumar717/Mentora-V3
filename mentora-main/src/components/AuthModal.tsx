'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, User, GraduationCap, Building2, ArrowRight, Lock, Eye, EyeOff } from 'lucide-react';
import { useUserProfile } from '../hooks/useUserProfile';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'signin' | 'signup';
  onSignInSuccess?: () => void;
}

export default function AuthModal({ isOpen, onClose, initialMode = 'signin', onSignInSuccess }: AuthModalProps) {
  const [role, setRole] = useState<'student' | 'teacher' | 'institution'>('student');
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  
  // Sign In inputs
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');

  // Sign Up inputs
  const [fullName, setFullName] = useState('');
  const [signupUsername, setSignupUsername] = useState('');
  const [signupEmail, setSignupEmail] = useState('');

  const [showPassword, setShowPassword] = useState(false);

  const { loginUser, registerUser } = useUserProfile();

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
    }
  }, [isOpen, initialMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (mode === 'signin') {
      if (!usernameOrEmail || !password) return;
      loginUser(usernameOrEmail);
    } else {
      if (!signupUsername || !signupEmail || !password) return;
      registerUser(fullName || signupUsername, signupUsername, signupEmail, role);
    }

    onClose();
    if (onSignInSuccess) {
      onSignInSuccess();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg glass-card rounded-3xl p-6 sm:p-8 z-10 overflow-hidden shadow-2xl bg-white/95 border border-amber-200/50"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full text-navy-600 hover:text-navy-900 hover:bg-amber-100/50 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600">MENTORA AI Platform</span>
            </div>

            <h3 className="text-2xl font-bold text-navy-900 mb-1">
              {mode === 'signin' ? 'Sign In to Your Account' : 'Create Free Account'}
            </h3>
            <p className="text-sm text-navy-600 mb-6">
              {mode === 'signin'
                ? 'Enter your credentials to access your saved profile & dashboard.'
                : 'Join 500,000+ learners mastering subjects with personalized AI.'}
            </p>

            {/* Role Selector Tabs (Only shown during Sign Up) */}
            {mode === 'signup' && (
              <div className="grid grid-cols-3 gap-2 p-1 bg-cream-200/70 rounded-2xl mb-5">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-xl transition-all ${
                    role === 'student' ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-600 hover:text-navy-900'
                  }`}
                >
                  <User className="w-3.5 h-3.5" />
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole('teacher')}
                  className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-xl transition-all ${
                    role === 'teacher' ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-600 hover:text-navy-900'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  Educator
                </button>
                <button
                  type="button"
                  onClick={() => setRole('institution')}
                  className={`flex items-center justify-center gap-1.5 py-2 text-xs font-semibold rounded-xl transition-all ${
                    role === 'institution' ? 'bg-white text-navy-900 shadow-sm' : 'text-navy-600 hover:text-navy-900'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  School
                </button>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signin' ? (
                /* SIGN IN FORM FIELDS */
                <>
                  <div>
                    <label className="block text-xs font-extrabold text-navy-800 mb-1.5">
                      Username or Email
                    </label>
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500">
                        <User className="w-4 h-4" />
                      </div>
                      <input
                        type="text"
                        required
                        value={usernameOrEmail}
                        onChange={(e) => setUsernameOrEmail(e.target.value)}
                        placeholder="Enter your username or email"
                        className="w-full pl-10 pr-4 py-3 rounded-2xl bg-cream-100/60 border border-amber-200/60 text-navy-900 text-sm font-medium placeholder:text-navy-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-extrabold text-navy-800">
                        Password
                      </label>
                      <a
                        href="#forgot"
                        onClick={(e) => {
                          e.preventDefault();
                          alert('Password reset link sent to your registered email!');
                        }}
                        className="text-[11px] font-bold text-amber-600 hover:underline"
                      >
                        Forgot password?
                      </a>
                    </div>
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-500">
                        <Lock className="w-4 h-4" />
                      </div>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full pl-10 pr-10 py-3 rounded-2xl bg-cream-100/60 border border-amber-200/60 text-navy-900 text-sm font-medium placeholder:text-navy-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy-400 hover:text-navy-800"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                /* SIGN UP FORM FIELDS */
                <>
                  <div>
                    <label className="block text-xs font-extrabold text-navy-800 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Alex Johnson"
                      className="w-full px-4 py-3 rounded-2xl bg-cream-100/60 border border-amber-200/60 text-navy-900 text-sm font-medium placeholder:text-navy-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-navy-800 mb-1.5">
                      Username
                    </label>
                    <input
                      type="text"
                      required
                      value={signupUsername}
                      onChange={(e) => setSignupUsername(e.target.value)}
                      placeholder="choose_username"
                      className="w-full px-4 py-3 rounded-2xl bg-cream-100/60 border border-amber-200/60 text-navy-900 text-sm font-medium placeholder:text-navy-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-navy-800 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={signupEmail}
                      onChange={(e) => setSignupEmail(e.target.value)}
                      placeholder="alex@university.edu"
                      className="w-full px-4 py-3 rounded-2xl bg-cream-100/60 border border-amber-200/60 text-navy-900 text-sm font-medium placeholder:text-navy-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-navy-800 mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Create a strong password"
                      className="w-full px-4 py-3 rounded-2xl bg-cream-100/60 border border-amber-200/60 text-navy-900 text-sm font-medium placeholder:text-navy-500/50 focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-500 transition-all"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 group transition-all"
              >
                <span>{mode === 'signup' ? 'Create Free Account' : 'Sign In'}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>

            {/* Toggle Mode Footer */}
            <div className="mt-6 pt-4 border-t border-amber-100 flex items-center justify-between text-xs text-navy-600">
              <span>
                {mode === 'signup' ? 'Already have an account?' : "Don't have an account yet?"}
              </span>
              <button
                onClick={() => setMode(mode === 'signup' ? 'signin' : 'signup')}
                className="font-bold text-amber-600 hover:text-orange-600 transition-colors"
              >
                {mode === 'signup' ? 'Sign In' : 'Create Account'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
