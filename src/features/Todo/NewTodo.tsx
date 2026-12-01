import { useState } from 'react';
import type { ChangeEvent } from 'react';
import AddNewItem from '@/components/NewItem';
import { useAppDispatch } from '@/redux-hooks';
import { addTodo } from '@/features/Todo/todoSlice';

export const NewTodo = () => {
	const [text, setText] = useState('');
	const dispatch = useAppDispatch();

	const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
		setText(event.target.value);
	};

	const handleNewTodo = () => {
		const title = text.trim();
		if (!title) {
			return;
		}

		dispatch(addTodo(title));
		setText('');
	};

	return (
		<AddNewItem
			value={text}
			onChange={handleInput}
			handleClick={handleNewTodo}
		/>
	);
};

export default NewTodo;
