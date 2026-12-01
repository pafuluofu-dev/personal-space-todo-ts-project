import TodoItem from '@/components/ToDoItem';
import { useAppDispatch, useAppSelector } from '@/redux-hooks';
import { removeTodo, toggleTodo } from '@/features/Todo/todoSlice';

const TodoList = () => {
	const dispatch = useAppDispatch();
	const list = useAppSelector((state) => state.todo);

	return (
		<ul
			className='todo-list'
			aria-label='Today tasks'>
			{list.length === 0 ?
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
			:	list.map((todo) => (
					<TodoItem
						key={todo.id}
						{...todo}
						onRemove={(id) => dispatch(removeTodo(id))}
						onToggle={(id) => dispatch(toggleTodo(id))}
					/>
				))
			}
		</ul>
	);
};

export default TodoList;
