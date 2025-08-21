"use client"

import { Bell, User, LogIn } from "lucide-react"
import Link from "next/link"
import Image from 'next/image'
import "@/app/globals.css";

export default function MainHeader() {
  return (
    <header className="border-b-2 border-brand-400 backdrop-blur-sm px-7 flex items-center justify-between z-20 h-[60px]">
     
     <Link href="/" className="hover:opacity-80 transition-opacity">
      {/* 왼쪽 영역 */}
      <div className="flex items-center gap-3">
        
          <Image
            src="/images/logo_orange.png"
            alt="Logo"
            width={65}
            height={55}
          />
       
       
        <h1 className="text-xl  font-bold pt-1">책무관리시스템</h1>
         
      </div>
</Link>
      {/* 오른쪽 영역 - 아이콘들 */}
      <div className="flex items-center gap-4 text-base font-semibold pt-1 text-gray-700">
        {/* 로그인 아이콘 */}
        <button className="p-2 rounded-lg transition-colors underline-hover cursor-pointer">
          로그아웃
        </button>

        {/* 알림 아이콘 */}
        <button className="p-2 rounded-lg  transition-colors relative underline-hover cursor-pointer">
          알림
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

        {/* 사용자 아이콘 */}
        <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors underline-hover">
          김삼일(313131)
        </button>
      </div>
    </header>
  )
} 