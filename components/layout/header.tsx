"use client"

import { Bell, User, LogIn, Settings, ChevronDown } from "lucide-react"
import Link from "next/link"
import Image from 'next/image'
import { useState } from "react"
import "@/app/globals.css";

export default function MainHeader() {
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const toggleProfile = () => {
    setIsProfileOpen(!isProfileOpen)
  }

  return (
    <header className="bg-black text-white border-b-2 border-gray-700 backdrop-blur-sm px-7 flex items-center justify-between z-20 h-[50px]">
     
     <Link href="/" className="hover:opacity-80 transition-opacity">
      {/* 왼쪽 영역 */}
      <div className="flex items-center gap-3">
        
          <Image
            src="/images/logo_white.png"
            alt="Logo"
            width={50}
            height={45}
          />
       
       
        <h1 className="text-lg font-bold text-white">책무관리시스템</h1>
         
      </div>
</Link>
      {/* 오른쪽 영역 - 아이콘들 */}
      <div className="flex items-center gap-4 text-base font-semibold text-white">
        {/* 로그인 아이콘 */}
        <button 
          className="p-2 rounded-lg transition-colors underline-hover cursor-pointer text-white hover:text-gray-300"
          title="로그아웃"
        >
          <LogIn className="w-5 h-5" />
        </button>

        {/* 알림 아이콘 */}
        <button 
          className="p-2 rounded-lg transition-colors relative underline-hover cursor-pointer text-white hover:text-gray-300"
          title="알림"
        >
          <Bell className="w-5 h-5" />
          {/* 알림 뱃지
          <span 
            className="absolute -top-0 -right-0 text-white text-xs rounded-full w-3 h-3 flex items-center justify-center text-center z-30"
            style={{
              backgroundColor: '#ef4444',
              position: 'absolute',
              top: '1px',
              right: '-2px',
              width: '13px',
              height: '13px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 30
            }}
          >
            3
          </span> */}
        </button>

        {/* 설정 아이콘 */}
        <button 
          className="p-2 rounded-lg transition-colors underline-hover cursor-pointer text-white hover:text-gray-300"
          title="설정"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* 사용자 프로필 드롭다운 */}
        <div className="relative">
          <button 
            onClick={toggleProfile}
            className="flex items-center justify-center w-8 h-8 bg-gray-300 rounded-full hover:bg-gray-400 transition-colors cursor-pointer"
            title="사용자 프로필"
          >
            <User className="w-4 h-4 text-gray-600" />
          </button>
          
          {/* 드롭다운 메뉴 */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
              {/* 사용자 정보 */}
              <div className="px-4 py-3 border-b border-gray-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">김삼일</p>
                    <p className="text-xs text-gray-500">313131</p>
                  </div>
                </div>
              </div>
              
              {/* 메뉴 항목들 */}
              <div className="py-1">
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                  내 프로필
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                  계정 설정
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                  도움말
                </button>
                <div className="border-t border-gray-100 my-1"></div>
                <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                  로그아웃
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
} 