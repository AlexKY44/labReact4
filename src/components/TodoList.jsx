import { useState } from 'react';
import { useTodos } from '../hooks/useTodos';
import TodoItem from './TodoItem';

export default function TodoList() {
  const { todos, isLoading, error, addTodo, toggleTodo, deleteTodo } = useTodos();
  const [newTask, setNewTask] = useState('');

  const handleAdd = () => {
    if (newTask.trim()) {
      addTodo(newTask.trim());
      setNewTask('');
    }
  };

  if (isLoading) return <p>Loading todos...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;

  return (
    <div>
      <div style={{ marginBottom: '15px' }}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Add new todo..."
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      {todos.length === 0 ? (
        <p>No todos found.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => toggleTodo(todo.id)}
              onDelete={() => deleteTodo(todo.id)}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
