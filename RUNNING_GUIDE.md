# SmartDesk - Complete Running Guide

A step-by-step guide to run the SmartDesk application.

---

## Prerequisites

Before starting, make sure you have these installed:

| Software | Download Link | Check Command |
|----------|---------------|---------------|
| Node.js (v16+) | https://nodejs.org | `node --version` |
| MySQL Server | https://dev.mysql.com/downloads/ | `mysql --version` |
| npm | Comes with Node.js | `npm --version` |

---

## Step 1: Setup MySQL Database

### Option A: Using Terminal

```bash
mysql -u root -p
```

Enter your MySQL root password, then run:

```sql
-- Create database
CREATE DATABASE AI_Inti_Platform;

-- Create user
CREATE USER 'AI_Inti_User'@'localhost' IDENTIFIED BY 'AI@123';

-- Grant permissions
GRANT ALL PRIVILEGES ON AI_Inti_Platform.* TO 'AI_Inti_User'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;

-- Exit MySQL
EXIT;
```

### Option B: Using SQL File

```bash
mysql -u root -p < /Users/pims/Downloads/smartdesk/database-setup.sql
```

### Verify Database Created

```bash
mysql -u AI_Inti_User -p -e "SHOW DATABASES;"
```
Enter password: `AI@123`

You should see `AI_Inti_Platform` in the list.

---

## Step 2: Start Backend Server

Open a terminal and run:

```bash
# Navigate to server folder
cd /Users/pims/Downloads/smartdesk/server

# Install dependencies (first time only)
npm install

# Start server in development mode
npm run dev
```

### Expected Output

```
========================================
  SmartDesk Server is running!
  Port: 5000
  Environment: development
  API URL: http://localhost:5000/api
========================================
MySQL Database connected successfully!
Database tables synchronized!
```

### Verify Server is Running

Open browser and visit: http://localhost:5000/api/health

You should see:
```json
{
  "success": true,
  "message": "SmartDesk API is running!"
}
```

---

## Step 3: Start Frontend Application

Open a **NEW** terminal window and run:

```bash
# Navigate to client folder
cd /Users/pims/Downloads/smartdesk/client

# Install dependencies (first time only)
npm install

# Start React development server
npm start
```

### Expected Output

```
Compiled successfully!

You can now view smartdesk-client in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

The browser will automatically open http://localhost:3000

---

## Step 4: Using the Application

### First Time - Register

1. Open http://localhost:3000
2. Click **"Create one now"** link
3. Fill in your details:
   - Full Name
   - Email Address
   - Password (min 6 characters)
   - Confirm Password
4. Click **"Create Account"**

### Returning User - Login

1. Open http://localhost:3000
2. Enter your email and password
3. Click **"Sign In"**

### Features to Try

| Feature | How to Access |
|---------|---------------|
| Dashboard | Click "Dashboard" in navbar |
| Create Task | Go to Tasks → Click "+ New Task" |
| AI Task Suggestion | Click 🤖 button on any task |
| Create Note | Go to Notes → Click "+ New Note" |
| AI Summarize Note | Click 🤖 button on any note |
| Filter Tasks | Use dropdown filters on Tasks page |
| Search Notes | Use search box on Notes page |

---

## Application URLs

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:3000 | React Application |
| Backend API | http://localhost:5000/api | REST API |
| Health Check | http://localhost:5000/api/health | API Status |

---

## API Endpoints Reference

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/me | Get current user |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get single task |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| POST | /api/tasks/:id/ai-suggest | Get AI suggestion |

### Notes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/notes | Get all notes |
| GET | /api/notes/:id | Get single note |
| POST | /api/notes | Create note |
| PUT | /api/notes/:id | Update note |
| DELETE | /api/notes/:id | Delete note |
| POST | /api/notes/:id/summarize | AI summarize |

### Insights
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/insights/stats | Dashboard statistics |
| GET | /api/insights/daily | AI daily insights |
| GET | /api/insights/recent | Recent activity |

---

## Stopping the Application

### Stop Frontend
In the frontend terminal, press: `Ctrl + C`

### Stop Backend
In the backend terminal, press: `Ctrl + C`

---

## Troubleshooting

### Database Connection Error

**Error:** `ECONNREFUSED 127.0.0.1:3306`

**Solution:** Start MySQL service
```bash
# macOS
brew services start mysql

# Linux
sudo systemctl start mysql

# Windows
net start mysql
```

### Access Denied Error

**Error:** `Access denied for user 'AI_Inti_User'@'localhost'`

**Solution:** Verify credentials in `server/.env` file:
```
DB_USER=AI_Inti_User
DB_PASSWORD=AI@123
```

### Port Already in Use

**Error:** `Port 5000 is already in use`

**Solution:**
```bash
# Find and kill process on port 5000
kill -9 $(lsof -t -i:5000)

# For port 3000
kill -9 $(lsof -t -i:3000)
```

### Module Not Found

**Error:** `Cannot find module 'express'`

**Solution:** Install dependencies again
```bash
cd server && npm install
cd ../client && npm install
```

### MySQL User Creation Error

**Error:** `Operation CREATE USER failed`

**Solution:** User might already exist. Try:
```sql
DROP USER IF EXISTS 'AI_Inti_User'@'localhost';
CREATE USER 'AI_Inti_User'@'localhost' IDENTIFIED BY 'AI@123';
GRANT ALL PRIVILEGES ON AI_Inti_Platform.* TO 'AI_Inti_User'@'localhost';
FLUSH PRIVILEGES;
```

---

## Environment Configuration

### Backend Environment Variables

File: `server/.env`

```env
# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=AI_Inti_Platform
DB_USER=AI_Inti_User
DB_PASSWORD=AI@123

# JWT
JWT_SECRET=smartdesk_jwt_secret_key_2024
JWT_EXPIRES_IN=7d

# Server
PORT=5000
NODE_ENV=development

# AI (Optional)
OPENAI_API_KEY=your_openai_api_key_here
```

### Adding OpenAI API Key (Optional)

1. Get API key from: https://platform.openai.com/api-keys
2. Edit `server/.env`
3. Replace `your_openai_api_key_here` with your actual key
4. Restart the backend server

**Note:** The app works without OpenAI key using mock AI responses.

---

## Development Commands

### Backend

```bash
cd server

# Start with auto-reload (development)
npm run dev

# Start without auto-reload (production)
npm start
```

### Frontend

```bash
cd client

# Start development server
npm start

# Create production build
npm run build

# Run tests
npm test
```

---

## Project Structure Quick Reference

```
smartdesk/
├── client/                 # React Frontend (Port 3000)
│   ├── src/
│   │   ├── components/     # UI Components
│   │   ├── context/        # Auth Context
│   │   ├── pages/          # Page Components
│   │   └── services/       # API Services
│   └── package.json
│
├── server/                 # Node.js Backend (Port 5000)
│   ├── config/             # Database Config
│   ├── controllers/        # API Logic
│   ├── middleware/         # Auth Middleware
│   ├── models/             # Database Models
│   ├── routes/             # API Routes
│   ├── services/           # AI Service
│   └── package.json
│
├── database-setup.sql      # SQL Setup Script
├── README.md               # Project Overview
└── RUNNING_GUIDE.md        # This File
```

---

## Need Help?

1. Check this guide's troubleshooting section
2. Verify all prerequisites are installed
3. Make sure MySQL service is running
4. Check terminal for error messages

---

Happy Coding! 🚀
