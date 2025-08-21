"use client";

import FilterTable, { TableColumn } from "@/components/FilterTable";

// responsibility_list_encols 테이블 타입 정의
interface ResponsibilityListEncols {
  id: number;
  name: string;
  position: string;
  control_action: string;
  duty_code: string;
  duty_name: string;
  sub_duty_code: string;
  sub_duty_desc: string; // sub_c에서 sub_duty_desc로 수정
  search: string; // 검색용 컬럼 추가
  created_at?: string;
  updated_at?: string;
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

export default function DepartmentPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">책임구조 관리</h1>
        <p className="text-gray-600 mt-2">
          책임구조 및 통제활동을 관리하는 페이지입니다.
        </p>
      </div>
      
      <FilterTable<ResponsibilityListEncols>
        tableName="responsibility_list_encols"
        columns={responsibilityColumns}
        searchColumn="search" // search 컬럼으로 검색
        orderBy="id"
        createButtonLabel="새 책임구조 추가"
        createDefaultData={{
          name: "새 이름",
          position: "새 직책",
          control_action: "새 통제활동",
          duty_code: "새 책무코드",
          duty_name: "새 책무명",
          sub_duty_code: "새 세부책무코드",
          sub_duty_desc: "새 세부책무" // sub_c에서 sub_duty_desc로 수정
        }}
        onRowClick={(row) => console.log('책임구조 클릭:', row)}
      />
    </div>
  );
}