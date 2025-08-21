import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
  
      {/* 메인 콘텐츠 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 카드 1 */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-card-foreground">진행중인 프로젝트</h3>
              <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center">
                <span className="text-brand-600 text-sm font-medium">3</span>
              </div>
            </div>
            <p className="text-muted-foreground mt-2">현재 활성화된 프로젝트 수</p>
          </div>

          {/* 카드 2 */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-card-foreground">완료된 작업</h3>
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-sm font-medium">12</span>
              </div>
            </div>
            <p className="text-muted-foreground mt-2">이번 주 완료된 작업 수</p>
          </div>

          {/* 카드 3 */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-card-foreground">팀 멤버</h3>
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 text-sm font-medium">8</span>
              </div>
            </div>
            <p className="text-muted-foreground mt-2">활성 팀 멤버 수</p>
          </div>
        </div>

        {/* 환영 메시지 */}
        <div className="mt-12 text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            환영합니다! 🎉
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            책임 관리 시스템에 오신 것을 환영합니다. 프로젝트를 효율적으로 관리하고 
            팀의 생산성을 향상시켜보세요.
          </p>
          <div className="mt-8">
            <button className="bg-brand-500 hover:bg-brand-600 text-white font-medium py-3 px-6 rounded-lg transition-colors">
              첫 프로젝트 시작하기
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
