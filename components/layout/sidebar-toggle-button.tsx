'use client';

import React from 'react';
import { Menu, X } from 'lucide-react';
import { useSidebar } from '../../frontend/config/sidebar-context';

export default function SidebarToggleButton() {
  const { isSidebarOpen, toggleSidebar } = useSidebar();

  return (
    <button
      onClick={toggleSidebar}
      className="p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
      title={isSidebarOpen ? "사이드바 닫기" : "사이드바 열기"}
    >
      {isSidebarOpen ? (
        <X className="w-5 h-5 text-gray-600" />
      ) : (
        <Menu className="w-5 h-5 text-gray-600" />
      )}
    </button>
  );
}
