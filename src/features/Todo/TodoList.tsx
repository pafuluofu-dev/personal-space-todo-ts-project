import TodoItem from '@/components/ToDoItem';
import { useAppDispatch } from '@/redux-hooks';
import { removeTodo, toggleTodo } from '@/features/Todo/todoSlice';
import { selectAllTodos } from './todoSelectors';
import { useSelector } from 'react-redux';

const TodoList = () => {
	const dispatch = useAppDispatch();
	const list = useSelector(selectAllTodos);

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

export default TodoList;
