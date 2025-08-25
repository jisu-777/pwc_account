"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getTableData } from "@/app/actions/table";
import { Executive } from "@/components/ExecutiveCard";
import { ArrowLeft, User, Building, Calendar, Mail, Phone, MapPin } from "lucide-react";
import { useRouter } from "next/navigation";
import H1 from "@/components/layout/h1";
import CareerHistoryTable from "@/components/CareerHistoryTable";
import CertificationsTable from "@/components/CertificationsTable";
import ExecutiveResponsibilitiesTable from "@/components/ExecutiveResponsibilitiesTable";
import BackButton from "@/components/BackButton";
import DownloadButton from "@/components/DownloadButton";

// 상세 정보 페이지 컴포넌트
export default function ExecutiveDetailPage() {
  const params = useParams();
  const router = useRouter();
  const executiveId = params.id as string;

  // 직원 상세 정보 조회
  const { data: executives, isLoading, error } = useQuery({
    queryKey: ["executive_detail", executiveId],
    queryFn: async () => {
      console.log("데이터 조회 시작:", executiveId);
      const result = await getTableData<Executive>("executives", {
        orderBy: "id",
        orderDirection: "asc"
      });
      console.log("조회된 데이터:", result);
      return result;
    },
  });

  // 현재 직원 정보 찾기 (emp_no 또는 id로 찾기)
  const currentExecutive = executives?.find(
    (exec: Executive) => 
      exec.emp_no === executiveId || 
      exec.id.toString() === executiveId
  );

  // 뒤로가기 처리
  const handleBack = () => {
    router.push("/master/executive_detail");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">로딩 중...</p>
        </div>
      </div>
    );
  }

  if (error) {
    console.error("데이터 조회 에러:", error);
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">데이터 조회 중 오류가 발생했습니다</h1>
          <p className="text-gray-600 mb-6">에러: {error.message || String(error)}</p>
          <button
            onClick={handleBack}
            className="px-6 py-3 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
          >
            목록으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  if (!currentExecutive) {
    console.log("현재 직원 정보:", currentExecutive);
    console.log("전체 데이터:", executives);
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">⚠️</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">직원 정보를 찾을 수 없습니다</h1>
          <p className="text-gray-600 mb-6">
            요청하신 직원 ID: {executiveId}<br/>
            조회된 데이터 수: {executives?.length || 0}
          </p>
          <button
            onClick={handleBack}
            className="px-6 py-3 bg-brand-500 text-white rounded-lg hover:bg-brand-600 transition-colors"
          >
            목록으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* 헤더 */}
      <H1 
        title="직원 상세 정보" 
        rightContent={
          <div className="flex items-center gap-2">
            <BackButton />
            <DownloadButton />
          </div>
        } 
      />
     
      {/* 메인 콘텐츠 */}
      <div className="mx-auto py-4 px-4">
        <div className="flex justify-between">
          {/* 왼쪽: 프로필 및 기본 정보 */}
          <div className="flex-1 max-w-md">
            {/* 프로필 카드 */}
            <div className="">
              <div className="flex flex-col items-center space-y-4">
                <div className="text-left w-full mb-8">
                  <h2 className="text-2xl font-bold mb-2">{currentExecutive.name}</h2>
                  <p className="text-xl font-bold text-brand-500 mb-1">{currentExecutive.position}</p>
                  <p className="text-base text-gray-600">{currentExecutive.department}</p>
                </div>
                <div className="w-40 h-40 bg-gray-200 flex items-center justify-center mb-4">
                  <User className="w-20 h-20 text-gray-600" />
                </div>
              </div>

              {/* 기본 정보 */}
              <div className="mt-12 flex flex-col space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg text-gray-600 w-24">사원번호:</span>
                  <span className="text-lg font-medium text-gray-900 text-right">{currentExecutive.emp_no || "N/A"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg text-gray-600 w-24">직책명:</span>
                  <span className="text-lg font-medium text-gray-900 text-right">{currentExecutive.title || "N/A"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg text-gray-600 w-20">이메일:</span>
                  <span className="text-lg font-medium text-gray-900 text-right">123@pwc.com</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg text-gray-600 w-20">연락처:</span>
                  <span className="text-lg font-medium text-gray-900 text-right">010-1234-5678</span>
                </div>
              </div>
            </div>
          </div>  

          {/* 오른쪽: 경력 이력 및 자격증 테이블 */}
          <div className="flex-1 ml-8">
            {/* 경력 이력 테이블 */}
            <CareerHistoryTable empNo={currentExecutive.emp_no || ""} />
            
            {/* 자격증 테이블 - 경력 이력 아래에 배치 */}
            <div className="mt-8">
              <CertificationsTable empNo={currentExecutive.emp_no || ""} />
            </div>
          </div>
        </div>

        {/* 책임 정보 테이블 - 기존 요소들 아래에 새로운 div로 배치 */}
        <div className="mt-8">
          <ExecutiveResponsibilitiesTable empNo={currentExecutive.emp_no || ""} />
        </div>
      </div>
    </div>
  );
}
