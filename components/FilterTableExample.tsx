"use client";

import FilterTable, { TableColumn } from "./FilterTable";

// Todo 타입 정의 (예시)
interface Todo {
  id: number;
  title: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  created_at: string;
}

// Todo 테이블 컬럼 정의
const todoColumns: TableColumn<Todo>[] = [
  {
    key: 'title',
    label: '제목',
    editable: true,
    type: 'text'
  },
  {
    key: 'completed',
    label: '완료',
    editable: true,
    type: 'checkbox',
    render: (value: boolean) => (
      <span className={`px-2 py-1 rounded text-xs ${
        value ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
      }`}>
        {value ? '완료' : '미완료'}
      </span>
    )
  },
  {
    key: 'priority',
    label: '우선순위',
    editable: true,
    type: 'select',
    options: [
      { value: 'low', label: '낮음' },
      { value: 'medium', label: '보통' },
      { value: 'high', label: '높음' }
    ],
    render: (value: string) => {
      const colors = {
        low: 'bg-blue-100 text-blue-800',
        medium: 'bg-yellow-100 text-yellow-800',
        high: 'bg-red-100 text-red-800'
      };
      return (
        <span className={`px-2 py-1 rounded text-xs ${colors[value as keyof typeof colors]}`}>
          {value === 'low' ? '낮음' : value === 'medium' ? '보통' : '높음'}
        </span>
      );
    }
  },
  {
    key: 'created_at',
    label: '생성일',
    render: (value: string) => new Date(value).toLocaleDateString('ko-KR')
  }
];

// 부서 타입 정의 (예시)
interface Department {
  id: number;
  name: string;
  description: string;
  manager: string;
  created_at: string;
}

// 부서 테이블 컬럼 정의
const departmentColumns: TableColumn<Department>[] = [
  {
    key: 'name',
    label: '부서명',
    editable: true,
    type: 'text'
  },
  {
    key: 'description',
    label: '설명',
    editable: true,
    type: 'text'
  },
  {
    key: 'manager',
    label: '담당자',
    editable: true,
    type: 'text'
  },
  {
    key: 'created_at',
    label: '생성일',
    render: (value: string) => new Date(value).toLocaleDateString('ko-KR')
  }
];

export default function FilterTableExample() {
  return (
    <div className="space-y-8 p-6">
      <div>
        <h2 className="text-2xl font-bold mb-4">Todo 테이블 예시</h2>
        <FilterTable<Todo>
          tableName="todo"
          columns={todoColumns}
          searchColumn="title"
          createButtonLabel="새 Todo 추가"
          createDefaultData={{
            title: "새로운 할 일",
            completed: false,
            priority: "medium"
          }}
          onRowClick={(row) => console.log('Todo 클릭:', row)}
        />
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">부서 테이블 예시</h2>
        <FilterTable<Department>
          tableName="departments"
          columns={departmentColumns}
          searchColumn="name"
          createButtonLabel="새 부서 추가"
          createDefaultData={{
            name: "새 부서",
            description: "부서 설명",
            manager: "담당자명"
          }}
          onRowClick={(row) => console.log('부서 클릭:', row)}
        />
      </div>
    </div>
  );
}
