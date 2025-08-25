import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:3000/api/tasks', // This should match your backend route
  headers: {
    'Content-Type': 'application/json',
  },
});

// Keep the rest of your code the same...
export const getAllTodos = () => API.get('/');
export const createTodo = (newTodo) => API.post('/', {
  title: newTodo.title,    // Send 'title' instead of 'task'
  completed: newTodo.completed
});

export const updateTodo = (id, updatedTodo) => API.put(`/${id}`, {
  title: updatedTodo.title, // Send 'title' instead of 'task'
  completed: updatedTodo.completed
});
export const deleteTodo = (id) => API.delete(`/${id}`);