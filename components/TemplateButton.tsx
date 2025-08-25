export default function TemplateButton() {
  return (
    <button className="flex flex-col items-center gap-1 p-2 rounded-lg transition-colors group">
      <div className="w-10 h-10 bg-[#f5f6f4] rounded-xl flex items-center justify-center group-hover:bg-[#e8e9e7] transition-colors">
        <img 
          src="/images/web-layout.png" 
          alt="템플릿" 
          className="w-5 h-5 object-contain"
        />
      </div>
      <span className="text-xs font-medium text-gray-700">템플릿</span>
    </button>
  );
}
