import AddNewItem from '@/components/NewItem';
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { useAppDispatch } from '@/redux-hooks';
import { createTodo } from './todoAsyncActions';

const NewTodo = () => {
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

		dispatch(createTodo(title));
		setText('');
	};

	return (
		<AddNewItem
			value={text}
			onChange={handleInput}
			placeholder='add new todo'
			handleClick={handleNewTodo}
		/>
	);
};

export default NewTodo;
