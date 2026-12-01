import type { RootState } from '@/store';

export const selectAsyncTodos = (state: RootState) => state.asyncTodos.list;
export const selectAsyncTodoStatus = (state: RootState) =>
	state.asyncTodos.status;
