import NewItem from '@/components/NewItem';
import TodoList from '@/features/Todo/TodoList';

function App() {
	return (
		<div className='App'>
			<NewItem handleClick={addTodo} />
			<TodoList />
		</div>
	);
}

export default App;
