let tasks = []

exports.getTasks = (req, res) => {
  res.json(tasks)
}

exports.createTask = (req, res) => {
  const newTask = { id: Date.now(), title: req.body.title }
  tasks.push(newTask)
  res.status(201).json(newTask)
}

exports.updateTask = (req, res) => {
  const { id } = req.params
  const task = tasks.find(t => t.id == id)
  if (!task) return res.status(404).json({ message: 'Task not found' })

  task.title = req.body.title
  res.json(task)
}

exports.deleteTask = (req, res) => {
  const { id } = req.params
  tasks = tasks.filter(t => t.id != id)
  res.json({ message: 'Task deleted' })
}
