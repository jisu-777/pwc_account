interface ResponsibilityCardProps {
  title: string;
  items: Array<{
    category: string;
    value: number;
    status: string;
  }>;
  className?: string;
}

export default function ResponsibilityCard({
  title,
  items,
  className = ""
}: ResponsibilityCardProps) {
  return (
    <div className={`bg-white/50 p-4 shadow-sm ${className}`}>
      {/* 제목 */}
      <div className="text-left text-black font-semibold mb-4 text-lg">
        {title}
      </div>
      
      {/* 책무 항목들 */}
      <div className="space-y-3">
        {items.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            {/* 카테고리명 */}
            <div className="text-gray-700 font-medium text-lg">
              {item.category}
            </div>
            
            {/* 구분선과 수치 */}
            <div className="flex items-center">
              <div className="text-gray-900 font-bold text-lg mr-2">
                {item.value}
              </div>
              <div className="w-px h-4 bg-brand-500/70 mr-2 text-lg"></div>
              <div className="text-brand-500/70 text-base font-semibold">
                {item.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
