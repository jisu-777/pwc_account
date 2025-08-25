"use client";

import FilterTable, { TableColumn } from "@/components/FilterTable";
import H1 from "@/components/layout/h1";
import DetailButton from "@/components/DetailButton";
import DownloadButton from "@/components/DownloadButton";
import ApproveButton from "@/components/ApproveButton";
import CheckStatistics from "@/components/CheckStatistics";

// management 테이블 타입 정의
interface Management {
  id: number;
  check_date: string;
  department: string;
  owner_name: string;
  control_title: string;
  due_date: string;
  status: string;
  result: string;
  created_at?: string;
  updated_at?: string;
}

// 테이블 컬럼 정의
const managementColumns: TableColumn<Management>[] = [
  {
    key: 'check_date',
    label: '점검날짜',
    editable: true,
    type: 'text',
    width: 'w-28'
  },
  {
    key: 'department',
    label: '부서',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'owner_name',
    label: '소유자명',
    editable: true,
    type: 'text',
    width: 'w-24'
  },
  {
    key: 'control_title',
    label: '통제제목',
    editable: true,
    type: 'text',
    width: 'w-48'
  },
  {
    key: 'due_date',
    label: '마감일',
    editable: true,
    type: 'text',
    width: 'w-28'
  },
  {
    key: 'status',
    label: '상태',
    editable: true,
    type: 'text',
    width: 'w-24'
  },
  {
    key: 'result',
    label: '결과',
    editable: true,
    type: 'text',
    width: 'w-32'
  }
];

export default function ResponsibilityCheckManagementPage() {
  return (
    <div className="">
      <div className="">
        <H1 title="책무 이행점검 관리" rightContent={
          <div className="flex gap-2">
            <DetailButton />
            <ApproveButton />
            <DownloadButton />
          </div>
        } />
      </div>
      
      <CheckStatistics />
      
      <FilterTable<Management>
        tableName="management"
        columns={managementColumns}
        searchColumn="control_title"
        orderBy="id"
        createButtonLabel="추가"
        createDefaultData={{
          check_date: "새 점검날짜",
          department: "새 부서",
          owner_name: "새 소유자명",
          control_title: "새 통제제목",
          due_date: "새 마감일",
          status: "새 상태",
          result: "새 결과"
        }}
        onRowClick={(row) => console.log('점검항목 클릭:', row)}
      />
    </div>
  );
}