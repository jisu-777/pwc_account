"use client";

import FilterTable, { TableColumn } from "@/components/FilterTable";
import H1 from "@/components/layout/h1";
import DownloadButton from "@/components/DownloadButton";
import ApproveButton from "@/components/ApproveButton";
import TemplateButton from "@/components/TemplateButton";

// responsibility_list_encols 테이블 타입 정의
interface ResponsibilityListEncols {
  id: number;
  name: string | null;
  position: string | null;
  control_action: string | null;
  duty_code: string | null;
  duty_name: string | null;
  sub_duty_code: string | null;
  sub_duty_desc: string | null;
  search: string | null;
  created_at?: string | null;
  updated_at?: string | null;
}

// 테이블 컬럼 정의
const responsibilityColumns: TableColumn<ResponsibilityListEncols>[] = [
  {
    key: 'name',
    label: '이름',
    editable: true,
    type: 'text',
    width: 'w-20'
  },
  {
    key: 'position',
    label: '직책',
    editable: true,
    type: 'text',
    width: 'w-28'
  },
  {
    key: 'control_action',
    label: '통제활동',
    editable: true,
    type: 'text',
    width: 'w-48'
  },
  {
    key: 'duty_code',
    label: '책무코드',
    editable: true,
    type: 'text',
    width: 'w-28'
  },
  {
    key: 'duty_name',
    label: '책무명',
    editable: true,
    type: 'text',
    width: 'w-40'
  },
  {
    key: 'sub_duty_code',
    label: '세부책무코드',
    editable: true,
    type: 'text',
    width: 'w-28'
  },
  {
    key: 'sub_duty_desc',
    label: '세부책무',
    editable: true,
    type: 'text',
    width: 'w-32'
  }
];

export default function ExecutivePage() {
  return (
    <div className="">
      <div className="mb-4">
      <H1 title="임원별 관리조치 Master" rightContent={
        <div className="flex gap-2">
          <ApproveButton />
          <TemplateButton />
          <DownloadButton />
        </div>
      } />
      
      </div>
      
      <FilterTable<ResponsibilityListEncols>
        tableName="responsibility_list_encols"
        columns={responsibilityColumns}
        searchColumn="search"
        orderBy="id"
        createButtonLabel="추가"
        createDefaultData={{
          name: "새 이름",
          position: "새 직책",
          control_action: "새 통제활동",
          duty_code: "새 책무코드",
          duty_name: "새 책무명",
          sub_duty_code: "새 세부책무코드",
          sub_duty_desc: "새 세부책무"
        }}
        onRowClick={(row) => console.log('책임구조 클릭:', row)}
      />
    </div>
  );
}