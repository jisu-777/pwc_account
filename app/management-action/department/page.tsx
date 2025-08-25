"use client";

import FilterTable, { TableColumn } from "@/components/FilterTable";
import H1 from "@/components/layout/h1";
import DownloadButton from "@/components/DownloadButton";
import ApproveButton from "@/components/ApproveButton";
import TemplateButton from "@/components/TemplateButton";

// task_list 테이블 타입 정의
interface TaskList {
  id: number;
  division: string;
  duty_code: string;
  duty_name: string;
  sub_duty_code: string;
  sub_duty_desc: string;
  search: string;
  created_at?: string;
  updated_at?: string;
}

// 테이블 컬럼 정의
const taskColumns: TableColumn<TaskList>[] = [
  {
    key: 'division',
    label: '부문',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'duty_code',
    label: '책무코드',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'duty_name',
    label: '책무명',
    editable: true,
    type: 'text',
    width: 'w-48'
  },
  {
    key: 'sub_duty_code',
    label: '세부책무코드',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'sub_duty_desc',
    label: '세부책무 설명',
    editable: true,
    type: 'text',
    width: 'w-64'
  }
];

export default function DepartmentPage() {
  return (
    <div className="">
      <div className="mb-4">
        <H1 title="부서별 관리조치 Master" rightContent={
          <div className="flex gap-2">
            <ApproveButton />
            <TemplateButton />
            <DownloadButton />
          </div>
        } />
      </div>
      
      <FilterTable<TaskList>
        tableName="task_list"
        columns={taskColumns}
        searchColumn="search"
        orderBy="id"
        createButtonLabel="추가"
        createDefaultData={{
          division: "새 부문",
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