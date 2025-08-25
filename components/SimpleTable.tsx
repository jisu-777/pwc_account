"use client";

import { useQuery } from "@tanstack/react-query";
import { getTableData } from "@/app/actions/table";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// 테이블 컬럼 정의 타입
export interface TableColumn<T> {
  key: keyof T;
  label: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: T) => React.ReactNode;
}

// 테이블 컴포넌트 Props
interface SimpleTableProps<T> {
  tableName: string;
  columns: TableColumn<T>[];
  orderBy?: string;
  orderDirection?: 'asc' | 'desc';
  onRowClick?: (row: T) => void;
  className?: string;
}

// 정렬 클래스 헬퍼 함수
function getAlignmentClass(align?: 'left' | 'center' | 'right') {
  switch (align) {
    case 'center': return 'text-center';
    case 'right': return 'text-right';
    default: return 'text-left';
  }
}

// 셀 클래스 헬퍼 함수
function getCellClass(key: string, align?: 'left' | 'center' | 'right') {
  const baseClass = 'px-2 py-1';
  const alignClass = getAlignmentClass(align);
  return `${baseClass} ${alignClass}`;
}

// 셀 내용 렌더링 함수
function renderCellContent(value: any) {
  if (value === null || value === undefined) return '-';
  if (typeof value === 'boolean') return value ? '예' : '아니오';
  
  // ISO 날짜 형식 확인 및 변환
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) {
    try {
      const date = new Date(value);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('ko-KR');
      }
    } catch {
      // 날짜 변환 실패 시 원본 값 반환
    }
  }
  
  return String(value);
}

export default function SimpleTable<T extends Record<string, any>>({
  tableName,
  columns,
  orderBy = "id",
  orderDirection = "asc",
  onRowClick,
  className = ""
}: SimpleTableProps<T>) {
  // 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // 데이터 조회 쿼리
  const dataQuery = useQuery({
    queryKey: [tableName, orderBy, orderDirection],
    queryFn: () => getTableData(tableName, {
      searchInput: "",
      searchColumn: "",
      orderBy,
      orderDirection
    }),
  });

  if (dataQuery.isLoading) {
    return (
      <div className="flex justify-center items-center h-32">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (dataQuery.isError) {
    return (
      <div className="text-red-500 text-center p-4">
        <div className="mb-2">데이터를 불러오는 중 오류가 발생했습니다.</div>
        <div className="text-sm text-gray-600">
          {dataQuery.error instanceof Error ? dataQuery.error.message : '알 수 없는 오류'}
        </div>
        <button
          onClick={() => dataQuery.refetch()}
          className="mt-2 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          다시 시도
        </button>
      </div>
    );
  }

  const data = dataQuery.data || [];
  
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
    <div className={`space-y-4 ${className}`}>
      {/* 테이블 */}
      <div className="w-full overflow-x-auto border-b border-gray-500">
        <table className="min-w-full">
          <thead className="bg-[#F6F6F5]">
            <tr>
              <th className="px-2 py-1.5 text-slate-800 font-medium text-base border-b border-b-brandGrey-300 border-t-2 border-t-brand-500 text-center w-16">
                No.
              </th>
              {columns.map((c) => (
                <th
                  key={String(c.key)}
                  className={`px-2 py-1.5 text-slate-800 font-medium text-base border-b border-b-brandGrey-300 border-t-2 border-t-brand-500 ${c.width || ""} ${getAlignmentClass(c.align)} whitespace-nowrap`}
                >
                  {c.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 text-sm">
            {currentData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + 1}
                  className="px-2 py-4 text-center text-gray-500"
                >
                  데이터가 없습니다.
                </td>
              </tr>
            ) : (
              (currentData as T[]).map((row: T, i: number) => (
                <tr 
                  key={`row-${startIndex + i}`} 
                  className="hover:bg-brand-400/10 relative group cursor-pointer py-3"
                  onClick={() => onRowClick?.(row)}
                >
                  <td className="px-2 py-2 text-center text-gray-600 font-medium">
                    {startIndex + i + 1}
                  </td>
                  {columns.map((c, cellIndex) => (
                    <td 
                      key={`${startIndex + i}-${String(c.key)}`} 
                      className={`${getCellClass(String(c.key), c.align)} ${
                        cellIndex === 0 ? 'relative' : ''
                      } whitespace-nowrap`}
                    >
                      {c.render ? (
                        c.render(row[c.key], row)
                      ) : (
                        renderCellContent(row[c.key])
                      )}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* 페이지네이션 */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-4">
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
