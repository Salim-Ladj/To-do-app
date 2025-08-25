import React, { useState } from 'react';

const TodoForm = ({ onAdd, loading }) => {
  const [task, setTask] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    onAdd({ title: task.trim(), completed: false });
    setTask('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="What needs to be done?"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        disabled={loading}
      />
      <button 
        type="submit" 
        className="add-btn"
        disabled={!task.trim() || loading}
      >
        {loading ? 'Adding...' : 'Add Task'}
      </button>
    </form>
  );
};

export default TodoForm;