import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Todo } from '@/types/Todo';

const initialState: Todo[] = [];

const todoSlice = createSlice({
	name: '@todos',
	initialState,
	reducers: {
		addTodo: (state, action: PayloadAction<string>) => {
			const newTodo: Todo = {
				id: crypto.randomUUID(),
				title: action.payload,
				completed: false,
			};

			state.push(newTodo);
		},
		toggleTodo: (state, action: PayloadAction<Todo['id']>) => {
			const todo = state.find((todo) => todo.id === action.payload);

			if (todo) {
				todo.completed = !todo.completed;
			}
		},
		removeTodo: (state, action: PayloadAction<Todo['id']>) => {
			return state.filter((todo) => todo.id !== action.payload);
		},
	},
});

export default todoSlice.reducer;
export const { addTodo, toggleTodo, removeTodo } = todoSlice.actions;
