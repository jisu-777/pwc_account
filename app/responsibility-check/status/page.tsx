"use client";

import FilterTable, { TableColumn } from "@/components/FilterTable";
import H1 from "@/components/layout/h1";
import DownloadButton from "@/components/DownloadButton";
import DetailButton from "@/components/DetailButton";

// status 테이블 타입 정의
interface Status {
  id: number;
  department: string;
  control_title: string;
  owner_name: string;
  start_date: string;
  due_date: string;
  completed_at: string;
  progress_percent: string;
  status: string;
  evidence_url: string;
  note: string;
  created_at?: string;
  updated_at?: string;
}

// 테이블 컬럼 정의
const statusColumns: TableColumn<Status>[] = [
  {
    key: 'department',
    label: '부서',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'control_title',
    label: '통제제목',
    editable: true,
    type: 'text',
    width: 'w-40'
  },
  {
    key: 'owner_name',
    label: '소유자 설명',
    editable: true,
    type: 'text',
    width: 'w-48'
  },
  {
    key: 'start_date',
    label: '시작일',
    editable: true,
    type: 'text',
    width: 'w-28'
  },
  {
    key: 'due_date',
    label: '완료예정일',
    editable: true,
    type: 'text',
    width: 'w-28'
  },
  {
    key: 'completed_at',
    label: '완료자',
    editable: true,
    type: 'text',
    width: 'w-24'
  },
  {
    key: 'progress_percent',
    label: '진행보고',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'status',
    label: '상태',
    editable: true,
    type: 'text',
    width: 'w-24'
  },
  {
    key: 'evidence_url',
    label: '증빙URL',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'note',
    label: '비고',
    editable: true,
    type: 'text',
    width: 'w-40'
  }
];

export default function StatusPage() {
  return (
    <div className="">
      <div className="mb-4">
        <H1 title="책임점검 상태" rightContent={
          <div className="flex gap-2">
            <DetailButton />
            <DownloadButton />
          </div>
        } />
      </div>
      
      <FilterTable<Status>
        tableName="status"
        columns={statusColumns}
        searchColumn="control_title"
        orderBy="id"
        createButtonLabel="추가"
        createDefaultData={{
          department: "새 부서",
          control_title: "새 통제제목",
          owner_name: "새 소유자 설명",
          start_date: "새 시작일",
          due_date: "새 완료예정일",
          completed_at: "새 완료자",
          progress_percent: "새 진행보고",
          status: "새 상태",
          evidence_url: "새 증거",
          note: "새 비고"
        }}
        onRowClick={(row) => console.log('통제항목 클릭:', row)}
      />
    </div>
  );
}