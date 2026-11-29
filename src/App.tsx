import ToDoItem from './components/ToDoItem.tsx';
import NewTodoForm from './components/NewTodoForm.tsx';
import { useState } from 'react';
import type { ChangeEvent } from 'react';
import type { ITodo } from './types/index.ts';

function App() {
	const [counter, setCounter] = useState(0);
	const [text, setText] = useState('');
	const [todos, setTodos] = useState<ITodo[]>([]);

	const handleInput = (event: ChangeEvent<HTMLInputElement>) => {
		setText(event.target.value);
	};

	const addTodo = () => {
		const title = text.trim();
		if (!title) {
			return;
		}

		setTodos((currentTodos) => [
			{ id: crypto.randomUUID(), title, completed: false },
			...currentTodos,
		]);
		setText('');
	};

	const toggleTodo = (id: ITodo['id']) => {
		setTodos((currentTodos) =>
			currentTodos.map((todo) =>
				todo.id === id ? { ...todo, completed: !todo.completed } : todo,
			),
		);
	};

	const removeTodo = (id: ITodo['id']) => {
		setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
	};

	return (
		<div className='app-shell'>
			<main
				className='todo-card'
				aria-labelledby='page-title'>
				<header className='todo-header'>
					<p className='todo-header__eyebrow'>
						<span
							className='todo-header__spark'
							aria-hidden='true'
						/>
						YOUR PERSONAL SPACE
					</p>
					<h1
						className='todo-header__title'
						id='page-title'>
						Make room for
						<br />
						<span>what matters.</span>
					</h1>
					<p className='todo-header__subtitle'>
						A little progress each day adds up to big things.
					</p>
				</header>

				<section
					className='todo-section'
					aria-label='Your tasks'>
					<div className='todo-section__heading'>
						<div>
							<h2 className='todo-section__title'>Today’s tasks</h2>
							<p className='todo-section__hint'>One step at a time</p>
						</div>
						<span className='todo-count'>
							{todos.length} {todos.length === 1 ? 'task' : 'tasks'}
						</span>
					</div>

					<NewTodoForm
						value={text}
						onChange={handleInput}
						handleClick={addTodo}
					/>

					<ul
						className='todo-list'
						aria-label='Todo list'>
						{todos.length === 0 ?
							<li className='todo-empty'>
								<span
									className='todo-empty__icon'
									aria-hidden='true'>
									✦
								</span>
								<span className='todo-empty__title'>Your list is clear</span>
								<span className='todo-empty__hint'>
									Add a task above to get started.
								</span>
							</li>
						:	todos.map((todo) => (
								<ToDoItem
									key={todo.id}
									id={todo.id}
									completed={todo.completed}
									title={todo.title}
									onToggle={toggleTodo}
									onRemove={removeTodo}
								/>
							))
						}
					</ul>
				</section>
			</main>

			<button
				className='counter-control'
				type='button'
				onClick={() => setCounter((currentCounter) => currentCounter + 1)}>
				<span className='counter-control__label'>Little wins</span>
				<span className='counter-control__value'>{counter}</span>
				<span className='counter-control__action'>tap to count</span>
			</button>
			<p className='app-caption'>Made for calmer, more focused days.</p>
		</div>
	);
}

export default App;
