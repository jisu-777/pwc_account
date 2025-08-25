import { LucideIcon } from "lucide-react";

interface StatCard2Props {
  title: string;
  value: string | number;
  icon?: LucideIcon;
  className?: string;
}

export default function StatCard2({
  title,
  value,
  icon: Icon,
  className = ""
}: StatCard2Props) {
  return (
    <div className={`bg-slate-800/20 p-4 shadow-sm ${className} relative`}>
<div className="flex items-center justify-end">
      {/* 상단 아이콘 */}
      {Icon && (

        <div className="w-16 h-16 bg-slate-700/20 rounded-full flex items-center justify-center mb-1">
          <Icon className="w-8 h-8 text-slate-300" />
        </div>
      )}
      </div>
      
      <div className="text-lg font-semibold ">
        {title}
      </div>
      <div className="text-2xl font-bold mt-1 text-white">
        {value}
      </div>
    </div>
  );
}
