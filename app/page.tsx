"use client";

import { useState } from "react";
import StatCard2 from "@/components/StatCard2";
import ResponsibilityCard from "@/components/ResponsibilityCard";
import ManagementStatusTable from "@/components/ManagementStatusTable";
import { Users, Building2, Target, TrendingUp } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("총괄");

  const tabs = [
    { id: "총괄", label: "총괄" },
    { id: "임원별", label: "임원별" },
    { id: "부서별", label: "부서별" }
  ];

  return (
    <div className="min-h-screen">
      {/* 탭 옵션 */}
      <div className="bg-white/10 p-1 mb-8 font-semibold max-w-md">
        <div className="grid grid-cols-3 space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-1  font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-white/50 text-gray-800 "
                  : " text-gray-700 hover:bg-gray-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* 통계 카드 4개 */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <StatCard2
          title="관리조치 이행/전체"
          value="302/475개"
          icon={Users}
        />
        <StatCard2
          title="관리조치 미이행/전체"
          value="173/475명"
          icon={Building2}
        />
        <StatCard2
          title="점검결과 적정"
          value="293/302개"
          icon={Target}
        />
        <StatCard2
          title="점검결과 보완 필요"
          value="9/302개"
          icon={TrendingUp}
        />
      </div>

      {/* 책무구분 카드 4개 */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <ResponsibilityCard
          title="책무구분"
          items={[
            { category: "지점책임", value: 21, status: "건" },
            { category: "금융업무", value: 57, status: "건" },
            { category: "경영관리", value: 43, status: "건" }
          ]}
        />
        <ResponsibilityCard
          title="임원별 책무"
          items={[
            { category: "전원", value: 25, status: "건" },
            { category: "책무 대상", value: 24, status: "건" },
            { category: "책무 미대상", value: 1, status: "건" }
          ]}
        />
        <ResponsibilityCard
          title="임원별 책무이행 현황"
          items={[
            { category: "정상 조치", value: 796, status: "건" },
            { category: "기한 도래", value: 62, status: "건" },
            { category: "기한 경과", value: 5, status: "건" }
          ]}
        />
        <ResponsibilityCard
          title="부서별 책무이행 현황"
          items={[
            { category: "정상 조치", value: 1611, status: "건" },
            { category: "기한 도래", value: 128, status: "건" },
            { category: "기한 경과", value: 53, status: "건" }
          ]}
        />
      </div>

      {/* 관리조치 이행 현황 테이블 */}
      <ManagementStatusTable />
    </div>
  );
}
