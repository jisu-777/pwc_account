"use client"

import React, { useState, useMemo, useEffect } from "react"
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

export default function ImprovedSidebar() {
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const { isSidebarOpen, toggleSidebar } = useSidebar()
  const pathname = usePathname()

  // 디버깅: 현재 경로와 상태 확인
  console.log('Sidebar - Current pathname:', pathname)
  console.log('Sidebar - Expanded items:', expandedItems)

  // 링크 클릭 핸들러 추가
  const handleLinkClick = (path: string, name: string) => {
    console.log('Sidebar - Link clicked:', path, name)
    // 링크 클릭 시 해당 메뉴 자동 확장
    if (path.includes('/')) {
      const pathParts = path.split('/').filter(Boolean)
      if (pathParts.length > 1) {
        const parentMenu = pathParts[0]
        const parentName = navItems.find(item => item.path.includes(parentMenu))?.name
        if (parentName && !expandedItems.includes(parentName)) {
          setExpandedItems(prev => [...prev, parentName])
        }
      }
    }
  }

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
      path: "/management-action",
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

  // 현재 경로에 따라 자동으로 메뉴 확장
  useEffect(() => {
    if (!pathname) return
    
    const pathParts = pathname.split('/').filter(Boolean)
    if (pathParts.length === 0) return
    
    // 루트 경로인 경우
    if (pathname === '/') return
    
    // 메인 메뉴 찾기
    const mainMenu = navItems.find(item => {
      // 정확한 경로 매칭
      if (item.path === pathname) return true
      // 하위 경로인지 확인
      if (pathname.startsWith(item.path + '/')) return true
      // 루트 경로가 아닌 경우 pathname이 item.path로 시작하는지 확인
      if (item.path !== '/' && pathname.startsWith(item.path)) return true
      return false
    })
    
    if (mainMenu) {
      // 메인 메뉴 자동 확장
      if (!expandedItems.includes(mainMenu.name)) {
        setExpandedItems(prev => [...prev, mainMenu.name])
      }
    }
  }, [pathname])

  const toggleExpanded = (itemName: string) => {
    setExpandedItems(prev =>
      prev.includes(itemName)
        ? prev.filter(item => item !== itemName)
        : [...prev, itemName]
    )
  }

  // 경로가 활성 상태인지 확인하는 함수
  const isPathActive = (path: string) => {
    if (path === '/') return pathname === '/'
    return pathname === path || pathname.startsWith(path + '/')
  }

  // 서브아이템 렌더링 함수
  const renderSubItems = (subItems: NavSubItem[], parentName: string) => {
    return (
      <div className="mt-1 space-y-1 ml-4">
        {subItems.map((subItem) => {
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
    )
  }

  return (
    <div className={cn(
      "bg-[#F6F6F6] sticky top-[-4px] h-[calc(100vh-60px)] flex flex-col transition-all duration-300 ease-in-out flex-shrink-0",
      isSidebarOpen ? 'w-56' : 'w-14'
    )}>
      
      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-4 top-4 w-8 h-8 bg-gray-50 hover:bg-gray-100 rounded-md hover:shadow-lg transition-all duration-200 flex items-center justify-center group"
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
            const isExpanded = expandedItems.includes(item.name)
            const isActive = isPathActive(item.path)

            return (
              <li key={item.name}>
                {hasSubItems ? (
                  <div>
                    {/* Main Menu Item */}
                    <button
                      onClick={() => toggleExpanded(item.name)}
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
                      renderSubItems(item.subItems!, item.name)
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
}