export default function ResponsibilityStructurePage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-foreground mb-6">책무구조 Master</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow">
          <h3 className="text-lg font-semibold text-card-foreground mb-2">책무Master조회</h3>
          <p className="text-muted-foreground mb-4">책무 구조의 마스터 정보를 조회합니다.</p>
          <a href="/responsibility-structure/master/master_search" className="text-brand-500 hover:text-brand-600 font-medium">
            바로가기 →
          </a>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow">
          <h3 className="text-lg font-semibold text-card-foreground mb-2">책무Master관리</h3>
          <p className="text-muted-foreground mb-4">책무 구조의 마스터 정보를 관리합니다.</p>
          <a href="/responsibility-structure/master/master_management" className="text-brand-500 hover:text-brand-600 font-medium">
            바로가기 →
          </a>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow">
          <h3 className="text-lg font-semibold text-card-foreground mb-2">임원관리|Master</h3>
          <p className="text-muted-foreground mb-4">임원 정보를 관리합니다.</p>
          <a href="/responsibility-structure/executive-master" className="text-brand-500 hover:text-brand-600 font-medium">
            바로가기 →
          </a>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-lg transition-shadow">
          <h3 className="text-lg font-semibold text-card-foreground mb-2">조직관리|Master</h3>
          <p className="text-muted-foreground mb-4">조직 정보를 관리합니다.</p>
          <a href="/responsibility-structure/organization-master" className="text-brand-500 hover:text-brand-600 font-medium">
            바로가기 →
          </a>
        </div>
      </div>
    </div>
  );
}
