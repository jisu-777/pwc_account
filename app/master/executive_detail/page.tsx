"use client";

import { useQuery } from "@tanstack/react-query";
import { getTableData } from "@/app/actions/table";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ExecutiveCard, { Executive, ExecutiveCardGrid } from "@/components/ExecutiveCard";
import H1 from "@/components/layout/h1";
import DownloadButton from "@/components/DownloadButton";

export default function ExecutiveDetailPage() {
  // 페이지네이션 상태
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // 카드 형태이므로 한 페이지에 8개 항목 표시



  // 테이블 이름 (임원 정보 테이블)
  const tableName = "executives";

  // 사용자 정의 컬럼명 설정 - 이 객체만 수정하면 UI에 표시되는 컬럼명을 쉽게 변경할 수 있습니다
  const columnLabels = {
    id: "번호",
    name: "성명", 
    position: "직위",
    department: "소속부서",
    email: "이메일주소",
    phone: "연락처",
    hire_date: "입사일자",
    status: "재직상태",
    // 추가 정보 필드들의 라벨도 여기에 추가할 수 있습니다
    emp_no: "사원번호",
    title: "직책명",
    eligibility: "자격여부"
  };

  // 데이터 조회 쿼리
  const dataQuery = useQuery({
    queryKey: [tableName],
    queryFn: () => getTableData(tableName, {
      searchInput: "",
      searchColumn: "",
      orderBy: "id",
      orderDirection: "asc"
    }),
  });

  // 카드 클릭 핸들러
  const handleCardClick = (executive: Executive) => {
    console.log('선택된 임원:', executive);
    // 여기에 상세 페이지로 이동하거나 모달을 열는 로직 추가 가능
  };

  // 페이지 변경 핸들러
  const handlePageChange = (page: number) => {
    const totalPages = Math.ceil((dataQuery.data?.length || 0) / itemsPerPage);
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };



  if (dataQuery.isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (dataQuery.isError) {
    return (
      <div className="text-red-500 text-center p-8">
        <div className="mb-4 text-lg">데이터를 불러오는 중 오류가 발생했습니다.</div>
        <div className="text-sm text-gray-600 mb-4">
          {dataQuery.error instanceof Error ? dataQuery.error.message : '알 수 없는 오류'}
        </div>
        <button
          onClick={() => dataQuery.refetch()}
          className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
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
  const currentData = data.slice(startIndex, endIndex) as Executive[];

  return (
    <div className="space-y-6 ">
      <H1 title="임원 상세 정보" rightContent={<div>
   <DownloadButton  ></DownloadButton>        
      </div>} />
      {/* 페이지 헤더 */}
      



      {/* 임원 카드 그리드 */}
      <div className="min-h-96">
        {currentData.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-500 text-lg mb-2">표시할 임원 정보가 없습니다.</div>
            <div className="text-sm text-gray-400">
              데이터가 비어있습니다.
            </div>
          </div>
        ) : (
          <ExecutiveCardGrid
            executives={currentData}
            columnLabels={columnLabels}
            onCardClick={handleCardClick}
          />
        )}
      </div>

      {/* 페이지네이션 */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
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
