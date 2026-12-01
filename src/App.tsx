import { useState } from 'react';
import { useAppSelector } from '@/redux-hooks';
import NewTodo from '@/features/Todo/NewTodo';
import TodoList from '@/features/Todo/TodoList';
import AsyncTodoList from '@/features/AsyncTodo/AsyncTodoList';
import NewAsyncTodo from '@/features/AsyncTodo/NewAsyncTodo';
import { selectAllTodos } from '@/features/Todo/todoSelectors';
import { selectAsyncTodos } from '@/features/AsyncTodo/asyncTodoSelector';

function App() {
	const [mode, setMode] = useState<'standard' | 'async'>('standard');
	const standardTodos = useAppSelector(selectAllTodos);
	const asyncTodos = useAppSelector(selectAsyncTodos);
	let todos = standardTodos;
	let boardLabel = 'STANDARD / ON THE BOARD';
	let taskList = <TodoList />;
	let newTodoForm = <NewTodo />;

	if (mode === 'async') {
		todos = asyncTodos;
		boardLabel = 'ASYNC / ON THE BOARD';
		taskList = <AsyncTodoList />;
		newTodoForm = <NewAsyncTodo />;
	}

	const taskWord = todos.length === 1 ? 'task' : 'tasks';

	return (
		<div className='app-shell'>
			<header className='app-intro'>
				<p className='app-intro__eyebrow'>
					<span aria-hidden='true' />
					DAILY BOARD / 01
				</p>
				<h1 className='app-intro__title'>
					Today, one thing
					<br />
					<span>at a time.</span>
				</h1>
				<p className='app-intro__subtitle'>
					Keep the next task where you can see it.
				</p>
			</header>

			<div className='mode-control'>
				<span className='mode-control__label'>TASK MODE</span>
				<div
					className='mode-switch'
					role='group'
					aria-label='Choose task mode'>
					<button
						className={`mode-switch__button${mode === 'standard' ? ' mode-switch__button--active' : ''}`}
						type='button'
						aria-pressed={mode === 'standard'}
						onClick={() => setMode('standard')}>
						Standard
					</button>
					<button
						className={`mode-switch__button${mode === 'async' ? ' mode-switch__button--active' : ''}`}
						type='button'
						aria-pressed={mode === 'async'}
						onClick={() => setMode('async')}>
						Async
					</button>
				</div>
			</div>

			<main
				className='todo-workspace'
				aria-label='Daily task board'>
				<section
					className='todo-panel todo-panel--tasks'
					aria-labelledby='today-tasks-title'>
					<div className='todo-panel__heading'>
						<div>
							<p className='todo-panel__eyebrow'>
								{boardLabel}
							</p>
							<h2
								className='todo-panel__title'
								id='today-tasks-title'>
								Today Tasks
							</h2>
						</div>
						<span className='todo-count'>
							{todos.length} {taskWord}
						</span>
					</div>
					{taskList}
				</section>

				<section
					className='todo-panel todo-panel--entry'
					aria-labelledby='new-task-title'>
					<p className='todo-panel__eyebrow'>02 / QUICK NOTE</p>
					<h2
						className='todo-panel__title'
						id='new-task-title'>
						New Task
					</h2>
					<p className='todo-panel__hint'>
						Write it down before it slips away.
					</p>
					{newTodoForm}
				</section>
			</main>

			<p className='app-caption'>
				One thing at a time. Clear the board as you go.
			</p>
		</div>
	);
}

export default App;
