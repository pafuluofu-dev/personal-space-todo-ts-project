import TodoItem from '@/components/ToDoItem';
import { useAppDispatch, useAppSelector } from '@/redux-hooks';
import { removeTodo, toggleTodo } from '@/features/Todo/todoSlice';

const TodoList = () => {
	const dispatch = useAppDispatch();
	const list = useAppSelector((state) => state.todo);

	return (
		<ul>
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
