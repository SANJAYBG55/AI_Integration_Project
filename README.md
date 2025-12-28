# SmartDesk - AI-Integrated Productivity Platform

A full-stack productivity application with AI-powered features for task management and note-taking.

## Tech Stack

- **Frontend:** React.js, Tailwind CSS, React Router
- **Backend:** Node.js, Express.js
- **Database:** MySQL with Sequelize ORM
- **AI:** OpenAI API (with mock fallback)
- **Auth:** JWT tokens

## Features

- User Authentication (Register/Login)
- Task Management (CRUD with priorities and status)
- Note Taking with AI Summarization
- AI-powered Task Suggestions
- Dashboard with Productivity Insights
- Tag System for Tasks

## Project Structure

```
smartdesk/
├── client/                 # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React Components
│   │   ├── context/        # Auth Context
│   │   ├── pages/          # Page Components
│   │   └── services/       # API Services
│   └── package.json
│
├── server/                 # Node.js Backend
│   ├── config/             # Database Config
│   ├── controllers/        # Route Controllers
│   ├── middleware/         # Auth Middleware
│   ├── models/             # Sequelize Models
│   ├── routes/             # API Routes
│   ├── services/           # AI Service
│   └── server.js           # Entry Point
│
└── README.md
```

## Prerequisites

- Node.js (v16 or higher)
- MySQL Server
- npm or yarn

## Setup Instructions

### Step 1: Database Setup

Run these commands in MySQL:

```sql
CREATE DATABASE AI_Inti_Platform;
CREATE USER 'AI_Inti_User'@'localhost' IDENTIFIED BY 'AI@123';
GRANT ALL PRIVILEGES ON AI_Inti_Platform.* TO 'AI_Inti_User'@'localhost';
FLUSH PRIVILEGES;
```

### Step 2: Backend Setup

```bash
cd smartdesk/server
npm install
npm run dev
```

The server will start on http://localhost:5000

### Step 3: Frontend Setup

```bash
cd smartdesk/client
npm install
npm start
```

The app will open on http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/ai-suggest` - Get AI suggestion

### Notes
- `GET /api/notes` - Get all notes
- `POST /api/notes` - Create note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note
- `POST /api/notes/:id/summarize` - AI summarize

### Insights
- `GET /api/insights/stats` - Get dashboard stats
- `GET /api/insights/daily` - Get AI daily insights
- `GET /api/insights/recent` - Get recent activity

## Environment Variables

### Server (.env)
```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=AI_Inti_Platform
DB_USER=AI_Inti_User
DB_PASSWORD=AI@123
JWT_SECRET=your_jwt_secret
OPENAI_API_KEY=your_openai_key (optional)
PORT=5000
```

## AI Features

The app works in two modes:

1. **With OpenAI API Key:** Full AI-powered suggestions and summaries
2. **Without API Key:** Uses smart mock responses (great for development)

## Screenshots

After running the app:
1. Register a new account
2. Create tasks with priorities and due dates
3. Write notes and use AI to summarize them
4. View productivity insights on the dashboard

## Learning Outcomes

By building this project, you'll learn:
- Full-stack JavaScript development
- RESTful API design
- JWT authentication
- Database design with MySQL
- AI API integration
- React state management
- Responsive UI with Tailwind CSS

---

Built with learning in mind for beginners entering the tech industry.
