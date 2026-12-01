import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Todo } from '@/types/Todo';
import { createTodo, fetchTodos } from './todoAsyncActions';

type TodoSlice = {
	status: 'idle' | 'loading' | 'succeeded' | 'failed';
	list: Todo[];
};

const initialState: TodoSlice = {
	status: 'idle',
	list: [],
};

const todoSlice = createSlice({
	name: '@asyncTodos',
	initialState,
	reducers: {
		toggleTodo: (state, action: PayloadAction<Todo['id']>) => {
			const todo = state.list.find((item) => item.id === action.payload);
			if (todo) {
				todo.completed = !todo.completed;
			}
		},
		removeTodo: (state, action: PayloadAction<Todo['id']>) => {
			state.list = state.list.filter((todo) => todo.id !== action.payload);
		},
	},
	extraReducers: (builder) => {
		builder
			.addCase(fetchTodos.pending, (state) => {
				state.status = 'loading';
			})
			.addCase(fetchTodos.fulfilled, (state, action) => {
				state.status = 'succeeded';
				state.list = action.payload;
			})
			.addCase(fetchTodos.rejected, (state) => {
				state.status = 'failed';
			})
			.addCase(createTodo.fulfilled, (state, action) => {
				state.list.unshift(action.payload);
			});
	},
});

export default todoSlice.reducer;
export const { toggleTodo, removeTodo } = todoSlice.actions;
