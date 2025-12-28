# SmartDesk - Complete Testing Guide

A step-by-step guide to test all features of the SmartDesk application.

---

## Prerequisites (What You Need Before Testing)

Make sure these are done:
- ✅ MySQL database is created and running
- ✅ Backend server dependencies installed (`npm install` in server folder)
- ✅ Frontend dependencies installed (`npm install` in client folder)

---

## Step 1: Start the Application

### Start Backend Server (First Terminal)

1. Open a **new terminal**
2. Navigate to server folder:
   ```bash
   cd "C:\ABSP\FSWD Projects\smartdesk(AI Inte)\server"
   ```
3. Start the server:
   ```bash
   npm run dev
   ```
4. **Wait** until you see: ✅ `SmartDesk Server is running!`
5. **Keep this terminal open** (don't close it)

### Start Frontend (Second Terminal)

1. Open **another new terminal**
2. Navigate to client folder:
   ```bash
   cd "C:\ABSP\FSWD Projects\smartdesk(AI Inte)\client"
   ```
3. Start the React app:
   ```bash
   npm start
   ```
4. **Wait** until browser opens automatically at `http://localhost:3000`
5. **Keep this terminal open** too

### What You Should See

- Backend: Server running on port 5000
- Frontend: Browser opened with login page
- Both terminals show no errors

---

## Step 2: Test User Registration

### Goal: Create a new user account

1. **Look at the screen**: You should see a Login page
2. **Find** the "Register" button or link (usually says "Don't have an account? Register")
3. **Click** on "Register"

### Fill in the Registration Form

1. **Name**: Type `Test User` (or your name)
2. **Email**: Type `test@example.com` (or any email)
3. **Password**: Type `password123` (at least 6 characters)
4. **Confirm Password** (if there): Type the same password
5. **Click** the "Register" button

### Expected Results ✅

- You should be **automatically logged in**
- You should be **redirected to the Dashboard**
- You should see a welcome message or your name displayed
- No error messages should appear

### If It Doesn't Work ❌

Check:
- Is the email already used? Try a different email
- Is the password too short? Use at least 6 characters
- Is the backend server running? Check the server terminal
- Check browser console for errors (Press F12)

---

## Step 3: Test User Login

### Goal: Log out and log back in

1. **Find** the Logout button (usually in top-right corner or navigation bar)
2. **Click** Logout
3. You should be back at the **Login page**

### Log In Again

1. **Email**: Type `test@example.com` (the email you just registered)
2. **Password**: Type `password123` (the password you used)
3. **Click** the "Login" button

### Expected Results ✅

- You should be **logged in successfully**
- You should be **redirected to Dashboard**
- No error messages

### Test Wrong Password

1. Logout again
2. Try to login with **wrong password**: `wrongpass123`
3. **Expected**: You should see an error message like "Invalid credentials"

---

## Step 4: Test Dashboard

### Goal: View the dashboard overview

1. Make sure you're logged in
2. **Navigate** to Dashboard (if not already there)
   - Click "Dashboard" in the navigation menu

### What You Should See

The dashboard should display:
- 📊 **Statistics Section**:
  - Total tasks count
  - Pending tasks count
  - In progress tasks count
  - Completed tasks count

- 📝 **Recent Notes** section
  - List of your recent notes (empty if you haven't created any)

- 🤖 **AI Insights** section
  - Smart suggestions about your productivity
  - Example: "You have 0 pending tasks and 0 in progress"

### Expected Results ✅

- All sections load without errors
- Numbers are correct (probably all zeros if you're new)
- Page looks clean and organized

---

## Step 5: Test Task Management

### 5.1 Create a New Task

1. **Navigate** to Tasks page
   - Click "Tasks" in the navigation menu

2. **Find** the "Create Task" or "Add Task" or "+" button
3. **Click** it

4. **Fill in the form**:
   - **Title**: `Complete Project Report`
   - **Description**: `Write the final report for the quarterly review meeting`
   - **Priority**: Select `High`
   - **Status**: Select `Pending`
   - **Due Date**: Select tomorrow's date
   - **Tags**: Type `work` and press Enter (or add)

5. **Click** "Create" or "Save" button

### Expected Results ✅

- New task appears in the task list
- Task shows correct title, priority, and due date
- Task has a "High" priority badge (probably red color)
- Task shows the tag "work"
- You might see an **AI suggestion** for the task

### 5.2 Create More Tasks (Different Types)

Create 2 more tasks to test different scenarios:

**Task 2:**
- Title: `Buy groceries`
- Description: `Milk, eggs, bread, vegetables`
- Priority: `Low`
- Status: `Pending`
- Due Date: 3 days from now

**Task 3:**
- Title: `Exercise routine`
- Description: `30 minutes cardio and strength training`
- Priority: `Medium`
- Status: `In Progress`
- Due Date: Today

### 5.3 Test Viewing Task Details

1. **Click** on any task from the list
2. You should see:
   - Full title and description
   - Priority and status
   - Due date
   - Tags
   - AI suggestion (if available)
   - Created and updated timestamps

### 5.4 Test Updating a Task

1. **Find** the "Complete Project Report" task
2. **Click** Edit button (usually a pencil icon or "Edit" text)
3. **Change** the status from `Pending` to `In Progress`
4. **Click** Save

### Expected Results ✅

- Task status updates immediately
- Task might move to a different section (if grouped by status)
- Updated timestamp changes

### 5.5 Test Marking Task as Complete

1. **Find** any task
2. **Change** its status to `Completed`
3. **Save** the changes

### Expected Results ✅

- Task is marked as completed
- Task might have a strikethrough or different color
- Dashboard statistics update (completed count increases)

### 5.6 Test Deleting a Task

1. **Find** the "Buy groceries" task
2. **Click** Delete button (usually a trash icon)
3. **Confirm** deletion if asked

### Expected Results ✅

- Task disappears from the list
- Total task count decreases
- No errors shown

---

## Step 6: Test AI Features for Tasks

### 6.1 Test AI Task Suggestion

1. **Create a new task**:
   - Title: `Learn Python Programming`
   - Description: `Complete online course and practice exercises`
   - Due Date: 5 days from now
   - Priority: High

2. **Look for** the AI Suggestion section

### Expected Results ✅

You should see an AI-generated suggestion like:
- "Focus on completing 'Learn Python Programming' by breaking it into smaller steps."
- "Prioritize this task based on its deadline and importance."
- "Start with the most challenging part of 'Learn Python Programming' first."

### 6.2 Test AI with Urgent Task

1. **Create a task** with due date = **today**
2. Check the AI suggestion

### Expected Results ✅

- AI suggestion should mention urgency
- Example: "URGENT: ... Due today!"

### 6.3 Test AI with Overdue Task

1. **Create a task** with due date = **yesterday** (or past date)
2. Check the AI suggestion

### Expected Results ✅

- AI suggestion should warn about overdue status
- Example: "OVERDUE: ... This task is past its deadline!"

---

## Step 7: Test Search and Filter (Tasks)

### 7.1 Test Search by Title

1. Go to **Tasks** page
2. **Find** the search box
3. **Type**: `Project`
4. Press Enter or wait

### Expected Results ✅

- Only tasks with "Project" in title or description appear
- Other tasks are hidden
- Clear search to see all tasks again

### 7.2 Test Filter by Status

1. **Find** status filter dropdown
2. **Select**: `Completed`

### Expected Results ✅

- Only completed tasks are shown
- Pending and In Progress tasks are hidden

### 7.3 Test Filter by Priority

1. **Find** priority filter dropdown
2. **Select**: `High`

### Expected Results ✅

- Only high-priority tasks are shown
- Low and Medium tasks are hidden

---

## Step 8: Test Note Management

### 8.1 Create a New Note

1. **Navigate** to Notes page
   - Click "Notes" in navigation menu

2. **Find** the "Create Note" or "Add Note" or "+" button
3. **Click** it

4. **Fill in the form**:
   - **Title**: `Meeting Notes - Team Standup`
   - **Content**: 
     ```
     Discussed project timeline and deliverables.
     Team agreed on new deadlines.
     Action items: Update documentation, review code, schedule next meeting.
     Everyone is on track with their tasks.
     ```

5. **Click** "Create" or "Save" button

### Expected Results ✅

- New note appears in notes list
- Note shows correct title
- Note shows creation date
- You might see an **AI Summary** of the note

### 8.2 Create Another Note (Short)

Create a short note to test different AI behavior:

**Note 2:**
- Title: `Quick Reminder`
- Content: `Call the dentist tomorrow morning at 9 AM`

### Expected Results ✅

- AI summary might be the same as original (because it's short)
- Or AI might say: "Summary: Call the dentist tomorrow morning at 9 AM"

### 8.3 Create a Long Note

Create a longer note to test AI summarization:

**Note 3:**
- Title: `Project Requirements Document`
- Content: 
  ```
  The project aims to develop a user-friendly web application for task management.
  Key features include user authentication, task creation and editing, priority levels, and due dates.
  The application should have a clean and modern interface using React and Tailwind CSS.
  Backend will be built with Node.js and Express, using MySQL for data storage.
  Security is a priority, including encrypted passwords and JWT authentication.
  The project timeline is 6 weeks with weekly milestones.
  Testing should be comprehensive, covering all major features.
  Documentation must be clear and include setup instructions.
  ```

### Expected Results ✅

- AI creates a **shorter summary** with key points
- Summary might be 3-4 bullet points
- Example: "• The project aims to develop a user-friendly web application for task management. • Key features include user authentication, task creation and editing, priority levels, and due dates. • The application should have a clean and modern interface using React and Tailwind CSS."

### 8.4 Test Viewing Note Details

1. **Click** on any note from the list
2. You should see:
   - Full title
   - Complete content
   - AI summary (if generated)
   - Created and updated dates

### 8.5 Test Editing a Note

1. **Find** the "Meeting Notes" note
2. **Click** Edit button
3. **Add** more content:
   ```
   Update: Project is 50% complete.
   Next meeting scheduled for next week.
   ```
4. **Click** Save

### Expected Results ✅

- Note content updates
- Updated timestamp changes
- AI summary might update (if re-generated)

### 8.6 Test Deleting a Note

1. **Find** the "Quick Reminder" note
2. **Click** Delete button
3. **Confirm** deletion

### Expected Results ✅

- Note disappears from list
- No errors
- Total notes count decreases

---

## Step 9: Test Search (Notes)

### 9.1 Search Notes by Title

1. Go to **Notes** page
2. **Find** search box
3. **Type**: `Meeting`

### Expected Results ✅

- Only notes with "Meeting" in title or content appear
- Other notes are hidden

### 9.2 Search Notes by Content

1. **Type**: `Project`

### Expected Results ✅

- All notes containing "Project" anywhere appear
- Search works for both title and content

---

## Step 10: Test AI Insights on Dashboard

### Goal: See how AI analyzes your overall productivity

1. **Create several tasks** with different statuses:
   - 2 pending tasks
   - 2 in-progress tasks
   - 3 completed tasks
   - 1 overdue task (past due date)

2. **Navigate** to Dashboard

3. **Find** the AI Insights section

### Expected Results ✅

You should see insights like:
- "You have 2 pending tasks and 2 in progress."
- "Great job! You've completed 3 tasks."
- "Warning: 1 tasks are overdue and need attention."
- "Focus on your X high-priority tasks today."

### What It Means

The AI is analyzing all your tasks and giving you:
- ✅ Task status summary
- ✅ Encouragement for completed tasks
- ⚠️ Warnings for overdue tasks
- 🎯 Focus suggestions for high-priority items

---

## Step 11: Test Navigation

### Goal: Make sure all pages are accessible

1. **Click** on Dashboard → You should see dashboard
2. **Click** on Tasks → You should see tasks list
3. **Click** on Notes → You should see notes list
4. **Click** on your name/profile → Might show profile options
5. **Click** on Logout → You should be logged out

### Expected Results ✅

- All navigation links work
- No broken pages
- No console errors

---

## Step 12: Test Edge Cases

### 12.1 Test Empty States

1. **Delete all tasks**
2. **Check** Tasks page

### Expected Results ✅

- Should show "No tasks found" or similar message
- Should have a button to create first task
- No errors or broken UI

### 12.2 Test Long Text

1. **Create a task** with very long title (150+ characters)
2. **Create a note** with very long content (1000+ words)

### Expected Results ✅

- Text should wrap properly
- No overflow or broken layout
- AI summary should handle long content

### 12.3 Test Special Characters

1. **Create a task** with title: `Test & Special <Characters> "Quotes"`
2. **Create a note** with content including: `@ # $ % & * < >`

### Expected Results ✅

- Special characters display correctly
- No errors
- No HTML injection issues

### 12.4 Test Multiple Users

1. **Logout**
2. **Register** a new user: `user2@example.com`
3. **Create some tasks** for this user
4. **Logout**
5. **Login** back as first user: `test@example.com`

### Expected Results ✅

- Each user sees **only their own** tasks and notes
- No data mixing between users
- Complete data isolation

---

## Step 13: Test Error Handling

### 13.1 Test With Server Stopped

1. **Stop the backend server** (Ctrl+C in server terminal)
2. **Try to create a task** in the frontend

### Expected Results ✅

- Should show error message like "Unable to connect to server"
- App shouldn't crash
- Error should be user-friendly

### 13.2 Test Invalid Inputs

1. **Start server again**
2. **Try to create a task** with:
   - Empty title (leave it blank)
   - Click Save

### Expected Results ✅

- Should show validation error: "Title is required"
- Form shouldn't submit
- Red error message or highlight on field

---

## Step 14: Check Console for Errors

### Browser Console

1. **Press F12** (or right-click → Inspect)
2. **Go to Console tab**
3. **Check** for errors (red text)

### Expected Results ✅

- No red errors
- Only info messages or warnings (yellow) are okay
- If errors exist, note them down for fixing

### Server Console

1. **Check** the backend terminal
2. **Look** for any errors or warnings

### Expected Results ✅

- No error messages
- Only success messages like "Database connected"
- Request logs showing API calls

---

## Step 15: Test Responsive Design (Optional)

### Goal: Check if app works on different screen sizes

1. **Press F12** (Developer Tools)
2. **Click** device toggle icon (phone/tablet icon)
3. **Select** different devices:
   - iPhone
   - iPad
   - Desktop

### Expected Results ✅

- App adjusts to different screen sizes
- No elements overflow
- Navigation works on mobile
- All buttons are clickable

---

## Testing Checklist

Use this checklist to track your testing:

### User Authentication
- [ ] Register new user
- [ ] Login with correct credentials
- [ ] Login with wrong password (should fail)
- [ ] Logout

### Tasks
- [ ] Create task (high priority)
- [ ] Create task (low priority)
- [ ] Create task (with due date today)
- [ ] View task details
- [ ] Edit task
- [ ] Mark task as completed
- [ ] Delete task
- [ ] Search tasks
- [ ] Filter by status
- [ ] Filter by priority

### AI Features (Tasks)
- [ ] View AI suggestion for new task
- [ ] AI recognizes urgent task (due today)
- [ ] AI recognizes overdue task

### Notes
- [ ] Create short note
- [ ] Create long note (test AI summary)
- [ ] View note details
- [ ] Edit note
- [ ] Delete note
- [ ] Search notes

### Dashboard
- [ ] View task statistics
- [ ] View recent notes
- [ ] View AI insights
- [ ] Statistics update when tasks change

### Navigation
- [ ] All menu links work
- [ ] Back button works
- [ ] Direct URL access works

### Error Handling
- [ ] Empty form validation
- [ ] Server down handling
- [ ] Invalid inputs handling

### Security
- [ ] Users see only their own data
- [ ] Cannot access tasks/notes without login
- [ ] Token expires properly

---

## Common Issues and Solutions

### Issue 1: "Cannot connect to server"

**Solution:**
1. Check if backend is running on port 5000
2. Check `server.js` - is the server started?
3. Check if MySQL is running
4. Check if database credentials are correct

### Issue 2: "Database connection failed"

**Solution:**
1. Check MySQL is running: `mysql -u root -p`
2. Check database exists: `SHOW DATABASES;`
3. Check user credentials in `server/config/database.js`
4. Verify password is correct: `AI@123`

### Issue 3: Tasks/Notes not showing

**Solution:**
1. Check browser console (F12) for errors
2. Check if you're logged in
3. Try refreshing the page
4. Check backend terminal for API errors

### Issue 4: AI features not working

**Solution:**
- **This is normal!** AI features use mock responses if no OpenAI API key
- Mock AI still provides useful suggestions
- To use real AI, add OpenAI API key to `.env` file

### Issue 5: Page is blank/white screen

**Solution:**
1. Check browser console (F12) for errors
2. Check if `npm start` completed successfully
3. Try clearing browser cache
4. Check if port 3000 is available

### Issue 6: Login redirects to login page again

**Solution:**
1. Check if token is being saved
2. Check browser console for auth errors
3. Check `AuthContext.js` for issues
4. Try clearing localStorage (F12 → Application → Local Storage → Clear)

---

## What Success Looks Like

After completing all tests, you should have:

✅ **Working user registration and login**
✅ **Functional task management** (create, read, update, delete)
✅ **Functional note management** (create, read, update, delete)
✅ **AI suggestions** for tasks (even if mock)
✅ **AI summaries** for notes (even if mock)
✅ **Dashboard showing** correct statistics
✅ **AI insights** on dashboard
✅ **Search and filters** working
✅ **No console errors**
✅ **Data isolation** between users
✅ **Responsive design** (looks good on different screens)

---

## Next Steps After Testing

If all tests pass:
1. ✅ **Application is working correctly**
2. 🎉 **You can start using it for real productivity**
3. 📝 **Consider adding more features**
4. 🚀 **Ready for deployment** (if needed)

If some tests fail:
1. 📝 **Note down which tests failed**
2. 🔍 **Check error messages carefully**
3. 🛠️ **Fix issues one by one**
4. ✅ **Re-run tests after fixes**

---

## Pro Tips for Testing

1. **Test in order** - Start from user registration, then login, then features
2. **Use browser DevTools** (F12) - Check console for errors
3. **Test with realistic data** - Use real-looking titles and content
4. **Test edge cases** - Empty inputs, very long text, special characters
5. **Test as different users** - Make sure data isolation works
6. **Keep both terminals open** - Backend and frontend must run together
7. **Check after each action** - Don't do 10 things then check, verify each step
8. **Take notes** - Write down anything unusual or broken

---

## Done! 🎉

You now have a complete understanding of how to test the SmartDesk application from start to finish. Happy testing!
