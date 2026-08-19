const express = require("express");

const app = express();

app.use(express.json());

// In-memory task data
let tasks = [
  {
    id: 1,
    title: "Complete Practical 4",
    completed: false,
  },
  {
    id: 2,
    title: "Test REST API",
    completed: false,
  },
];

// Logging Middleware
app.use((req, res, next) => {
  console.log(
    `${req.method} ${req.url} - ${new Date().toISOString()}`
  );

  next();
});

// Content-Type validation middleware
app.use((req, res, next) => {
  if (
    (req.method === "POST" || req.method === "PUT") &&
    req.headers["content-type"] !== "application/json"
  ) {
    return res.status(400).json({
      error: "Content-Type must be application/json",
    });
  }

  next();
});

// GET all tasks
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// POST create a new task
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  const newTask = {
    id: tasks.length + 1,
    title: title,
    completed: false,
  };

  tasks.push(newTask);

  res.status(201).json(newTask);
});

// PUT update a task
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, completed } = req.body;

  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  task.title = title;
  task.completed = completed;

  res.status(200).json(task);
});

// DELETE a task
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const taskExists = tasks.some((task) => task.id === id);

  if (!taskExists) {
    return res.status(404).json({
      error: "Task not found",
    });
  }

  tasks = tasks.filter((task) => task.id !== id);

  res.status(200).json({
    message: "Task deleted successfully",
  });
});

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    path: req.originalUrl,
  });
});

// Global Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    error: "Something went wrong",
  });
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});