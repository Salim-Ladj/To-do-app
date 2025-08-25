// src/models/taskModel.js

// Temporary in-memory storage (will be replaced with a DB later)
let tasks = []

// Add a new task
function addTask(title) {
  const task = { 
    id: tasks.length + 1, 
    title, 
    completed: false 
  }
  tasks.push(task)
  return task
}

// Get all tasks
function getTasks() {
  return tasks
}

// Update a task
function updateTask(id, updates) {
  const task = tasks.find(t => t.id === id)
  if (!task) return null
  if (updates.title !== undefined) task.title = updates.title
  if (updates.completed !== undefined) task.completed = updates.completed
  return task
}

// Delete a task
function deleteTask(id) {
  const index = tasks.findIndex(t => t.id === id)
  if (index === -1) return null
  const deleted = tasks[index]
  tasks.splice(index, 1)
  return deleted
}

module.exports = { addTask, getTasks, updateTask, deleteTask }
