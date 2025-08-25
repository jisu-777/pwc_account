"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { 
  getTableData, 
  createTableData, 
  updateTableData, 
  deleteTableData 
} from "@/app/actions/table";
import { Settings, Edit, Trash2, Save, X, Plus, RotateCcw, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import CreateModal from "./CreateModal";

// 테이블 컬럼 정의 타입
export interface TableColumn<T> {
  key: keyof T;
  label: string;
  width?: string;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: T) => React.ReactNode;
  editable?: boolean;
  type?: 'text' | 'checkbox' | 'select';
  options?: { value: string; label: string }[];
}

// 테이블 컴포넌트 Props
interface FilterTableProps<T> {
  tableName: string;
  columns: TableColumn<T>[];
  searchColumn?: string;
  orderBy?: string;
  orderDirection?: 'asc' | 'desc';
  createButtonLabel?: string;
  createDefaultData?: Partial<T>;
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
  const baseClass = 'px-2 py-1'; // 패딩을 줄임
  const alignClass = getAlignmentClass(align);
  return `${baseClass} ${alignClass}`;
}

// 셀 내용 렌더링 함수
function renderCellContent(value: any) {
  if (value === null || value === undefined) return '-';
  if (typeof value === 'boolean') {
    return (
      <input
        type="checkbox"
        checked={value}
        readOnly
        className="h-3 w-3 text-[#374151] font-bold cursor-default"
      />
    );
  }
  
  // 실제 ISO 날짜 형식인지 더 정확하게 확인
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/.test(value)) {
    try {
      const date = new Date(value);
      // 유효한 날짜인지 확인
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('ko-KR');
      }
    } catch {
      // 날짜 변환 실패 시 원본 값 반환
    }
  }
  
  return String(value);
}

export default function FilterTable<T extends Record<string, any>>({
  tableName,
  columns,
  searchColumn = "title",
  orderBy = "id",
  orderDirection = "asc",
  createButtonLabel = "새로 만들기",
  createDefaultData = {},
  onRowClick,
  className = ""
}: FilterTableProps<T>) {
  const [searchInput, setSearchInput] = useState("");
  const [searchTerm, setSearchTerm] = useState(""); // 실제 검색에 사용되는 값
  const [editingRow, setEditingRow] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<T>>({});
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false); // 모달 상태 추가
  const [currentPage, setCurrentPage] = useState(1); // 현재 페이지
  const queryClient = useQueryClient();

  // 데이터 조회 쿼리 - searchTerm 사용
  const dataQuery = useQuery({
    queryKey: [tableName, searchTerm, orderBy, orderDirection],
    queryFn: () => getTableData(tableName, {
      searchInput: searchTerm,
      searchColumn,
      orderBy,
      orderDirection
    }),
  });

  // 데이터 생성 뮤테이션
  const createMutation = useMutation({
    mutationFn: (data: Partial<T>) => createTableData(tableName, data, { created_at: false, updated_at: false }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [tableName] });
      // 성공 메시지 표시
      alert('데이터가 성공적으로 추가되었습니다.');
    },
    onError: (error) => {
      console.error('생성 실패:', error);
      // 더 자세한 에러 메시지
      const errorMessage = error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.';
      alert(`데이터 추가에 실패했습니다.\n\n오류 내용: ${errorMessage}\n\n다시 시도해주세요.`);
    },
  });

  // 데이터 수정 뮤테이션
  const updateMutation = useMutation({
    mutationFn: (data: Partial<T> & { id: number }) => {
      console.log('뮤테이션 실행:', data);
      return updateTableData(tableName, data);
    },
    onSuccess: (result) => {
      console.log('수정 성공:', result);
      queryClient.invalidateQueries({ queryKey: [tableName] });
      setEditingRow(null);
      setEditData({});
      // 성공 메시지 표시
      alert('데이터가 성공적으로 저장되었습니다.');
    },
    onError: (error) => {
      console.error('수정 실패:', error);
      // 더 자세한 에러 메시지
      const errorMessage = error instanceof Error ? error.message : '알 수 없는 오류가 발생했습니다.';
      alert(`데이터 수정에 실패했습니다.\n\n오류 내용: ${errorMessage}\n\n다시 시도해주세요.`);
    },
  });

  // 데이터 삭제 뮤테이션
  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteTableData(tableName, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [tableName] });
    },
  });

  // 새 데이터 생성
  const handleCreate = () => {
    setIsCreateModalOpen(true); // 모달 열기
  };

  // 모달에서 데이터 제출 처리
  const handleCreateSubmit = (data: Partial<T>) => {
    createMutation.mutate(data);
    setIsCreateModalOpen(false); // 모달 닫기
  };

  // 편집 모드 시작
  const handleEdit = (row: T) => {
    console.log('편집 모드 시작:', row);
    console.log('row.id 타입과 값:', typeof row.id, row.id);
    
    if (typeof row.id !== 'number') {
      console.error('row.id가 숫자가 아닙니다:', row.id);
      alert('행 ID가 유효하지 않습니다.');
      return;
    }
    
    setEditingRow(row.id);
    setEditData({ ...row });
  };

  // 편집 저장
  const handleSave = () => {
    if (editingRow && editData) {
      console.log('저장 시도:', { editingRow, editData });
      
      // 필수 필드 검증 - 빈 문자열도 허용 (사용자가 의도적으로 비워둘 수 있음)
      const requiredFields = columns.filter(col => col.editable).map(col => col.key);
      const missingFields = requiredFields.filter(field => editData[field] === undefined || editData[field] === null);
      
      if (missingFields.length > 0) {
        console.warn('누락된 필드:', missingFields);
        alert(`다음 필드를 입력해주세요: ${missingFields.join(', ')}`);
        return;
      }

      // 저장 중 로딩 상태 표시
      if (updateMutation.isPending) {
        console.log('이미 저장 중입니다.');
        return;
      }

      updateMutation.mutate({ ...editData, id: editingRow });
    } else {
      console.error('저장 실패: editingRow 또는 editData가 없음', { editingRow, editData });
    }
  };

  // 편집 취소
  const handleCancel = () => {
    setEditingRow(null);
    setEditData({});
  };

  // 행 삭제
  const handleDelete = (id: number) => {
    if (confirm("정말 삭제하시겠습니까?")) {
      deleteMutation.mutate(id);
    }
  };

  // 편집 중인 데이터 변경
  const handleEditChange = (key: keyof T, value: any) => {
    console.log('편집 데이터 변경:', { key, value, before: editData[key] });
    setEditData(prev => ({ ...prev, [key]: value }));
  };

  // 검색 실행 함수
  const handleSearch = () => {
    setSearchTerm(searchInput);
  };

  // Enter 키로 검색 실행
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // 검색 초기화 함수
  const handleReset = () => {
    setSearchInput(""); // 검색 입력창 초기화
    setSearchTerm(""); // 실제 검색어 초기화
    setCurrentPage(1); // 페이지를 1로 초기화
  };

  // 페이지 변경 함수
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // 페이지네이션 계산
  const totalPages = Math.ceil((dataQuery.data?.length || 0) / 10);
  const startIndex = (currentPage - 1) * 10;
  const endIndex = startIndex + 10;
  const currentData = (dataQuery.data || []).slice(startIndex, endIndex);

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

  // 디버깅: 데이터 구조 확인
  console.log(`테이블 ${tableName} 데이터:`, data);
  if (data.length > 0) {
    const firstRow = data[0] as Record<string, any>;
    console.log('첫 번째 행 데이터:', firstRow);
    console.log('첫 번째 행의 모든 키:', Object.keys(firstRow));
    console.log('첫 번째 행의 id 값과 타입:', firstRow.id, typeof firstRow.id);
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* 검색 및 생성 버튼 */}
      <div className="flex justify-between items-center px-4 py-4 bg-[#f5f6f4]  ">
        <div className="flex items-center gap-2 border-r-2 border-gray-300 pr-4">
        <div className="flex-1 ">
          <input
            type="text"
            placeholder="검색..."
            value={searchInput}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchInput(e.target.value)}
            onKeyPress={handleKeyPress}
            className="w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent "
          />
        </div>
        <button
          onClick={handleSearch}
          className="px-4 py-1 bg-[#e8e9e7] text-[#374151] rounded-md hover:bg-[#d1d3d0] disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          검색
        </button>
        <button
          onClick={handleReset}
          className="px-4 py-1 bg-[#e8e9e7] text-[#374151] rounded-md hover:bg-[#d1d3d0] flex items-center gap-2 font-medium"
          title="초기화"
        >
          
          초기화
        </button>
        </div>
        <button
          onClick={handleCreate}
          disabled={createMutation.isPending}
          className="px-4 py-1 bg-white text-[#374151] border-2 border-[#e3e4e4] rounded-md hover:bg-[#d1d3d0] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          {createButtonLabel}
        </button>
      </div>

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
              <th className="px-2 py-1.5 text-slate-800 font-medium text-base border-b border-b-brandGrey-300 border-t-2 border-t-brand-500 text-center whitespace-nowrap">
                <Settings className="w-4 h-4 mx-auto" />
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 text-sm">
            {currentData.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length + 2}
                  className="px-2 py-4 text-center text-gray-500"
                >
                  데이터가 없습니다.
                </td>
              </tr>
            ) : (
              (currentData as T[]).map((row: T, i: number) => (
                <tr 
                  key={`row-${i}`} 
                  className="hover:bg-brand-400/10 relative group"
                  onClick={() => onRowClick?.(row)}
                >
                  <td className="px-2 py-1 text-center text-gray-600 font-medium">
                    {startIndex + i + 1}
                  </td>
                  {columns.map((c, cellIndex) => (
                    <td 
                      key={`${i}-${String(c.key)}`} 
                      className={`${getCellClass(String(c.key), c.align)} ${
                        cellIndex === 0 ? 'relative' : ''
                      } whitespace-nowrap`}
                    >
                      {editingRow === (row.id as number) && c.editable ? (
                        // 편집 모드
                        <div className="flex items-center gap-2">
                          {c.type === 'checkbox' ? (
                            <input
                              type="checkbox"
                              checked={editData[c.key] || false}
                              onChange={(e) => handleEditChange(c.key, e.target.checked)}
                              className="h-3 w-3 text-[#374151] font-bold"
                            />
                          ) : c.type === 'select' && c.options ? (
                            <select
                              value={editData[c.key] || ''}
                              onChange={(e) => handleEditChange(c.key, e.target.value)}
                              className="border border-gray-300 rounded px-2 py-1 text-sm"
                            >
                              {c.options.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type="text"
                              value={editData[c.key] || ''}
                              onChange={(e) => handleEditChange(c.key, e.target.value)}
                              className="border border-gray-300 rounded px-2 py-1 text-sm w-full"
                            />
                          )}
                        </div>
                      ) : (
                        // 일반 모드
                        c.render ? (
                          c.render(row[c.key], row)
                        ) : (
                          renderCellContent(row[c.key])
                        )
                      )}
                    </td>
                  ))}
                  <td className="px-3 py-1.5 text-center">
                    {editingRow === (row.id as number) ? (
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={handleSave}
                          disabled={updateMutation.isPending}
                          className="p-1 text-green-600 hover:text-green-700 disabled:opacity-50 transition-colors"
                          title={updateMutation.isPending ? "저장 중..." : "저장"}
                        >
                          {updateMutation.isPending ? (
                            <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mx-auto"></div>
                          ) : (
                            <Save className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          onClick={handleCancel}
                          className="p-1 text-gray-600 hover:text-gray-700"
                          title="취소"
                        >
                                                     <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => handleEdit(row)}
                          className="p-1 text-blue-600 hover:text-blue-700"
                          title="편집"
                        >
                                                     <Edit className="w-4 h-4" />
                        </button>
                                                 <button
                           onClick={() => handleDelete(row.id)}
                           disabled={deleteMutation.isPending}
                           className="p-1 text-red-600 hover:text-red-700 disabled:opacity-50"
                           title="삭제"
                         >
                           {deleteMutation.isPending ? (
                             <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mx-auto"></div>
                           ) : (
                             <Trash2 className="w-4 h-4" />
                           )}
                         </button>
                      </div>
                    )}
                  </td>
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

      {/* CreateModal 추가 */}
      <CreateModal<T>
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateSubmit}
        columns={columns}
        tableName={tableName}
        isLoading={createMutation.isPending}
      />
    </div>
  );
}
