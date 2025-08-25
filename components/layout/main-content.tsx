"use client";

import React from 'react';
import { useSidebar } from '../../frontend/config/sidebar-context';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

interface MainContentProps {
  children: React.ReactNode;
}

export default function MainContent({ children }: MainContentProps) {
  const { isSidebarOpen } = useSidebar();
  const pathname = usePathname();
  
  // 메인 페이지인지 확인 (경로가 '/'인 경우)
  const isMainPage = pathname === '/';
  
  return (
    <main className={`flex-1 overflow-auto transition-all duration-300 ease-in-out ${
      isSidebarOpen 
        ? 'ml-0' // 사이드바 열림: 마진 없음 (flexbox가 자동으로 공간 조정)
        : 'ml-0' // 사이드바 닫힘: 마진 없음 (flexbox가 자동으로 공간 조정)
    }`}>
      {/* 메인 콘텐츠 */}
      <div className={`py-6 px-6 transition-all duration-300 ease-in-out mx-auto min-h-screen ${
        isMainPage ? 'bg-[#B8B8B8] w-full' : 'bg-white max-w-7xl'
      }`}>
        {children}
      </div>
      
      {/* 심플한 푸터 */}
      <footer className={`py-6 px-4 transition-all duration-300 ease-in-out ${
        isMainPage 
          ? 'bg-[#9A9A9A] border-t border-[#7A7A7A]' 
          : 'bg-white border-t border-gray-300'
      }`}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
             
              <span className={`text-sm ${isMainPage ? 'text-gray-900' : 'text-gray-600'}`}>© 2024 책무관리시스템. All rights reserved.</span>
            </div>
            <div className={`flex items-center gap-6 text-sm ${isMainPage ? 'text-gray-700' : 'text-gray-500'}`}>
              <span>문의: support@example.com</span>
              
            </div>
          </div>
      </footer>
    </main>
  );
}
