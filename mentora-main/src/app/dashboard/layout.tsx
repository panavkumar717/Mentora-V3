'use client';

import React from 'react';
import Sidebar from '@/components/dashboard/Sidebar';
import TopNavbar from '@/components/dashboard/TopNavbar';
import SearchModal from '@/components/modals/SearchModal';
import { useSidebar } from '@/hooks/useSidebar';
import { useNotifications } from '@/hooks/useNotifications';
import { useSearch } from '@/hooks/useSearch';
import { AnimatePresence, motion } from 'framer-motion';
import { PlannerProvider } from '../../context/PlannerContext';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { mobileSidebarOpen, toggleMobileSidebar, closeMobileSidebar } = useSidebar();
  const { showNotifications, toggleNotifications } = useNotifications();
  const { showSearchModal, toggleSearchModal, closeSearchModal, searchQuery, setSearchQuery } = useSearch();

  return (
    <div className="min-h-screen w-full bg-[#FAF9F5] text-navy-900 font-sans selection:bg-amber-100 selection:text-amber-800">
      {/* Sidebar Overlay */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobileSidebar}
            className="fixed inset-0 bg-navy-950/40 backdrop-blur-sm z-40"
          />
        )}
      </AnimatePresence>

      <Sidebar
        mobileSidebarOpen={mobileSidebarOpen}
        closeMobileSidebar={closeMobileSidebar}
      />

      <div className="min-h-screen w-full flex flex-col">
        <PlannerProvider>
          <TopNavbar
            toggleMobileSidebar={toggleMobileSidebar}
            toggleSearchModal={toggleSearchModal}
            showNotifications={showNotifications}
            toggleNotifications={toggleNotifications}
          />

          {/* Page specific content rendered here */}
          {children}
        </PlannerProvider>
      </div>

      {/* Global Modals */}
      <SearchModal
        showSearchModal={showSearchModal}
        closeSearchModal={closeSearchModal}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
    </div>
  );
}
