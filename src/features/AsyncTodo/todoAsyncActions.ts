import type { Todo } from '@/types';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const fetchTodos = createAsyncThunk('todos/fetchTodos', async () => {
	const response = await fetch(
		'https://jsonplaceholder.typicode.com/todos?_limit=5',
	);

	return (await response.json()) as Todo[];
});

export const createTodo = createAsyncThunk(
	'todos/createTodo',
	async (title: string) => {
		const newTodo: Required<Omit<Todo, 'id'>> = {
			title,
			userId: 1,
			completed: false,
		};

		const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(newTodo),
		});

		return (await response.json()) as Todo;
	},
);
