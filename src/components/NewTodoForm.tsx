import type { ChangeEvent } from 'react';

interface NewTodoFormProps {
	value: string;
	onChange: (event: ChangeEvent<HTMLInputElement>) => void;
	handleClick: () => void;
}

const NewTodoForm = ({ value, onChange, handleClick }: NewTodoFormProps) => {
	return (
		<form
			className='todo-form'
			onSubmit={(event) => {
				event.preventDefault();
				handleClick();
			}}>
			<label className='todo-form__field'>
				<span
					className='todo-form__plus'
					aria-hidden='true'>
					+
				</span>
				<input
					className='todo-form__input'
					type='text'
					placeholder='Write down the next thing…'
					aria-label='New todo'
					value={value}
					onChange={onChange}
				/>
			</label>
			<button
				className='todo-form__submit'
				type='submit'>
				<span>Add task</span>
				<span
					className='todo-form__arrow'
					aria-hidden='true'>
					&rarr;
				</span>
			</button>
		</form>
	);
};

export default NewTodoForm;
