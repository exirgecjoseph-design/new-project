# Linchpin Cloud Storage Backend API

Simple REST API for Linchpin app cloud data storage.

## Features

✅ User management (create, read, update, delete)
✅ Activity entries storage
✅ Todo tasks management
✅ Work sessions tracking
✅ CORS enabled for mobile app access
✅ In-memory storage (easy to switch to database)

## Quick Start

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Start Server

**Development mode (auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

Server will run on `http://localhost:3000`

### 3. Update Flutter App

Edit `lib/services/firebase_service.dart` and `lib/services/supabase_service.dart`:

```dart
// Change this line:
final String _baseUrl = 'https://your-backend-api.com/api';

// To:
final String _baseUrl = 'http://localhost:3000/api';
// Or if testing on real device, use your computer's IP:
final String _baseUrl = 'http://192.168.1.XXX:3000/api';
```

## API Endpoints

### Health Check
- **GET** `/api/health` - Check if server is running

### Users
- **GET** `/api/users` - Get all users
- **GET** `/api/users/:email` - Get user by email
- **POST** `/api/users` - Create/update user
- **DELETE** `/api/users/:email` - Delete user

### Entries
- **GET** `/api/entries?user_email=X` - Get entries for user
- **POST** `/api/entries` - Create/update entry

### Todos
- **GET** `/api/todos?user_email=X` - Get todos for user
- **POST** `/api/todos` - Create/update todo

### Work Sessions
- **GET** `/api/work_sessions?user_email=X&date_key=Y` - Get work sessions
- **POST** `/api/work_sessions` - Create work session

## Testing

Test the API with curl:

```bash
# Health check
curl http://localhost:3000/api/health

# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","name":"Test User"}'

# Get user
curl http://localhost:3000/api/users/test@example.com
```

## Database Integration (Optional)

Currently uses in-memory storage. To persist data:

### Option 1: MySQL/MariaDB

1. Install MySQL
2. Create database: `linchpin_db`
3. Update `.env` with database credentials
4. Replace `storage` Map with MySQL queries

### Option 2: MongoDB

```bash
npm install mongoose
```

Then update `server.js` to use MongoDB models.

### Option 3: SQLite

```bash
npm install better-sqlite3
```

Simple file-based database, no server needed.

## Deployment

### Local Network
Access from mobile device using computer's IP address:
```dart
final String _baseUrl = 'http://192.168.1.100:3000/api';
```

### Cloud Hosting Options

**Heroku (Free tier available):**
```bash
heroku create linchpin-api
git push heroku main
```

**Railway.app:**
1. Connect GitHub repo
2. Deploy automatically

**DigitalOcean App Platform:**
1. Upload code
2. Configure Node.js app
3. Deploy

**Vercel/Netlify:**
Good for serverless functions.

## Security (Production)

Add authentication:

```javascript
// Middleware for API key authentication
app.use('/api', (req, res, next) => {
  const apiKey = req.headers['authorization'];
  if (apiKey !== process.env.API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
});
```

Update Flutter service headers:

```dart
Future<Map<String, String>> get _headers async => {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
  'Authorization': 'your-secret-api-key',
};
```

## Troubleshooting

**Error: Port already in use**
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Change port in .env
PORT=3001
```

**Cannot connect from mobile device**
- Ensure computer and phone are on same WiFi
- Check firewall settings
- Use computer's local IP (not localhost)

**CORS errors**
Already configured in `server.js`, but if needed:
```javascript
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}));
```

## License

MIT
