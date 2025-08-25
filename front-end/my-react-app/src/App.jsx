import React, { useState, useEffect } from 'react';
import TodoForm from './components/todoForm';
import TodoList from './components/todoList';
import { getAllTodos, createTodo, updateTodo, deleteTodo } from './services/api';


function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch todos on component mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await getAllTodos();
      setTodos(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch tasks. Please check your backend server.');
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (newTodo) => {
  try {
    const response = await createTodo(newTodo);
    setTodos(prev => [...prev, response.data]);
  } catch (err) {
    setError('Failed to add task.');
    console.error('Add error:', err);
  }
};

const handleToggleTodo = async (id) => {
  try {
    const todoToUpdate = todos.find(todo => todo.id === id);
    const updatedTodo = { 
      title: todoToUpdate.title,  // Use 'title' here
      completed: !todoToUpdate.completed 
    };
    
    const response = await updateTodo(id, updatedTodo);
    setTodos(prev => prev.map(todo => todo.id === id ? response.data : todo));
  } catch (err) {
    setError('Failed to update task.');
    console.error('Update error:', err);
  }
};
  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(todo => todo.id !== id));
    } catch (err) {
      setError('Failed to delete task.');
      console.error('Delete error:', err);
    }
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>✨ Todo App</h1>
        <p>Manage your tasks efficiently</p>
      </div>

      <TodoForm onAdd={handleAddTodo} loading={loading} />
      
      {error && <div className="error">{error}</div>}
      
      <TodoList
        todos={todos}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
        loading={loading}
      />
    </div>
  );
}

export default App;