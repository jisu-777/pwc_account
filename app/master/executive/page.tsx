"use client";

import FilterTable, { TableColumn } from "@/components/FilterTable";
import H1 from "@/components/layout/h1";
import DownloadButton from "@/components/DownloadButton";
import ApproveButton from "@/components/ApproveButton";
import TemplateButton from "@/components/TemplateButton";

// executive_real 테이블 타입 정의
interface ExecutiveReal {
  id: number;
  title: string;
  position: string;
  emp_no: string;
  name: string;
  contact: string;
  email: string;
  division: string;
  duties: string;
  created_at?: string;
  updated_at?: string;
}

// 테이블 컬럼 정의
const executiveRealColumns: TableColumn<ExecutiveReal>[] = [
  {
    key: 'title',
    label: '직책',
    editable: true,
    type: 'text',
    width: 'w-40'
  },
  {
    key: 'position',
    label: '직급',
    editable: true,
    type: 'text',
    width: 'w-24'
  },
  {
    key: 'emp_no',
    label: '사원번호',
    editable: true,
    type: 'text',
    width: 'w-28'
  },
  {
    key: 'name',
    label: '이름',
    editable: true,
    type: 'text',
    width: 'w-24'
  },
  {
    key: 'contact',
    label: '연락처',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'email',
    label: '이메일',
    editable: true,
    type: 'text',
    width: 'w-48'
  },
  {
    key: 'division',
    label: '부문',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'duties',
    label: '책무',
    editable: true,
    type: 'text',
    width: 'w-56'
  }
];

export default function ExecutivePage() {
  return (
    <div className="">
      <div className="mb-4">
        <H1 title="임원 Master" rightContent={
          <div className="flex gap-2">
           
            <TemplateButton />
            <DownloadButton />
          </div>
        } />
      </div>
      
      <FilterTable<ExecutiveReal>
        tableName="executive_real"
        columns={executiveRealColumns}
        searchColumn="name"
        orderBy="id"
        createButtonLabel="추가"
        createDefaultData={{
          title: "새 직책",
          position: "새 직급",
          emp_no: "새 사원번호",
          name: "새 이름",
          contact: "새 연락처",
          email: "새 이메일",
          division: "새 부문",
          duties: "새 책무"
        }}
        onRowClick={(row) => console.log('임원 클릭:', row)}
      />
    </div>
  );
}
