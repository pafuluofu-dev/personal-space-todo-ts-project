import type { ReactElement } from 'react';
import type { ITodo } from '../types';

interface ToDoItemProps extends ITodo {
	onToggle: (id: ITodo['id']) => void;
	onRemove: (id: ITodo['id']) => void;
}

const ToDoItem = ({
	id,
	title,
	completed,
	onToggle,
	onRemove,
}: ToDoItemProps): ReactElement => {
	return (
		<li
			className={`todo-item${completed ? ' todo-item--completed' : ''}`}>
			<label className='todo-item__check'>
				<input
					className='todo-item__checkbox'
					type='checkbox'
					checked={completed}
					onChange={() => onToggle(id)}
					aria-label={`${completed ? 'Completed' : 'Not completed'}: ${title}`}
				/>
				<span
					className='todo-item__checkmark'
					aria-hidden='true'
				/>
			</label>
			<span className='todo-item__title'>{title}</span>
			<button
				className='todo-item__mark'
				type='button'
				onClick={() => onRemove(id)}
				aria-label={`Remove ${title}`}>
				&times;
			</button>
		</li>
	);
};

export default ToDoItem;
