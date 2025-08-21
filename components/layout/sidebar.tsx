"use client"

import React, { useState, useMemo, useEffect, useCallback, memo } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, ChevronRight, ChevronLeft, LayoutDashboard, Users, FileText, Settings, ClipboardList } from 'lucide-react'
import { cn } from "../../lib/utils"
import { useSidebar } from "../../frontend/config/sidebar-context"

// 계층적 네비게이션 아이템 인터페이스 정의
interface NavSubItem {
  name: string
  path: string
  icon?: any
}

interface NavItem {
  name: string
  path: string
  icon: any
  subItems?: NavSubItem[]
}

// 사이드바 컴포넌트를 React.memo로 메모이제이션
const ImprovedSidebar = memo(function ImprovedSidebar() {
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const { isSidebarOpen, toggleSidebar } = useSidebar()
  
  // 디버깅: 현재 상태 확인
  console.log('Sidebar - Expanded items:', expandedItems)

  // 링크 클릭 핸들러를 useCallback으로 최적화
  const handleLinkClick = useCallback((path: string, name: string) => {
    console.log('Sidebar - Link clicked:', path, name)
    // 링크 클릭 시 사이드바 상태는 변경하지 않음
    // 사이드바는 toggleSidebar 버튼으로만 제어
  }, [])

  // navItems를 useMemo로 최적화하여 무한루프 방지
  const navItems = useMemo((): NavItem[] => [
    {
      name: "대시보드",
      path: "/dashboard",
      icon: LayoutDashboard,
      subItems: [
        { name: "책무Master조회", path: "/responsibility-structure/master/master_search" },]
    },
    {
      name: "책무구조 Master",
      path: "/responsibility-structure",
      icon: Users,
      subItems: [
        { name: "책무Master조회", path: "/responsibility-structure/master/master_search" },
        { name: "책무Master관리", path: "/responsibility-structure/master/master_management" },
        { name: "임원관리|Master", path: "/responsibility-structure/executive-master" },
        { name: "조직관리|Master", path: "/responsibility-structure/organization-master" },
      ]
    },
    {
      name: "관리조치Master",
      path: "/management-action/executive",
      icon: ClipboardList,
      subItems: [
        { 
          name: "임원별 관리조치 Master", 
          path: "/management-action/executive",
          icon: Users
        },
        { 
          name: "부서별 관리조치 Master", 
          path: "/management-action/department",
          icon: Users
        },
      ],
    },
    {
      name: "책무 관리",
      path: "/responsibility-management",
      icon: FileText,
      subItems: [
        { name: "책무 배분", path: "/responsibility-management/allocation" },
        { name: "책무체계도 작성", path: "/responsibility-management/system-diagram" },
        { name: "책무기술서 작성", path: "/responsibility-management/description" },
      ]
    },
    {
      name: "책무 이행 점검",
      path: "/responsibility-check",
      icon: FileText,
      subItems: [
        { name: "책무 이행점검 Dashboard", path: "/responsibility-check/dashboard" },
        { name: "이행점검 현황 조회", path: "/responsibility-check/status" },
        { name: "책무 이행점검 관리", path: "/responsibility-check/management" },
      ]
    },
    {
      name: "AI 실효성 점검",
      path: "/ai-effectiveness",
      icon: Settings,
      subItems: [
        { name: "책무 이행점검 Dashboard", path: "/responsibility-check/dashboard" },
       
      ]
    },
  ], [])

  // 각 메뉴의 확장 상태를 useMemo로 관리
  const expandedStates = useMemo(() => {
    const states: Record<string, boolean> = {}
    navItems.forEach(item => {
      if (item.subItems && item.subItems.length > 0) {
        states[item.name] = expandedItems.includes(item.name)
      }
    })
    return states
  }, [expandedItems, navItems])

  // 메뉴 확장/축소 토글 함수를 useCallback으로 최적화
  const toggleMenu = useCallback((itemName: string) => {
    setExpandedItems(prev => {
      const isCurrentlyExpanded = prev.includes(itemName)
      if (isCurrentlyExpanded) {
        return prev.filter(item => item !== itemName)
      } else {
        return [...prev, itemName]
      }
    })
  }, [])

  // 경로가 활성 상태인지 확인하는 함수를 useCallback으로 최적화 - pathname 의존성 제거
  const isPathActive = useCallback((path: string) => {
    // pathname을 직접 참조하지 않고 window.location.pathname 사용
    const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/'
    if (path === '/') return currentPath === '/'
    return currentPath === path || currentPath.startsWith(path + '/')
  }, [])

  return (
    <div className={cn(
      "bg-[#F6F6F6] sticky top-[-4px] h-[calc(100vh-60px)] flex flex-col transition-all duration-300 ease-in-out flex-shrink-0",
      isSidebarOpen ? 'w-56' : 'w-14'
    )}>
      
      {/* Toggle Button */}
      <button
        onClick={() => {
          console.log('Toggle button clicked! Current state:', isSidebarOpen)
          toggleSidebar()
        }}
        className="absolute -right-4 top-4 w-8 h-8 bg-white hover:bg-gray-100 rounded-md hover:shadow-lg transition-all duration-200 flex items-center justify-center group border border-gray-200 z-10"
        type="button"
      >
        {isSidebarOpen ? (
          <ChevronLeft className="w-4 h-4 text-slate-700 group-hover:text-brand-500 transition-all duration-200" />
        ) : (
          <ChevronRight className="w-4 h-4 text-slate-700 group-hover:text-brand-500 transition-all duration-200" />
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 p-3 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const hasSubItems = item.subItems && item.subItems.length > 0
            const isExpanded = expandedStates[item.name]
            const isActive = isPathActive(item.path)

            return (
              <li key={item.name}>
                {hasSubItems ? (
                  <div>
                    {/* Main Menu Item */}
                    <button
                      onClick={() => toggleMenu(item.name)}
                      className={cn(
                        "w-full flex items-center justify-between p-2 rounded-xl text-left transition-all duration-200 group",
                        'text-slate-700 hover:text-brand-500 hover:bg-gray-100',
                        isActive && 'bg-brand-500/10 text-brand-500 font-semibold'
                      )}
                      title={!isSidebarOpen ? item.name : undefined}
                    >
                      <div className={cn(
                        "flex items-center transition-all duration-200",
                        !isSidebarOpen ? 'justify-center' : 'gap-2'
                      )}>
                        <div className={cn(
                          "flex items-center justify-center rounded-lg transition-all duration-200",
                          !isSidebarOpen ? "w-8 h-8" : "w-6 h-6",
                          "text-slate-600 group-hover:text-brand-500",
                          isActive && "bg-brand-500/20"
                        )}>
                          {React.createElement(item.icon, { 
                            className: !isSidebarOpen ? "w-5 h-5" : "w-3.5 h-3.5" 
                          })}
                        </div>
                        {isSidebarOpen && (
                          <span className="text-base font-semibold whitespace-nowrap">
                            {item.name}
                          </span>
                        )}
                      </div>
                      {isSidebarOpen && (
                        <div className={cn(
                          "transition-transform duration-200",
                          isExpanded && "rotate-180"
                        )}>
                          <ChevronDown className="w-4 h-4" />
                        </div>
                      )}
                    </button>

                    {/* Sub Menu Items */}
                    {isExpanded && isSidebarOpen && (
                      <div className="mt-1 space-y-1 ml-4">
                        {item.subItems!.map((subItem) => {
                          const isActive = isPathActive(subItem.path)
                          return (
                            <div key={subItem.name}>
                              <Link
                                href={subItem.path}
                                onClick={() => handleLinkClick(subItem.path, subItem.name)}
                                className={cn(
                                  "block w-full text-left p-1.5 rounded-lg text-sm transition-all duration-200 relative",
                                  'text-slate-600 hover:text-brand-500 hover:bg-gray-100 pl-4',
                                  isActive && 'bg-brand-500/10 text-brand-500 font-semibold'
                                )}
                              >
                                <div className="whitespace-nowrap">{subItem.name}</div>
                              </Link>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Single Menu Item */
                  <Link
                    href={item.path}
                    onClick={() => handleLinkClick(item.path, item.name)}
                    className={cn(
                      "block w-full text-left p-2 rounded-xl transition-all duration-200 group",
                      'text-slate-700 hover:text-brand-500 hover:bg-gray-100',
                      isActive && 'bg-brand-500/10 text-brand-500 font-semibold'
                    )}
                    title={!isSidebarOpen ? item.name : undefined}
                  >
                    <div className={cn(
                      "flex items-center transition-all duration-200",
                      !isSidebarOpen ? 'justify-center' : 'gap-2'
                    )}>
                      <div className={cn(
                        "flex items-center justify-center rounded-lg transition-all duration-200",
                        !isSidebarOpen ? "w-8 h-8" : "w-6 h-6",
                        "text-slate-600 group-hover:text-brand-500",
                        isActive && "bg-brand-500/20"
                      )}>
                        {React.createElement(item.icon, { 
                          className: !isSidebarOpen ? "w-5 h-5" : "w-3.5 h-3.5" 
                        })}
                      </div>
                      {isSidebarOpen && (
                        <span className="text-base font-semibold whitespace-nowrap">
                          {item.name}
                        </span>
                      )}
                    </div>
                  </Link>
                )}
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
})

export default ImprovedSidebar