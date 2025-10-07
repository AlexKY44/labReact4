import { useState } from 'react';
import { useTodos } from '../hooks/useTodos';
import TodoItem from './TodoItem';

export default function TodoList() {
  const {
    todos, isLoading, error,
    addTodo, toggleTodo, editTodoTitle, deleteTodo,
    searchTerm, setSearchTerm,
    currentPage, limit, totalTodos,
    setLimit, goToNextPage, goToPrevPage
  } = useTodos();

  const [newTask, setNewTask] = useState('');

  const handleAdd = () => {
    if (newTask.trim()) {
      addTodo(newTask.trim());
      setNewTask('');
    }
  };

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p style={{color: 'red'}}>{error}</p>;

  return (
    <div>
      <h2>Todo List</h2>

      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
      />

      <div>
        <input
          type="text"
          value={newTask}
          onChange={e => setNewTask(e.target.value)}
          placeholder="Add new todo..."
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul style={{listStyle: 'none', padding: 0}}>
        {todos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={() => toggleTodo(todo.id)}
            onDelete={() => deleteTodo(todo.id)}
            onEdit={(newTitle) => editTodoTitle(todo.id, newTitle)}
          />
        ))}
      </ul>

      <div style={{marginTop: 10}}>
        <button onClick={goToPrevPage} disabled={currentPage === 1}>Previous</button>
        <span style={{margin: '0 10px'}}>
          Page {currentPage} (limit {limit})
        </span>
        <button
          onClick={goToNextPage}
          disabled={currentPage * limit >= totalTodos}
        >
          Next
        </button>

        <select value={limit} onChange={e => setLimit(Number(e.target.value))}>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>
    </div>
  );
}
