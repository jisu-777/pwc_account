import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: LucideIcon;
  bgColor?: string;
  textColor?: string;
  valueColor?: string;
  className?: string;
}

export default function StatCard({
  title,
  value,
  icon: Icon,
  bgColor = "bg-gray-700",
  textColor = "text-gray-400",
  valueColor = "text-white",
  className = ""
}: StatCardProps) {
  return (
    <div className={`${bgColor} rounded-lg p-4 shadow-sm ${className} relative`}>
      <div className={`text-base font-medium ${textColor}`}>
        {title}
      </div>
      <div className={`text-2xl font-bold mt-1 ${valueColor}`}>
        {value}
      </div>
      
      {/* 오른쪽 아이콘 */}
      {Icon && (
        <div className="absolute top-4 right-4 w-10 h-10 bg-[#e8e9e7] rounded-full flex items-center justify-center">
          <Icon className="w-5 h-5 text-[#6b7280]" />
        </div>
      )}
    </div>
  );
}
