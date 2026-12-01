import type { ChangeEvent } from 'react';

interface NewItemProps {
	value: string;
	placeholder?: string;
	onChange: (event: ChangeEvent<HTMLInputElement>) => void;
	handleClick: () => void;
}

const NewItem = ({
	value,
	onChange,
	handleClick,
	placeholder = 'Write down the next thing…',
}: NewItemProps) => {
	return (
		<form
			className='todo-form'
			onSubmit={(event) => {
				event.preventDefault();
				handleClick();
			}}>
			<label
				className='todo-form__label'
				htmlFor='new-todo-title'>
				Title
			</label>
			<div className='todo-form__field'>
				<input
					id='new-todo-title'
					className='todo-form__input'
					type='text'
					placeholder={placeholder}
					aria-label='New todo'
					value={value}
					onChange={onChange}
				/>
			</div>
			<button
				className='todo-form__submit'
				type='submit'>
				<span
					className='todo-form__plus'
					aria-hidden='true'>
					+
				</span>
				<span>Add to list</span>
				<span
					className='todo-form__arrow'
					aria-hidden='true'>
					&rarr;
				</span>
			</button>
		</form>
	);
};

export default NewItem;
