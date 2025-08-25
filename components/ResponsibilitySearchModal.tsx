"use client";

import { useState } from "react";
import CustomCheckbox from "./CustomCheckbox";

interface ResponsibilityItem {
  id: number;
  code: string;
  description: string;
}

interface ResponsibilitySearchProps {
  onSelect: (selectedItems: ResponsibilityItem[]) => void;
  className?: string;
}

export default function ResponsibilitySearch({
  onSelect,
  className = ""
}: ResponsibilitySearchProps) {
  const [selectedItems, setSelectedItems] = useState<ResponsibilityItem[]>([]);

  // 샘플 데이터 (실제로는 API에서 가져올 데이터)
  const responsibilityData: ResponsibilityItem[] = [
    {
      id: 1,
      code: "AM-경영관리-C11",
      description: "복표 및 성과관리 업무와 관련된 내부통제 체계 구축 및 운영"
    },
    {
      id: 2,
      code: "TA-경영관리-C7",
      description: "복표 및 성과관리 업무와 관련된 내부통제 체계 구축 및 운영"
    },
    {
      id: 3,
      code: "AM-투자운용-C15",
      description: "투자운용 업무와 관련된 리스크 관리 체계 구축 및 운영"
    },
    {
      id: 4,
      code: "TA-투자운용-C12",
      description: "투자운용 업무와 관련된 리스크 관리 체계 구축 및 운영"
    },
    {
      id: 5,
      code: "AM-리스크관리-C8",
      description: "리스크 관리 업무와 관련된 내부통제 체계 구축 및 운영"
    },
    {
      id: 6,
      code: "TA-리스크관리-C5",
      description: "리스크 관리 업무와 관련된 내부통제 체계 구축 및 운영"
    },
    {
      id: 7,
      code: "AM-내부감사-C13",
      description: "내부감사 업무와 관련된 내부통제 체계 구축 및 운영"
    },
    {
      id: 8,
      code: "TA-내부감사-C9",
      description: "내부감사 업무와 관련된 내부통제 체계 구축 및 운영"
    },
    {
      id: 9,
      code: "AM-규정준수-C16",
      description: "규정준수 업무와 관련된 내부통제 체계 구축 및 운영"
    },
    {
      id: 10,
      code: "TA-규정준수-C14",
      description: "규정준수 업무와 관련된 내부통제 체계 구축 및 운영"
    }
  ];

  // 개별 항목 선택/해제
  const handleItemSelect = (item: ResponsibilityItem) => {
    const isSelected = selectedItems.some(selected => selected.id === item.id);
    let newSelectedItems;
    
    if (isSelected) {
      newSelectedItems = selectedItems.filter(selected => selected.id !== item.id);
    } else {
      newSelectedItems = [...selectedItems, item];
    }
    
    setSelectedItems(newSelectedItems);
    onSelect(newSelectedItems);
  };

  return (
    <div className={`${className}`}>
      {/* 책무코드 선택 영역 */}
      <div className="">
        {/* 책무 목록 */}
        <div className="space-y-3 overflow-y-auto">
          {responsibilityData.map((item) => {
            const isSelected = selectedItems.some(selected => selected.id === item.id);
            return (
                             <div key={item.id} className="flex items-start gap-3 py-2 border-b hover:bg-brand-400/10 transition-colors cursor-pointer">
                <CustomCheckbox
                  checked={isSelected}
                  onChange={(checked) => {
                    if (checked) {
                      handleItemSelect(item);
                    } else {
                      handleItemSelect(item);
                    }
                  }}
                  size="sm"
                  borderWidth={3}
                  borderColor="#E5E7EB"
                  checkedColor="#6B7280"
                />
                <div className="flex-1">
                  <div className="text-brand-400 font-semibold text-sm">{item.code}</div>
                  <div className="text-gray-700 text-sm mt-1 text-medium">{item.description}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}