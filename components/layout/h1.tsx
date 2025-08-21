import React from 'react';

interface H1Props {
  children: React.ReactNode;  // 제목
  rightContent?: React.ReactNode;  // 오른쪽 공간에 들어갈 내용
  className?: string;
}

export default function H1({ children, rightContent, className = "" }: H1Props) {
  return (
    <div className={`mb-4 mt-4 ${className} max-w-7xl mx-auto`}>
      {/* 제목과 오른쪽 콘텐츠 */}
      <div className="flex justify-between items-center border-b border-b-brandGrey-200 ">
        <h1 className="text-2xl font-semibold text-gray-800">{children}</h1>
            <div className="flex items-center gap-3">
          {rightContent}
    </div>

      </div>
    </div>
  );
}
