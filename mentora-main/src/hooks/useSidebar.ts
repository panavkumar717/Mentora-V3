import { useState } from 'react';

export function useSidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen((prev) => !prev);
  const closeSidebar = () => setSidebarOpen(false);
  const openSidebar = () => setSidebarOpen(true);

  return {
    sidebarOpen,
    toggleSidebar,
    closeSidebar,
    openSidebar,
    // Backwards compatibility aliases
    mobileSidebarOpen: sidebarOpen,
    toggleMobileSidebar: toggleSidebar,
    closeMobileSidebar: closeSidebar,
  };
}

