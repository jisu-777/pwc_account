"use client";

import { useState } from "react";
import ResponsibilitySearch from "@/components/ResponsibilitySearchModal";
import SimpleTable, { TableColumn } from "@/components/SimpleTable";
import H1 from "@/components/layout/h1";
import ConfirmButton from "@/components/ConfirmButton";

// executive_real 테이블 타입 정의 (master/executive 페이지와 동일)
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

// 테이블 컬럼 정의 (master/executive 페이지와 동일)
const executiveRealColumns: TableColumn<ExecutiveReal>[] = [
  {
    key: 'title',
    label: '직책',
    width: 'w-40',
    align: 'left'
  },
  {
    key: 'position',
    label: '직급',
    width: 'w-24',
    align: 'left'
  },
  {
    key: 'emp_no',
    label: '사원번호',
    width: 'w-28',
    align: 'left'
  },
  {
    key: 'name',
    label: '이름',
    width: 'w-24',
    align: 'left'
  },
  {
    key: 'contact',
    label: '연락처',
    width: 'w-32',
    align: 'left'
  },
  {
    key: 'email',
    label: '이메일',
    width: 'w-48',
    align: 'left'
  },
  {
    key: 'division',
    label: '부문',
    width: 'w-32',
    align: 'left'
  },
 
];

export default function ResponsibilityAllocationPage() {
  const [selectedResponsibilities, setSelectedResponsibilities] = useState<any[]>([]);

  const handleSelectResponsibilities = (items: any[]) => {
    setSelectedResponsibilities(items);
    console.log('선택된 책무:', items);
  };

  return (
    <div className="">
      <div className="mb-4">
        <H1 title="책무 배분 관리" rightContent={
          <div className="flex gap-2">
            <ConfirmButton />
          </div>
        } />
      </div>
      
      <div className="grid grid-cols-2 gap-12 h-[500px] ">
        {/* 왼쪽: 책무 검색 컴포넌트 */}
        <div className="flex flex-col py-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">책무 목록</h3>
          <div className="overflow-y-auto h-[420px] border-t-2 border-b border-b-gray-600 border-t-brand-500">
            <ResponsibilitySearch
              onSelect={handleSelectResponsibilities}
              className="mb-6 flex-1"
            />
          </div>
        </div>

        {/* 오른쪽: 임원 정보 테이블 */}
        <div className="flex flex-col">
          <div className=" flex-1 py-4 ">
            <h3 className="text-xl  font-semibold text-gray-800 mb-4">임원 정보</h3>
            <SimpleTable<ExecutiveReal>
              tableName="executive_real"
              columns={executiveRealColumns}
              orderBy="id"
              onRowClick={(row) => console.log('임원 클릭:', row)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
