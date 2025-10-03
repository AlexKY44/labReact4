import { useState, useEffect } from 'react';

const API_URL = 'https://dummyjson.com/todos';

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}?limit=5`);
      const data = await res.json();
      setTodos(data.todos);
      setError(null);
    } catch (err) {
      setError('Failed to fetch todos');
    } finally {
      setIsLoading(false);
    }
  };


  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      todo: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };


  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;

    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed }),
      });

      setTodos(
        todos.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        )
      );
    } catch {
      setError('Failed to update todo');
    }
  };


  const deleteTodo = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setTodos(todos.filter((t) => t.id !== id));
    } catch {
      setError('Failed to delete todo');
    }
  };

  return { todos, isLoading, error, addTodo, toggleTodo, deleteTodo };
}
