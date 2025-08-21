"use client";

import { useState, useEffect } from "react";
import { X, Save } from "lucide-react";
import { TableColumn } from "./FilterTable";

// 모달 Props 타입
interface CreateModalProps<T> {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<T>) => void;
  columns: TableColumn<T>[];
  tableName: string;
  isLoading?: boolean;
}

export default function CreateModal<T extends Record<string, any>>({
  isOpen,
  onClose,
  onSubmit,
  columns,
  tableName,
  isLoading = false
}: CreateModalProps<T>) {
  const [formData, setFormData] = useState<Partial<T>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  // 모달이 열릴 때마다 폼 데이터 초기화
  useEffect(() => {
    if (isOpen) {
      setFormData({});
      setErrors({});
    }
  }, [isOpen]);

  // 입력값 변경 처리
  const handleInputChange = (key: keyof T, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    
    // 에러가 있으면 제거
    if (errors[key as string]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[key as string];
        return newErrors;
      });
    }
  };

  // 폼 제출 처리
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 필수 필드 검증
    const editableColumns = columns.filter(col => col.editable);
    const newErrors: Record<string, string> = {};
    
    editableColumns.forEach(col => {
      const value = formData[col.key];
      if (value === undefined || value === null || value === '') {
        newErrors[col.key as string] = `${col.label}을(를) 입력해주세요.`;
      }
    });
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    // 데이터 제출
    onSubmit(formData);
  };

  // 모달이 닫힐 때 폼 초기화
  const handleClose = () => {
    setFormData({});
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* 헤더 */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            새 {tableName} 추가
          </h2>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 폼 */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {columns
              .filter(col => col.editable)
              .map((column) => (
                <div key={String(column.key)} className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    {column.label}
                    <span className="text-red-500 ml-1">*</span>
                  </label>
                  
                  {column.type === 'select' && column.options ? (
                    <select
                      value={formData[column.key] || ''}
                      onChange={(e) => handleInputChange(column.key, e.target.value)}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent ${
                        errors[column.key as string] ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">선택해주세요</option>
                      {column.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  ) : column.type === 'checkbox' ? (
                    <input
                      type="checkbox"
                      checked={formData[column.key] || false}
                      onChange={(e) => handleInputChange(column.key, e.target.checked)}
                      className="h-4 w-4 text-brand-500 focus:ring-brand-500 border-gray-300 rounded"
                    />
                  ) : (
                    <input
                      type="text"
                      value={formData[column.key] || ''}
                      onChange={(e) => handleInputChange(column.key, e.target.value)}
                      placeholder={`${column.label}을(를) 입력하세요`}
                      className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent ${
                        errors[column.key as string] ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                  )}
                  
                  {errors[column.key as string] && (
                    <p className="text-sm text-red-600">
                      {errors[column.key as string]}
                    </p>
                  )}
                </div>
              ))}
          </div>

          {/* 에러 메시지 */}
          {Object.keys(errors).length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-sm text-red-600">
                모든 필수 필드를 입력해주세요.
              </p>
            </div>
          )}

          {/* 버튼 */}
          <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={handleClose}
              disabled={isLoading}
              className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-brand-500 text-white rounded-md hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 transition-colors"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  추가 중...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  추가
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
