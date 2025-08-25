"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ManagementStatusItem {
  no: number;
  executive: string;
  responsibility: number;
  managementAction: number;
  completed: number;
  completionRate: string;
  incomplete: number;
  incompleteRate: string;
}

interface ManagementStatusTableProps {
  className?: string;
}

export default function ManagementStatusTable({
  className = ""
}: ManagementStatusTableProps) {
  // 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const data: ManagementStatusItem[] = [
    { no: 1, executive: "전사공통책무", responsibility: 3, managementAction: 34, completed: 7, completionRate: "20.59%", incomplete: 27, incompleteRate: "79.41%" },
    { no: 2, executive: "대표이사", responsibility: 2, managementAction: 26, completed: 19, completionRate: "73.08%", incomplete: 7, incompleteRate: "26.92%" },
    { no: 3, executive: "이사회의장", responsibility: 4, managementAction: 9, completed: 9, completionRate: "100%", incomplete: 0, incompleteRate: "0%" },
    { no: 4, executive: "신탁회계본부장", responsibility: 1, managementAction: 13, completed: 10, completionRate: "76.92%", incomplete: 3, incompleteRate: "23.08%" },
    { no: 5, executive: "주식운용부문장", responsibility: 4, managementAction: 21, completed: 21, completionRate: "100%", incomplete: 0, incompleteRate: "0%" },
    { no: 6, executive: "대체투자부문장", responsibility: 6, managementAction: 33, completed: 15, completionRate: "45.45%", incomplete: 18, incompleteRate: "54.55%" },
    { no: 7, executive: "글로벌투자부문장", responsibility: 5, managementAction: 18, completed: 14, completionRate: "77.78%", incomplete: 4, incompleteRate: "22.22%" },
    { no: 8, executive: "마케팅총괄부서장", responsibility: 7, managementAction: 37, completed: 37, completionRate: "100%", incomplete: 0, incompleteRate: "0%" },
    { no: 9, executive: "경영관리부문장", responsibility: 9, managementAction: 57, completed: 29, completionRate: "50.88%", incomplete: 28, incompleteRate: "49.12%" },
    { no: 10, executive: "ETF투자부문장", responsibility: 6, managementAction: 18, completed: 18, completionRate: "100%", incomplete: 0, incompleteRate: "0%" },
    { no: 11, executive: "채권운용부문장", responsibility: 5, managementAction: 21, completed: 6, completionRate: "28.57%", incomplete: 15, incompleteRate: "71.43%" },
    { no: 12, executive: "감사실장", responsibility: 3, managementAction: 19, completed: 19, completionRate: "100%", incomplete: 0, incompleteRate: "0%" },
    { no: 13, executive: "딜링실장", responsibility: 1, managementAction: 15, completed: 15, completionRate: "100%", incomplete: 0, incompleteRate: "0%" },
    { no: 14, executive: "금융소비자보호시장", responsibility: 2, managementAction: 15, completed: 3, completionRate: "20%", incomplete: 12, incompleteRate: "80%" }
  ];

  // 페이지네이션 계산
  const totalItems = data.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const currentData = data.slice(startIndex, endIndex);

  // 페이지 변경 핸들러
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className={`bg-white p-6 shadow-sm ${className}`}>
      {/* 제목 */}
      <div className="text-xl font-bold text-gray-800 mb-6 text-left">
        관리조치 이행 현황
      </div>
      
      {/* 테이블 */}
      <div className="overflow-x-auto">
        <table className="w-full text-base">
          <thead>
            <tr className="border-b-2 border-gray-200">
              <th className="text-left py-2 px-2 font-semibold text-gray-700">No.</th>
              <th className="text-left py-2 px-2 font-semibold text-gray-700">임원</th>
              <th className="text-center py-2 px-2 font-semibold text-gray-700">책무(수)</th>
              <th className="text-center py-2 px-2 font-semibold text-gray-700">관리조치(수)</th>
              <th className="text-center py-2 px-2 font-semibold text-gray-700">관리조치 이행</th>
              <th className="text-center py-2 px-2 font-semibold text-gray-700">이행률</th>
              <th className="text-center py-2 px-2 font-semibold text-gray-700">관리조치 미이행</th>
              <th className="text-center py-2 px-2 font-semibold text-gray-700">미이행률</th>
            </tr>
          </thead>
          <tbody>
            {currentData.map((item, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="py-  2 px-2 text-gray-600 font-medium">{startIndex + index + 1}</td>
                <td className="py-2 px-2 text-gray-800 font-medium">{item.executive}</td>
                <td className="py-2 px-2 text-center text-gray-600">{item.responsibility}</td>
                <td className="py-2 px-2 text-center text-gray-600">{item.managementAction}</td>
                <td className="py-2 px-2 text-center text-gray-600">{item.completed}</td>
                <td className="py-2 px-2 text-center font-medium text-brand-500">{item.completionRate}</td>
                <td className="py-2 px-2 text-center text-gray-600">{item.incomplete}</td>
                <td className="py-2 px-2 text-center font-medium text-red-600">{item.incompleteRate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 페이지네이션 */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          {/* 이전 버튼 */}
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* 페이지 번호들 */}
          <div className="flex gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }

              return (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`px-3 py-2 text-sm font-medium transition-colors ${
                    currentPage === pageNum
                      ? 'text-brand-500 border-b-2 border-brand-500'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          {/* 다음 버튼 */}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
