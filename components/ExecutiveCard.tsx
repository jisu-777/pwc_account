"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, User, Building, Calendar, Mail, Phone } from "lucide-react";

// 임원 정보 타입 정의
export interface Executive {
  id: number;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  hire_date: string;
  status: string;
  [key: string]: any;
}

// 컬럼 라벨 타입 정의
export interface ColumnLabels {
  id: string;
  name: string;
  position: string;
  department: string;
  email: string;
  phone: string;
  hire_date: string;
  status: string;
  [key: string]: string;
}

// 임원 카드 컴포넌트 Props
interface ExecutiveCardProps {
  executive: Executive;
  columnLabels?: ColumnLabels;
  onClick?: (executive: Executive) => void;
}

// 임원 카드 컴포넌트
function ExecutiveCard({ executive, columnLabels, onClick }: ExecutiveCardProps) {
  const router = useRouter();
  
  const handleClick = () => {
    if (onClick) {
      onClick(executive);
    }
  };
  
  const handleDetailClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // 카드 클릭 이벤트와 분리
    // emp_no를 사용하여 상세보기 페이지로 이동
    const detailId = executive.emp_no || executive.id;
    router.push(`/master/executive_detail/${detailId}`);
  };

  // 기본 컬럼 라벨 (columnLabels가 제공되지 않은 경우)
  const defaultLabels: ColumnLabels = {
    id: "ID",
    name: "이름",
    position: "직책",
    department: "부서",
    email: "이메일",
    phone: "전화번호",
    hire_date: "입사일",
    status: "상태"
  };

  const labels = columnLabels || defaultLabels;

  // 추가 정보 필드들을 제외한 기본 필드들
  const basicFields = ['id', 'name', 'position', 'department', 'email', 'phone', 'hire_date', 'status'];

  return (
         <div 
      className="bg-white shadow-sm border-b border-gray-200 p-4 hover:bg-gray-50 transition-colors cursor-pointer relative group"
      onClick={handleClick}
    >
      {/* 플렉스 1: 사진과 플렉스 2: 그 외 나머지 */}
      <div className="flex items-start space-x-4">
                 {/* 플렉스 1: 사진 */}
         <div className="w-20 h-20 bg-gray-300 flex items-center justify-center flex-shrink-0">
           <User className="w-10 h-10 text-gray-600" />
         </div>
        
        {/* 플렉스 2: 그 외 나머지 정보 */}
        <div className="flex-1 min-w-0">
                     {/* 이름과 직책 */}
           <div className="flex items-center justify-between mb-3">
             <div>
               <h3 className="text-xl font-semibold text-gray-900">{executive.name}</h3>
               <p className="text-base text-gray-600">{executive.position}</p>
             </div>
        
           </div>
          
          {/* 추가 정보가 있는 경우 */}
          {Object.keys(executive).some(key => 
            !basicFields.includes(key) &&
            executive[key] !== null && 
            executive[key] !== undefined
          ) && (
                         <div className="pt-3 border-t border-gray-200">
               <div className="grid grid-cols-1 gap-2 text-base">
                {Object.entries(executive).map(([key, value]) => {
                  if (basicFields.includes(key) ||
                      value === null || value === undefined) {
                    return null;
                  }
                  
                  // search, eligibility 필드이거나 search: 텍스트가 포함된 값은 표시하지 않음
                  if (key === 'search' || key === 'eligibility' || (typeof value === 'string' && value.includes('search:'))) {
                    return null;
                  }
                  
                  return (
                    <div key={key} className="flex justify-between">
                      <span className="text-gray-600">{labels[key] || key}:</span>
                      <span className="text-gray-900 font-medium">{String(value)}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
                 </div>
       </div>
       
               {/* 호버 시 나타나는 오버레이와 버튼 */}
        <div className="absolute inset-0 bg-white bg-opacity-60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
          <button 
            className="px-4 py-2 text-black rounded-lg transition-colors font-medium"
            onClick={handleDetailClick}
          >
            <span className="relative">
              상세보기
              <style jsx>{`
                span {
                  position: relative;
                  background-color: rgb(156 163 175 / 0.1);
                  padding: 4px 8px;
                  border-radius: 4px;
                }
                
                span::before, span::after {
                  content: '';
                  position: absolute;
                  left: 50%;
                  width: 120%;
                  height: 3px;
                  background-color: #FD5108;
                  transform-origin: center;
                  transform: translateX(-50%) scaleX(0);
                  transition: transform 0.4s ease;
                }
                
                span::before {
                  top: -8px;
                }
                
                span::after {
                  bottom: -8px;
                }
                
                span:hover::before, span:hover::after {
                  transform: translateX(-50%) scaleX(1);
                }
              `}</style>
            </span>
          </button>
        </div>
     </div>
   );
}

// 임원 카드 그리드 컴포넌트 Props
interface ExecutiveCardGridProps {
  executives: Executive[];
  columnLabels?: ColumnLabels;
  onCardClick?: (executive: Executive) => void;
  className?: string;
}

// 임원 카드 그리드 컴포넌트
function ExecutiveCardGrid({ executives, columnLabels, onCardClick, className = "" }: ExecutiveCardGridProps) {
  if (executives.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg">표시할 임원 정보가 없습니다.</div>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${className}`}>
      {executives.map((executive) => (
        <ExecutiveCard
          key={executive.id}
          executive={executive}
          columnLabels={columnLabels}
          onClick={onCardClick}
        />
      ))}
    </div>
  );
}

export { ExecutiveCardGrid };
export default ExecutiveCard;
