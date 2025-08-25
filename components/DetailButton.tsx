interface DetailButtonProps {
  onClick?: () => void
}

export default function DetailButton({ onClick }: DetailButtonProps) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center gap-1 p-2 rounded-lg transition-colors group hover:bg-gray-50"
    >
      <div className="w-10 h-10 bg-[#f5f6f4] rounded-xl flex items-center justify-center group-hover:bg-[#e8e9e7] transition-colors">
        <img 
          src="/images/magnifier.png" 
          alt="상세보기" 
          className="w-5 h-5 object-contain"
        />
      </div>
      <span className="text-xs font-medium text-gray-700">상세보기</span>
    </button>
  );
}
