'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sparkles, X, LogOut } from 'lucide-react';
import { SIDEBAR_NAV_GROUPS } from '@/constants/sidebar';

interface SidebarProps {
  mobileSidebarOpen: boolean;
  closeMobileSidebar: () => void;
  onBackToLanding?: () => void;
}

export default function Sidebar({ mobileSidebarOpen, closeMobileSidebar, onBackToLanding }: SidebarProps) {
  const pathname = usePathname();

  // Helper to determine if a route is active
  const isActiveRoute = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard';
    }
    return pathname.startsWith(href);
  };

  return (
    <aside
      className={`fixed top-0 bottom-0 left-0 z-50 w-64 h-screen bg-white border-r border-[#EFEBE4] flex flex-col p-4 flex-shrink-0 overflow-y-auto custom-scrollbar transition-transform duration-300 ease-in-out ${mobileSidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
    >
      <div className="space-y-4">
        {/* Logo & Brand Header */}
        <div className="flex items-center justify-between px-1 pt-0.5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-amber-500 via-amber-600 to-orange-500 flex items-center justify-center text-white shadow-md shadow-amber-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-extrabold text-base tracking-tight text-navy-900 flex items-center gap-1">
                Mentora <span className="text-amber-600 font-bold">AI</span>
              </h1>
              <p className="text-[10px] text-navy-500 font-medium tracking-wider">Learn. Build. Succeed.</p>
            </div>
          </div>
          <button
            onClick={closeMobileSidebar}
            className="text-navy-500 hover:text-navy-900 p-1 hover:bg-cream-100 rounded-lg transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav Group 1: HOME */}
        <div>
          <Link
            href="/dashboard"
            onClick={closeMobileSidebar}
            className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl font-bold text-xs transition-all ${isActiveRoute('/dashboard')
                ? 'bg-[#FFF9EE] border border-[#FDE8C3] text-navy-900 shadow-xs'
                : 'text-navy-600 hover:text-navy-900 hover:bg-cream-100'
              }`}
          >
            {React.createElement(require('lucide-react').Home, {
              className: `w-4 h-4 ${isActiveRoute('/dashboard') ? 'text-amber-600' : 'text-navy-500'}`
            })}
            <span>Home</span>
          </Link>
        </div>

        {/* Dynamic Nav Groups */}
        {SIDEBAR_NAV_GROUPS.map((group) => (
          <div key={group.group} className="space-y-1">
            <p className="px-3.5 text-[10px] font-extrabold tracking-wider text-navy-400 uppercase">
              {group.group}
            </p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = isActiveRoute(item.href);
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={closeMobileSidebar}
                  className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${isActive
                      ? 'bg-[#FFF9EE] border border-[#FDE8C3] text-navy-900 font-bold shadow-xs'
                      : 'text-navy-600 hover:text-navy-900 hover:bg-cream-100/60'
                    }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-amber-600' : 'text-navy-500'}`} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom Gamification Streak Banner */}
      <div className="mt-auto pt-4 border-t border-[#EFEBE4] shrink-0">
        {onBackToLanding && (
          <button
            onClick={() => {
              closeMobileSidebar();
              onBackToLanding();
            }}
            className="w-full py-2 px-3 rounded-xl bg-white hover:bg-cream-100 border border-amber-200/80 text-navy-800 text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs"
          >
            <LogOut className="w-3.5 h-3.5 text-amber-600" />
            <span>Logout</span>
          </button>
        )}
      </div>
    </aside>
  );
}
