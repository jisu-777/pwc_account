"use client";

import FilterTable, { TableColumn } from "@/components/FilterTable";
import H1 from "@/components/layout/h1";
import DownloadButton from "@/components/DownloadButton";
import ApproveButton from "@/components/ApproveButton";
import TemplateButton from "@/components/TemplateButton";

// executives_encols 테이블 타입 정의
interface ExecutivesEncols {
  id: number;
  org_lv1_code: string;
  org_lv1_name: string;
  org_lv2_code: string;
  org_lv2_name: string;
  register_date: string;
  registrant: string;
  direct_org_lv2_code: string;
  direct_org_lv2_name:string;

  search: string;

}

// 테이블 컬럼 정의
const executiveColumns: TableColumn<ExecutivesEncols>[] = [
  {
    key: 'org_lv1_code',
    label: '조직레벨1 코드',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'org_lv1_name',
    label: '조직레벨1 명',
    editable: true,
    type: 'text',
    width: 'w-48'
  },
  {
    key: 'org_lv2_code',
    label: '조직레벨2 코드',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'org_lv2_name',
    label: '조직레벨2 명',
    editable: true,
    type: 'text',
    width: 'w-56'
  },
  {
    key: 'register_date',
    label: '등록일자',
    editable: true,
    type: 'text',
    width: 'w-32'
  },
  {
    key: 'registrant',
    label: '등록자',
    editable: true,
    type: 'text',
    width: 'w-28'
  },
  {
    key: 'direct_org_lv2_code',
    label: '책임자 조직레벨2 코드',
    editable: true,
    type: 'text',
    width: 'w-28'
  },
  {
    key: 'direct_org_lv2_name',
    label: '책임자 조직레벨2 명',
    editable: true,
    type: 'text',
    width: 'w-28'
  }
];

export default function OrganizationPage() {
  return (
    <div className="">
      <div className="mb-4">
        <H1 title="조직 Master" rightContent={
          <div className="flex gap-2">
            
            <TemplateButton />
            <DownloadButton />
          </div>
        } />
      </div>
      
      <FilterTable<ExecutivesEncols>
        tableName="executives_encols"
        columns={executiveColumns}
        searchColumn="search"
        orderBy="id"
        createButtonLabel="추가"
        createDefaultData={{
          org_lv1_code: "새 코드",
          org_lv1_name: "새 조직명",
          org_lv2_code: "새 하위코드",
          org_lv2_name: "새 하위조직명",
          register_date: "새 등록일자",
          registrant: "새 등록자",
          direct_org_lv2_code: "새 책임자 조직레벨2 코드",
          direct_org_lv2_name: "새 책임자 조직레벨2 명"
        }}
        onRowClick={(row) => console.log('임원 클릭:', row)}
      />
    </div>
  );
}
