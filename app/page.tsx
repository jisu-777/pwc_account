import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
  
      {/* 테일윈드 테스트 섹션 */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-8 text-center">
        <h1 className="text-4xl font-bold mb-4">🎉 테일윈드 CSS 정상 작동! 🎉</h1>
        <p className="text-xl opacity-90">모든 테일윈드 클래스가 정상적으로 적용되고 있습니다.</p>
      </div>

      {/* 메인 콘텐츠 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 카드 1 */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-card-foreground">진행중인 프로젝트</h3>
              <div className="w-8 h-8 bg-brand-100 rounded-full flex items-center justify-center">
                <span className="text-brand-600 text-sm font-medium">3</span>
              </div>
            </div>
            <p className="text-muted-foreground mt-2">현재 활성화된 프로젝트 수</p>
          </div>

          {/* 카드 2 */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-card-foreground">완료된 작업</h3>
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-green-600 text-sm font-medium">12</span>
              </div>
            </div>
            <p className="text-muted-foreground mt-2">이번 주 완료된 작업 수</p>
          </div>

          {/* 카드 3 */}
          <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow">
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
            <button className="bg-brand-500 hover:bg-brand-600 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 transform hover:scale-105">
              첫 프로젝트 시작하기
            </button>
          </div>
        </div>

        {/* 추가 테일윈드 테스트 요소들 */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-pink-400 to-red-400 p-6 rounded-xl text-white">
            <h3 className="text-xl font-bold mb-2">그라데이션 테스트</h3>
            <p>이 요소는 테일윈드의 그라데이션 클래스가 제대로 작동하는지 확인합니다.</p>
          </div>
          <div className="bg-gradient-to-br from-green-400 to-blue-400 p-6 rounded-xl text-white">
            <h3 className="text-xl font-bold mb-2">애니메이션 테스트</h3>
            <p className="animate-pulse">이 텍스트는 pulse 애니메이션이 적용되어야 합니다.</p>
          </div>
        </div>

        {/* 브랜드 색상 테스트 */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">브랜드 색상 테스트</h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div className="bg-brand-50 p-4 rounded-lg text-center">
              <div className="w-8 h-8 bg-brand-50 rounded-full mx-auto mb-2 border border-brand-200"></div>
              <p className="text-sm font-medium text-brand-900">Brand 50</p>
            </div>
            <div className="bg-brand-100 p-4 rounded-lg text-center">
              <div className="w-8 h-8 bg-brand-100 rounded-full mx-auto mb-2 border border-brand-300"></div>
              <p className="text-sm font-medium text-brand-900">Brand 100</p>
            </div>
            <div className="bg-brand-200 p-4 rounded-lg text-center">
              <div className="w-8 h-8 bg-brand-200 rounded-full mx-auto mb-2 border border-brand-400"></div>
              <p className="text-sm font-medium text-brand-900">Brand 200</p>
            </div>
            <div className="bg-brand-300 p-4 rounded-lg text-center">
              <div className="w-8 h-8 bg-brand-300 rounded-full mx-auto mb-2 border border-brand-500"></div>
              <p className="text-sm font-medium text-brand-900">Brand 300</p>
            </div>
            <div className="bg-brand-400 p-4 rounded-lg text-center">
              <div className="w-8 h-8 bg-brand-400 rounded-full mx-auto mb-2 border border-brand-600"></div>
              <p className="text-sm font-medium text-white">Brand 400</p>
            </div>
            <div className="bg-brand-500 p-4 rounded-lg text-center">
              <div className="w-8 h-8 bg-brand-500 rounded-full mx-auto mb-2 border border-brand-600"></div>
              <p className="text-sm font-medium text-white">Brand 500</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
