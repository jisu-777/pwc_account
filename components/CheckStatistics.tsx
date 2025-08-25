import { Users, CheckCircle, Clock, AlertCircle } from "lucide-react";

export default function CheckStatistics() {
  return (
    <div className="mb-6">
      <div className="flex justify-center gap-32  ">
        {/* 전체 점검대상 */}
        <div className="flex flex-col items-center gap-1 pl-4">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center">
            <Users className="w-10 h-10 text-gray-700" />
          </div>
          <div className=" flex flex-col items-center ">
          <div className="text-md font-medium text-gray-700">전체 점검대상</div>
          <div className="text-lg font-bold text-gray-900">156건</div>
          </div>
        </div>

        {/* 점검완료 */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center">
            <CheckCircle className="w-10 h-10 text-gray-700" />
          </div>
          <div className=" flex flex-col items-center ">
          <div className="text-md font-medium text-gray-700">점검완료</div>
          <div className="text-lg font-bold text-gray-900">128건</div>
          </div>
        </div>

        {/* 점검진행중 */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-12 h-12  rounded-lg flex items-center justify-center">
            <Clock className="w-10 h-10 text-gray-700" />
          </div>
          <div className=" flex flex-col items-center ">
          <div className="text-md font-medium text-gray-700">점검진행중</div>
          <div className="text-lg font-bold text-gray-900">23건</div>
          </div>
        </div>

        {/* 미점검 */}
        <div className="flex flex-col items-center gap-1">
          <div className="w-12 h-12 rounded-lg flex items-center justify-center">
            <AlertCircle className="w-10 h-10 text-gray-700" />
          </div>
          <div className=" flex flex-col items-center ">
          <div className="text-md font-medium text-gray-700">미점검</div>
          <div className="text-lg font-bold text-gray-900">5건</div>
          </div>
        </div>
      </div>
    </div>
  );
}
