'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Trophy, Medal, Star, Target, Crown, Users } from 'lucide-react';

export default function Page() {
  const router = useRouter();

  return (
    <main className="p-6 sm:p-8 max-w-[1550px] mx-auto w-full space-y-7 pb-20">
      {/* HERO HEADER */}
      <div className="space-y-4">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-navy-900 flex items-center gap-2">
          Leaderboard <Trophy className="w-8 h-8 text-amber-500" />
        </h1>
        <p className="text-navy-600 text-sm max-w-2xl font-medium">
          See how you stack up against other learners. Keep pushing to the top!
        </p>
      </div>

      {/* TOP 3 PODIUM */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200/50 shadow-xl shadow-amber-900/5 flex flex-col md:flex-row items-end justify-center gap-4 sm:gap-8 pt-12">
        {/* Rank 2 */}
        <div className="flex flex-col items-center pb-4 w-full md:w-48 order-2 md:order-1">
          <div className="relative mb-4">
            <div className="w-20 h-20 rounded-full bg-slate-200 border-4 border-slate-300 shadow-lg flex items-center justify-center text-slate-500 text-2xl font-bold">JD</div>
            <div className="absolute -bottom-3 -right-3 w-8 h-8 bg-slate-400 rounded-full border-2 border-white flex items-center justify-center text-white font-bold text-xs shadow-md">2</div>
          </div>
          <h3 className="font-extrabold text-navy-900 mb-1">John Doe</h3>
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full mb-4">
            <Star className="w-3.5 h-3.5 fill-current" />
            12,450 pts
          </div>
          <div className="w-full h-32 bg-gradient-to-t from-slate-200 to-slate-100 rounded-t-2xl shadow-inner border-t-4 border-slate-300 flex items-end justify-center pb-4">
          </div>
        </div>

        {/* Rank 1 */}
        <div className="flex flex-col items-center pb-8 w-full md:w-56 order-1 md:order-2 z-10 relative">
          <Crown className="w-10 h-10 text-amber-500 mb-2 absolute -top-12 animate-bounce" />
          <div className="relative mb-4">
            <div className="w-24 h-24 rounded-full bg-amber-100 border-4 border-amber-400 shadow-lg shadow-amber-500/20 flex items-center justify-center text-amber-700 text-3xl font-bold">AN</div>
            <div className="absolute -bottom-3 -right-3 w-10 h-10 bg-amber-500 rounded-full border-2 border-white flex items-center justify-center text-white font-extrabold text-sm shadow-md">1</div>
          </div>
          <h3 className="font-extrabold text-navy-900 text-lg mb-1">Ananya (You)</h3>
          <div className="flex items-center gap-1.5 text-sm font-extrabold text-amber-600 bg-amber-50 px-4 py-1.5 rounded-full mb-4">
            <Star className="w-4 h-4 fill-current" />
            15,200 pts
          </div>
          <div className="w-full h-40 bg-gradient-to-t from-amber-200 to-amber-100 rounded-t-2xl shadow-inner border-t-4 border-amber-400 flex items-end justify-center pb-4">
          </div>
        </div>

        {/* Rank 3 */}
        <div className="flex flex-col items-center pb-2 w-full md:w-48 order-3 md:order-3">
          <div className="relative mb-4">
            <div className="w-20 h-20 rounded-full bg-amber-900/10 border-4 border-amber-700/40 shadow-lg flex items-center justify-center text-amber-900/60 text-2xl font-bold">AS</div>
            <div className="absolute -bottom-3 -right-3 w-8 h-8 bg-amber-700/60 rounded-full border-2 border-white flex items-center justify-center text-white font-bold text-xs shadow-md">3</div>
          </div>
          <h3 className="font-extrabold text-navy-900 mb-1">Alice Smith</h3>
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full mb-4">
            <Star className="w-3.5 h-3.5 fill-current" />
            11,100 pts
          </div>
          <div className="w-full h-24 bg-gradient-to-t from-amber-900/10 to-amber-900/5 rounded-t-2xl shadow-inner border-t-4 border-amber-700/40 flex items-end justify-center pb-4">
          </div>
        </div>
      </div>

      {/* LEADERBOARD TABLE */}
      <div className="bg-white rounded-3xl border border-amber-200/50 shadow-xl shadow-amber-900/5 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-navy-900 flex items-center gap-2">
            Global Rankings <Globe className="w-5 h-5 text-purple-600" />
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100 text-xs font-extrabold text-navy-500 uppercase tracking-wider">
                <th className="p-4 pl-6">Rank</th>
                <th className="p-4">Student</th>
                <th className="p-4 text-center">Badges</th>
                <th className="p-4 text-right pr-6">Total Points</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { rank: 4, name: 'David Kim', points: '10,800', badges: 8, avatar: 'DK' },
                { rank: 5, name: 'Emma Wilson', points: '9,450', badges: 6, avatar: 'EW' },
                { rank: 6, name: 'Michael Chen', points: '8,900', badges: 5, avatar: 'MC' },
                { rank: 7, name: 'Sarah Jones', points: '8,200', badges: 4, avatar: 'SJ' },
              ].map((user) => (
                <tr key={user.rank} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 pl-6 font-bold text-navy-400">#{user.rank}</td>
                  <td className="p-4 font-bold text-navy-900 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs">
                      {user.avatar}
                    </div>
                    {user.name}
                  </td>
                  <td className="p-4 text-center">
                    <div className="inline-flex items-center gap-1 bg-slate-100 px-2 py-1 rounded-md text-xs font-bold text-slate-600">
                      <Medal className="w-3.5 h-3.5 text-slate-400" />
                      {user.badges}
                    </div>
                  </td>
                  <td className="p-4 pr-6 text-right font-extrabold text-amber-600">
                    {user.points} pts
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

// Just defining Globe here as a quick workaround for the missing icon since we used it above
function Globe(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M2 12h20" />
    </svg>
  );
}
