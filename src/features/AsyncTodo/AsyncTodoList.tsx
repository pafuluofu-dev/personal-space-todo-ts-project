import TodoItem from '@/components/ToDoItem';
import { useAppDispatch, useAppSelector } from '@/redux-hooks';
import { selectAsyncTodoStatus, selectAsyncTodos } from './asyncTodoSelector';
import { useEffect } from 'react';
import { fetchTodos } from './todoAsyncActions';
import { removeTodo, toggleTodo } from './asyncTodoSlice';

const AsyncTodoList = () => {
	const dispatch = useAppDispatch();
	const list = useAppSelector(selectAsyncTodos);
	const status = useAppSelector(selectAsyncTodoStatus);

	useEffect(() => {
		if (status === 'idle') {
			dispatch(fetchTodos());
		}
	}, [dispatch, status]);

	if (status === 'loading') {
		return (
			<ul
				className='todo-list'
				aria-label='Today tasks'>
				<li className='todo-empty'>Loading tasks...</li>
			</ul>
		);
	}

	if (status === 'failed') {
		return (
			<ul
				className='todo-list'
				aria-label='Today tasks'>
				<li className='todo-empty'>Could not load tasks.</li>
			</ul>
		);
	}

	if (list.length === 0) {
		return (
			<ul
				className='todo-list'
				aria-label='Today tasks'>
				<li className='todo-empty'>
					<span
						className='todo-empty__mark'
						aria-hidden='true'
					/>
					<span className='todo-empty__title'>Nothing on the board yet</span>
					<span className='todo-empty__hint'>
						Add a task and it will show up here.
					</span>
				</li>
			</ul>
		);
	}

	return (
		<ul
			className='todo-list'
			aria-label='Today tasks'>
			{list.map((todo) => (
				<TodoItem
					key={todo.id}
					{...todo}
					onRemove={(id) => dispatch(removeTodo(id))}
					onToggle={(id) => dispatch(toggleTodo(id))}
				/>
			))}
		</ul>
	);
};

export default AsyncTodoList;
