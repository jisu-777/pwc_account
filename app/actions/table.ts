"use server";

import { createServerSupabaseClient } from "@/utils/supabase/client";

// 제네릭을 사용해서 테이블 타입을 props로 받아오기
export type TableRow<T> = T extends { Row: infer R } ? R : any;
export type TableRowInsert<T> = T extends { Insert: infer I } ? I : any;
export type TableRowUpdate<T> = T extends { Update: infer U } ? U : any;

// 기존 Todo 타입들도 유지 (하위 호환성)
export type TodoRow = any; // Database["public"]["Tables"]["todo"]["Row"];
export type TodoRowInsert = any; // Database["public"]["Tables"]["todo"]["Insert"];
export type TodoRowUpdate = any; // Database["public"]["Tables"]["todo"]["Update"];

function handleError(error: any) {
  console.error('Supabase 에러:', error);
  if (error?.message) {
    throw new Error(error.message);
  }
  throw new Error('데이터베이스 작업 중 오류가 발생했습니다.');
}

// 제네릭 함수로 테이블 데이터 조회
export async function getTableData<T>(
  tableName: string,
  options: {
    searchInput?: string;
    searchColumn?: string;
    orderBy?: string;
    orderDirection?: 'asc' | 'desc';
  } = {}
): Promise<T[]> {
  try {
    const { searchInput = "", searchColumn = "title", orderBy = "created_at", orderDirection = "asc" } = options;
    
    const supabase = await createServerSupabaseClient();
    
    // any 타입으로 타입 에러 해결
    let query: any = supabase.from(tableName as any).select("*");
    
    if (searchInput && searchInput.trim() !== "") {
      query = query.like(searchColumn, `%${searchInput.trim()}%`);
    }
    
    if (orderBy) {
      query = query.order(orderBy, { ascending: orderDirection === "asc" });
    }
    
    const { data, error } = await query;

    if (error) {
      console.error(`테이블 ${tableName} 조회 에러:`, error);
      handleError(error);
    }

    // 타입 단언으로 반환 타입 맞춤
    return (data as T[]) || [];
  } catch (error) {
    console.error(`getTableData 에러 (${tableName}):`, error);
    throw error;
  }
}

// 제네릭 함수로 테이블 데이터 생성
export async function createTableData<T extends Record<string, any>>(
  tableName: string,
  data: Partial<T>,
  timestampColumns: { created_at?: boolean; updated_at?: boolean } = { created_at: false, updated_at: false }
) {
  try {
    const supabase = await createServerSupabaseClient();
    
    const insertData: any = { ...data };
    
    // search 컬럼 자동 생성 - 다른 컬럼들의 값을 연결
    if (!insertData.search) {
      const searchableFields = Object.keys(insertData).filter(key => 
        key !== 'id' && 
        key !== 'search' && 
        key !== 'created_at' && 
        key !== 'updated_at' &&
        insertData[key] !== null && 
        insertData[key] !== undefined
      );
      
      const searchValue = searchableFields
        .map(field => String(insertData[field]))
        .filter(value => value.trim() !== '')
        .join('');
      
      if (searchValue) {
        insertData.search = searchValue;
      }
    }
    
    if (timestampColumns.created_at) {
      insertData.created_at = new Date().toISOString();
    }
    if (timestampColumns.updated_at) {
      insertData.updated_at = new Date().toISOString();
    }

    const { data: result, error } = await supabase.from(tableName as any).insert(insertData);

    if (error) {
      console.error(`테이블 ${tableName} 생성 에러:`, error);
      handleError(error);
    }

    return result;
  } catch (error) {
    console.error(`createTableData 에러 (${tableName}):`, error);
    throw error;
  }
}

// 제네릭 함수로 테이블 데이터 수정
export async function updateTableData<T extends Record<string, any>>(
  tableName: string,
  data: Partial<T> & { id: number },
  timestampColumns: { updated_at?: boolean } = { updated_at: false } // 기본값을 false로 변경
) {
  try {
    console.log(`updateTableData 시작: ${tableName}`, { data, timestampColumns });
    
    const supabase = await createServerSupabaseClient();
    
    const updateData: any = { ...data };
    
    // search 컬럼 자동 업데이트 - 다른 컬럼들의 값을 연결
    if (!updateData.search) {
      const searchableFields = Object.keys(updateData).filter(key => 
        key !== 'id' && 
        key !== 'search' && 
        key !== 'created_at' && 
        key !== 'updated_at' &&
        updateData[key] !== null && 
        updateData[key] !== undefined
      );
      
      const searchValue = searchableFields
        .map(field => String(updateData[field]))
        .filter(value => value.trim() !== '')
        .join('');
      
      if (searchValue) {
        updateData.search = searchValue;
      }
    }
    
    if (timestampColumns.updated_at) {
      updateData.updated_at = new Date().toISOString();
    }

    console.log(`업데이트할 데이터:`, updateData);
    console.log(`테이블: ${tableName}, ID: ${data.id}`);

    const { data: result, error } = await supabase
      .from(tableName as any)
      .update(updateData)
      .eq("id", data.id);

    if (error) {
      console.error(`테이블 ${tableName} 수정 에러:`, error);
      console.error(`에러 상세:`, {
        code: error.code,
        message: error.message,
        details: error.details,
        hint: error.hint
      });
      handleError(error);
    }

    console.log(`업데이트 성공:`, result);
    return result;
  } catch (error) {
    console.error(`updateTableData 에러 (${tableName}):`, error);
    throw error;
  }
}

// 제네릭 함수로 테이블 데이터 삭제
export async function deleteTableData(tableName: string, id: number) {
  try {
    const supabase = await createServerSupabaseClient();

    const { data, error } = await supabase.from(tableName as any).delete().eq("id", id);

    if (error) {
      console.error(`테이블 ${tableName} 삭제 에러:`, error);
      handleError(error);
    }

    return data;
  } catch (error) {
    console.error(`deleteTableData 에러 (${tableName}):`, error);
    throw error;
  }
}

// 기존 Todo 함수들 (하위 호환성 유지)
export async function getTodos({ searchInput = "" }): Promise<TodoRow[]> {
  return getTableData("todo", { searchInput, searchColumn: "title" });
}

export async function createTodo(todo: TodoRowInsert) {
  return createTableData("todo", todo);
}

export async function updateTodo(todo: TodoRowUpdate) {
  return updateTableData("todo", todo);
}

export async function deleteTodo(id: number) {
  return deleteTableData("todo", id);
}