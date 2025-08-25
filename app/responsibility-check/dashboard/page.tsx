"use client";

import SimpleTable, { TableColumn } from "@/components/SimpleTable";
import StatCard from "@/components/StatCard";
import H1 from "@/components/layout/h1";
import DownloadButton from "@/components/DownloadButton";
import { ClipboardList, CheckCircle, Clock, AlertCircle } from "lucide-react";

// executives_status 테이블의 컬럼 정의
const executivesStatusColumns: TableColumn<any>[] = [
  { key: 'title', label: '제목', width: 'w-32' },
  { key: 'name', label: '이름', width: 'w-24' },
  { key: 'positon', label: '직책', width: 'w-24' },
  { key: 'responsibility_count', label: '책임 수', width: 'w-20', align: 'center' },
  { key: 'controls_total', label: '통제 총계', width: 'w-20', align: 'center' },
  { key: 'controls_completed', label: '완료된 통제', width: 'w-24', align: 'center' },
  { key: 'controls_pending', label: '대기 중인 통제', width: 'w-24', align: 'center' },
  { key: 'created_at', label: '생성일', width: 'w-24', align: 'center' },
  { key: 'updated_at', label: '수정일', width: 'w-24', align: 'center' }
];

// task_group 테이블의 컬럼 정의
const taskGroupColumns: TableColumn<any>[] = [
  { key: 'task_group', label: '작업 그룹', width: 'w-32' },
  { key: 'group_name', label: '그룹명', width: 'w-32' },
  { key: 'department', label: '부서', width: 'w-24' },
  { key: 'responsibility_count', label: '책임 수', width: 'w-20', align: 'center' },
  { key: 'controls_total', label: '통제 총계', width: 'w-20', align: 'center' },
  { key: 'controls_completed', label: '완료된 통제', width: 'w-24', align: 'center' },
  { key: 'controls_pending', label: '대기 중인 통제', width: 'w-24', align: 'center' },
  { key: 'created_at', label: '생성일', width: 'w-24', align: 'center' },
  { key: 'updated_at', label: '수정일', width: 'w-24', align: 'center' }
];

export default function ResponsibilityCheckDashboardPage() {
  // 행 클릭 핸들러
  const handleRowClick = (row: any) => {
    console.log('선택된 행:', row);
    // 여기에 행 클릭 시 필요한 로직 추가
  };

  return (
    <div className=" space-y-6">
      <H1 title="책무 이행점검 Dashboard" rightContent={<DownloadButton />} />
      
      {/* 통계 카드 4개 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="전체 관리조치 건수"
          value="731"
          icon={ClipboardList}
          bgColor="bg-[#f5f6f4]"
          textColor="text-gray-600"
          valueColor="text-gray-900"
        />
        <StatCard
          title="완료된 관리조치"
          value="589"
          icon={CheckCircle}
          bgColor="bg-[#f5f6f4]"
          textColor="text-gray-600"
          valueColor="text-gray-900"
        />
        <StatCard
          title="진행 중인 관리조치"
          value="142"
          icon={Clock}
          bgColor="bg-[#f5f6f4]"
          textColor="text-gray-600"
          valueColor="text-gray-900"
        />
        <StatCard
          title="전체 미이행 건수"
          value="23"
          icon={AlertCircle}
          bgColor="bg-[#f5f6f4]"
          textColor="text-gray-600"
          valueColor="text-gray-900"
        />
      </div>
      
      {/* 두 테이블을 나란히 배치 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* executives_status 테이블 */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className=" pb-2 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">임원 현황</h2>
            
          </div>
          
          <div className= "">
            <SimpleTable
              tableName="executives_status"
              columns={executivesStatusColumns}
              orderBy="created_at"
              orderDirection="desc"
              onRowClick={handleRowClick}
              className="w-full"
            />
          </div>
        </div>

        {/* task_group 테이블 */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className=" pb-2 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">작업 그룹 현황</h2>
            
          </div>
          
          <div className="">
            <SimpleTable
              tableName="group_status"
              columns={taskGroupColumns}
              orderBy="created_at"
              orderDirection="desc"
              onRowClick={handleRowClick}
              className="w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}