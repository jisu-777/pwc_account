"use client";

import FilterTable, { TableColumn } from "@/components/FilterTable";
import H1 from "@/components/layout/h1";
import DownloadButton from "@/components/DownloadButton";
import ApproveButton from "@/components/ApproveButton";
import TemplateButton from "@/components/TemplateButton";

// real_excutive 테이블 타입 정의
interface RealExecutive {
  id: number;
  duty: string;
  duty_code: string;
  duty_name: string;
  sub_duty_code: string;
  sub_duty_desc: string;
  search: string;
  created_at?: string;
  updated_at?: string;
}

// 테이블 컬럼 정의
const realExecutiveColumns: TableColumn<RealExecutive>[] = [
  {
    key: 'duty',
    label: '책무',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'duty_code',
    label: '책무코드',
    editable: true,
    type: 'text',
    width: 'w-40'
  },
  {
    key: 'duty_name',
    label: '책무명',
    editable: true,
    type: 'text',
    width: 'w-56'
  },
  {
    key: 'sub_duty_code',
    label: '세부책무코드',
    editable: true,
    type: 'text',
    width: 'w-40'
  },
  {
    key: 'sub_duty_desc',
    label: '세부책무 설명',
    editable: true,
    type: 'text',
    width: 'w-64'
  }
];

export default function ExecutivePage() {
  return (
    <div className="">
      <div className="mb-4">
        <H1 title="책무 Master" rightContent={
          <div className="flex gap-2">
            
            <TemplateButton />
            <DownloadButton />
          </div>
        } />
      </div>
      
      <FilterTable<RealExecutive>
        tableName="real_excutive"
        columns={realExecutiveColumns}
        searchColumn="search"
        orderBy="id"
        createButtonLabel="추가"
        createDefaultData={{
          duty: "새 책무",
          duty_code: "새 책무코드",
          duty_name: "새 책무명",
          sub_duty_code: "새 세부책무코드",
          sub_duty_desc: "새 세부책무 설명"
        }}
        onRowClick={(row) => console.log('책무 클릭:', row)}
      />
    </div>
  );
}
