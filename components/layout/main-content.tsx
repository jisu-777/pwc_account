"use client";

import React from 'react';
import { useSidebar } from '../../frontend/config/sidebar-context';

interface MainContentProps {
  children: React.ReactNode;
}

export default function MainContent({ children }: MainContentProps) {
  const { isSidebarOpen } = useSidebar();
  
  return (
    <main className={`flex-1 overflow-auto transition-all duration-300 ease-in-out ${
      isSidebarOpen 
        ? 'ml-0' // 사이드바 열림: 마진 없음 (flexbox가 자동으로 공간 조정)
        : 'ml-0' // 사이드바 닫힘: 마진 없음 (flexbox가 자동으로 공간 조정)
    }`}>
      {/* 메인 콘텐츠 */}
      <div className="py-6 px-6 transition-all duration-300 ease-in-out mx-auto max-w-7xl">
        {children}
      </div>
      
      {/* 심플한 푸터 */}
      <footer className="border-t border-gray-300 py-6 px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8">
                <img src="/images/logo_v2.png" alt="Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-sm text-gray-600">© 2024 책무관리시스템. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <span>문의: support@example.com</span>
              <span>전화: 02-1234-5678</span>
            </div>
          </div>
      </footer>
    </main>
  );
}
