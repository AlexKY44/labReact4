import { useState, useEffect } from 'react';

const API_URL = 'https://dummyjson.com/todos';

export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [allTodos, setAllTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalTodos, setTotalTodos] = useState(0);

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchTodos();
  }, [currentPage, limit]);  // викликається при зміні сторінки або ліміту

  const fetchTodos = async () => {
    setIsLoading(true);
    try {
      const skip = (currentPage - 1) * limit;
      const res = await fetch(`${API_URL}?limit=${limit}&skip=${skip}`);
      const data = await res.json();

      setTodos(data.todos);
      setAllTodos(data.todos);
      setTotalTodos(data.total);
      setError(null);
    } catch {
      setError('Failed to fetch todos');
    } finally {
      setIsLoading(false);
    }
  };


  const filteredTodos = todos.filter(t =>
    t.todo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addTodo = (text) => {
    const newTodo = { id: Date.now(), todo: text, completed: false };
    setTodos([...todos, newTodo]);
  };


  const toggleTodo = async (id) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !todo.completed })
      });
      setTodos(todos.map(t =>
        t.id === id ? { ...t, completed: !t.completed } : t
      ));
    } catch {
      setError('Failed to update todo');
    }
  };

  // редагування
  const editTodoTitle = async (id, newTitle) => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ todo: newTitle })
      });
      setTodos(todos.map(t =>
        t.id === id ? { ...t, todo: newTitle } : t
      ));
    } catch {
      setError('Failed to edit todo');
    }
  };

  // видалення
  const deleteTodo = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setTodos(todos.filter(t => t.id !== id));
    } catch {
      setError('Failed to delete todo');
    }
  };

  const goToNextPage = () => setCurrentPage(p => p + 1);
  const goToPrevPage = () => setCurrentPage(p => Math.max(p - 1, 1));

  return {
    todos: filteredTodos,
    isLoading,
    error,
    addTodo,
    toggleTodo,
    editTodoTitle,
    deleteTodo,
    searchTerm,
    setSearchTerm,
    currentPage,
    limit,
    totalTodos,
    setLimit,
    goToNextPage,
    goToPrevPage
  };
}
