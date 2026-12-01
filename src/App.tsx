import { useAppSelector } from '@/redux-hooks';
import NewTodo from '@/features/Todo/NewTodo';
import TodoList from '@/features/Todo/TodoList';

function App() {
	const todos = useAppSelector((state) => state.todo);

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

			<main
				className='todo-workspace'
				aria-label='Daily task board'>
				<section
					className='todo-panel todo-panel--tasks'
					aria-labelledby='today-tasks-title'>
					<div className='todo-panel__heading'>
						<div>
							<p className='todo-panel__eyebrow'>01 / ON THE BOARD</p>
							<h2
								className='todo-panel__title'
								id='today-tasks-title'>
								Today Tasks
							</h2>
						</div>
						<span className='todo-count'>
							{todos.length} {todos.length === 1 ? 'task' : 'tasks'}
						</span>
					</div>
					<TodoList />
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
					<NewTodo />
				</section>
			</main>

			<p className='app-caption'>
				One thing at a time. Clear the board as you go.
			</p>
		</div>
	);
}

export default App;
