# SmartDesk - AI-Powered Productivity Platform

A full-stack web application that helps you manage tasks, take notes, and get AI-powered insights to boost your productivity.

## What is SmartDesk?

SmartDesk is a complete productivity platform where you can:
- **Manage Tasks** - Create, track, and complete your daily tasks
- **Take Notes** - Write and organize notes with AI summarization
- **Get AI Help** - Receive smart suggestions and insights powered by AI
- **Track Progress** - View your productivity statistics on a dashboard

Perfect for students, professionals, or anyone who wants to stay organized!

## Features

### 1. User Authentication
- Register with name, email, and password
- Secure login with JWT tokens
- Protected user data

### 2. Task Management
- Create tasks with title, description, priority (Low/Medium/High)
- Set due dates and track status (Pending/In Progress/Completed)
- Add tags to organize tasks
- Filter tasks by status, priority, or search
- Get AI suggestions for completing tasks
- Mark tasks as complete

### 3. Note Taking
- Write notes with title and content
- AI-powered summarization (click robot icon to summarize long notes)
- Search through all your notes
- Edit and delete notes easily

### 4. Dashboard
- See total tasks, completed tasks, and pending tasks
- View overdue tasks
- Get AI-generated daily insights about your productivity
- See recent activities

### 5. AI Features
- **Task Suggestions**: AI analyzes your task and gives helpful tips
- **Note Summarization**: Long notes automatically summarized into key points
- **Daily Insights**: Smart recommendations based on your task patterns

## Technologies Used

**Frontend (Client Side)**
- React.js - For building user interface
- Tailwind CSS - For styling and design
- React Router - For navigation between pages
- Axios - For making API calls
- React Hot Toast - For showing notifications

**Backend (Server Side)**
- Node.js - JavaScript runtime
- Express.js - Web server framework
- MySQL - Database to store data
- Sequelize - ORM for database operations
- JWT - For user authentication
- bcrypt - For password encryption

**AI Integration**
- OpenAI API - For AI features (optional, works without it too)

## Prerequisites (What You Need)

Before starting, make sure you have these installed:
- **Node.js** (version 16 or higher) - [Download here](https://nodejs.org/)
- **MySQL** (version 8.0 or higher) - [Download here](https://dev.mysql.com/downloads/)
- A code editor like VS Code (recommended)

## Installation & Setup

### Step 1: Setup Database

Open MySQL and run these commands:

```sql
CREATE DATABASE AI_Inti_Platform;
CREATE USER 'AI_Inti_User'@'localhost' IDENTIFIED BY 'AI@123';
GRANT ALL PRIVILEGES ON AI_Inti_Platform.* TO 'AI_Inti_User'@'localhost';
FLUSH PRIVILEGES;
```

Or simply run the provided SQL file:
```bash
mysql -u root -p < database-setup.sql
```

### Step 2: Setup Backend (Server)

1. Open terminal and navigate to server folder:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` folder with this content:
```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=AI_Inti_Platform
DB_USER=AI_Inti_User
DB_PASSWORD=AI@123
JWT_SECRET=my_secret_key_12345
PORT=5000
```

4. Start the backend server:
```bash
npm run dev
```

You should see: **"Server running on port 5000"** and **"Database connected successfully"**

### Step 3: Setup Frontend (Client)

1. Open a **new terminal** and navigate to client folder:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend:
```bash
npm start
```

The app will open automatically at `http://localhost:3000`

### Step 4: Start Using SmartDesk!

1. Click **"Register"** to create a new account
2. Login with your credentials
3. Start creating tasks and notes!

**Note:** The app works without OpenAI API key. It uses smart mock responses for AI features during development.

## Project Structure

```
smartdesk/
├── client/                     # Frontend (React App)
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   │   ├── Auth/           # Login & Register
│   │   │   ├── Dashboard/      # Dashboard widgets
│   │   │   ├── Tasks/          # Task list & forms
│   │   │   └── Notes/          # Note list & forms
│   │   ├── pages/              # Main pages
│   │   ├── services/           # API calls to backend
│   │   └── context/            # Auth state management
│   └── package.json
│
├── server/                     # Backend (Node.js/Express)
│   ├── models/                 # Database models (User, Task, Note, Tag)
│   ├── controllers/            # Business logic
│   ├── routes/                 # API endpoints
│   ├── middleware/             # Authentication middleware
│   ├── services/               # AI service integration
│   ├── config/                 # Database configuration
│   └── server.js               # Main server file
│
├── database-setup.sql          # SQL file to create database
└── README.md                   # This file
```

## How to Use

### First Time Setup
1. Open `http://localhost:3000` in your browser
2. Click **Register** and create an account
3. Login with your credentials

### Using Tasks
1. Go to **Tasks** page from the navigation
2. Click **"Add Task"** button
3. Fill in title, description, priority, and due date
4. Click **Save**
5. Use filters to search or filter by status/priority
6. Click the **AI icon** on any task to get smart suggestions
7. Mark tasks as complete when done

### Using Notes
1. Go to **Notes** page
2. Click **"Add Note"** button
3. Write your note title and content
4. Click **Save**
5. Click the **robot icon** to get AI summary of your note
6. Edit or delete notes as needed

### Dashboard
- See your productivity stats
- View overdue tasks
- Get AI-generated daily insights
- Check recent activities

## API Endpoints

All endpoints use base URL: `http://localhost:5000/api`

**Authentication:**
- `POST /auth/register` - Create new account
- `POST /auth/login` - Login and get token
- `GET /auth/me` - Get current user info

**Tasks:**
- `GET /tasks` - Get all tasks
- `POST /tasks` - Create new task
- `PUT /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task
- `POST /tasks/:id/ai-suggest` - Get AI suggestion

**Notes:**
- `GET /notes` - Get all notes
- `POST /notes` - Create new note
- `PUT /notes/:id` - Update note
- `DELETE /notes/:id` - Delete note
- `POST /notes/:id/summarize` - Get AI summary

**Dashboard:**
- `GET /insights/stats` - Get statistics
- `GET /insights/daily` - Get daily AI insights
- `GET /insights/recent` - Get recent activities

## Common Issues & Solutions

**Problem:** Backend won't start
- **Solution:** Make sure MySQL is running and database is created

**Problem:** Frontend shows connection error
- **Solution:** Check if backend is running on port 5000

**Problem:** Can't login after registering
- **Solution:** Check if you're using the correct email and password

**Problem:** AI features not working
- **Solution:** That's okay! The app works with mock AI responses for development

## What You'll Learn

This project demonstrates:
- Building a full-stack JavaScript application
- Creating RESTful APIs with Express.js
- Using React for dynamic user interfaces
- Database design and MySQL operations
- User authentication with JWT
- Integrating AI features into applications
- Responsive UI design with Tailwind CSS
- State management in React
- API integration and error handling

## Need Help?

- Check [RUNNING_GUIDE.md](RUNNING_GUIDE.md) for detailed running instructions
- Check [TESTING_GUIDE.md](TESTING_GUIDE.md) for testing the application
- Make sure both frontend and backend are running
- Check the browser console for any errors

---

**Built for learning and productivity** 🚀
