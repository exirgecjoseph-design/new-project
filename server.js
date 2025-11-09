const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Trust proxy for Railway deployment
app.set('trust proxy', 1);

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory storage (replace with database in production)
const storage = {
  users: new Map(),
  entries: new Map(),
  todos: new Map(),
  work_sessions: new Map()
};

// Helper function to generate unique ID
const generateId = () => Date.now().toString() + Math.random().toString(36).substr(2, 9);

// ==================== ROUTES ====================

// Health check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ==================== USERS ====================

// Get all users
app.get('/api/users', (req, res) => {
  const users = Array.from(storage.users.values());
  res.status(200).json(users);
});

// Get user by email
app.get('/api/users/:email', (req, res) => {
  const { email } = req.params;
  const user = storage.users.get(email);
  
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.status(200).json(user);
});

// Create or update user
app.post('/api/users', (req, res) => {
  const userData = req.body;
  const email = userData.email;
  
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }
  
  storage.users.set(email, {
    ...userData,
    updated_at: new Date().toISOString()
  });
  
  res.status(201).json({ message: 'User saved successfully', email });
});

// Delete user
app.delete('/api/users/:email', (req, res) => {
  const { email } = req.params;
  
  if (!storage.users.has(email)) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  storage.users.delete(email);
  
  // Delete related data
  const entriesToDelete = [];
  storage.entries.forEach((value, key) => {
    if (value.user_email === email) {
      entriesToDelete.push(key);
    }
  });
  entriesToDelete.forEach(key => storage.entries.delete(key));
  
  const todosToDelete = [];
  storage.todos.forEach((value, key) => {
    if (value.user_email === email) {
      todosToDelete.push(key);
    }
  });
  todosToDelete.forEach(key => storage.todos.delete(key));
  
  res.status(204).send();
});

// ==================== ENTRIES ====================

// Get entries for user
app.get('/api/entries', (req, res) => {
  const { user_email } = req.query;
  
  if (!user_email) {
    return res.status(400).json({ error: 'user_email query parameter is required' });
  }
  
  const entries = [];
  storage.entries.forEach((value, key) => {
    if (value.user_email === user_email) {
      entries.push({ id: key, ...value });
    }
  });
  
  res.status(200).json(entries);
});

// Create or update entry
app.post('/api/entries', (req, res) => {
  const entryData = req.body;
  const { user_email, date_key } = entryData;
  
  if (!user_email || !date_key) {
    return res.status(400).json({ error: 'user_email and date_key are required' });
  }
  
  const entryId = `${user_email}_${date_key}`;
  
  storage.entries.set(entryId, {
    ...entryData,
    updated_at: new Date().toISOString()
  });
  
  res.status(201).json({ message: 'Entry saved successfully', id: entryId });
});

// ==================== TODOS ====================

// Get todos for user
app.get('/api/todos', (req, res) => {
  const { user_email } = req.query;
  
  if (!user_email) {
    return res.status(400).json({ error: 'user_email query parameter is required' });
  }
  
  const todos = [];
  storage.todos.forEach((value, key) => {
    if (value.user_email === user_email) {
      todos.push({ id: key, ...value });
    }
  });
  
  res.status(200).json(todos);
});

// Create or update todo
app.post('/api/todos', (req, res) => {
  const todoData = req.body;
  const { user_email, id } = todoData;
  
  if (!user_email) {
    return res.status(400).json({ error: 'user_email is required' });
  }
  
  const todoId = id || generateId();
  
  storage.todos.set(todoId, {
    ...todoData,
    id: todoId,
    updated_at: new Date().toISOString()
  });
  
  res.status(201).json({ message: 'Todo saved successfully', id: todoId });
});

// ==================== WORK SESSIONS ====================

// Get work sessions for user
app.get('/api/work_sessions', (req, res) => {
  const { user_email, date_key } = req.query;
  
  if (!user_email) {
    return res.status(400).json({ error: 'user_email query parameter is required' });
  }
  
  const sessions = [];
  storage.work_sessions.forEach((value, key) => {
    if (value.user_email === user_email) {
      if (!date_key || value.date_key === date_key) {
        sessions.push({ id: key, ...value });
      }
    }
  });
  
  res.status(200).json(sessions);
});

// Create work session
app.post('/api/work_sessions', (req, res) => {
  const sessionData = req.body;
  const { user_email, date_key } = sessionData;
  
  if (!user_email || !date_key) {
    return res.status(400).json({ error: 'user_email and date_key are required' });
  }
  
  const sessionId = generateId();
  
  storage.work_sessions.set(sessionId, {
    ...sessionData,
    id: sessionId,
    created_at: new Date().toISOString()
  });
  
  res.status(201).json({ message: 'Work session saved successfully', id: sessionId });
});

// ==================== START SERVER ====================

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║   Linchpin Cloud Storage API                               ║
║                                                            ║
║   Server running on: http://localhost:${PORT}                ║
║                                                            ║
║   Endpoints:                                               ║
║   - GET  /api/health                                       ║
║   - GET  /api/users                                        ║
║   - GET  /api/users/:email                                 ║
║   - POST /api/users                                        ║
║   - GET  /api/entries?user_email=X                         ║
║   - POST /api/entries                                      ║
║   - GET  /api/todos?user_email=X                           ║
║   - POST /api/todos                                        ║
║   - GET  /api/work_sessions?user_email=X                   ║
║   - POST /api/work_sessions                                ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
  });
});
