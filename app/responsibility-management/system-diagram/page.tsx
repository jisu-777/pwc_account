'use client'
import React, { useState } from 'react'
import { executiveList } from '@/lib/executivedata'
import H1 from '@/components/layout/h1'
import DetailViewButton from '@/components/DetailButton'
import DownloadButton from '@/components/DownloadButton'
import TemplateButton from '@/components/TemplateButton'

export default function ResponsibilitySystemDiagramPage() {
  const [selectedExecutive, setSelectedExecutive] = useState<number>(0)

  // 임원 옵션 생성
  const executiveOptions = executiveList.map((executive, index) => ({
    id: index.toString(),
    name: executive.officer.name,
    position: executive.officer.position
  }))

  // 임원 선택 변경 핸들러
  const handleExecutiveChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedExecutive(Number(event.target.value))
  }

  return (
    <div>
      <H1 title="책무체계도 작성" rightContent={
        <div className="flex items-center gap-4">
          {/* 임원 선택 드롭다운 */}
          <label htmlFor="executive" className="text-semibold text-base font-medium">
            임원 선택
          </label>
          <div className="w-64 pr-4 mr-4">
            <select
              id="executive"
              value={selectedExecutive.toString()}
              onChange={handleExecutiveChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
            >
              {executiveOptions.map((executive) => (
                <option key={executive.id} value={executive.id}>
                  {executive.name} {executive.position ? `(${executive.position})` : ''}
                </option>
              ))}
            </select>
          </div>
                     <DetailViewButton />
           <TemplateButton />
           <DownloadButton/>
        </div>
      } />
    
              {/* 선택된 임원 정보 표시 영역 */}
        <div className="max-w-7xl mx-auto pb-20">
          <div className="">
            <div className="flex flex-col py-4">
                             <h3 className="text-xl font-semibold text-gray-800 mb-4">Preview</h3>
                                            <div className="overflow-y-auto h-[550px] border-t-2 border-b border-b-gray-600 border-t-brand-500">
                 {/* 책무체계도 이미지 */}
                 <div className="p-4">
                   <img 
                     src="/images/구조도.jpg" 
                     alt="책무체계도" 
                     className="w-full h-auto object-contain"
                   />
                 </div>
               </div>
            </div>
          </div>
        </div>
    </div>
  )
}