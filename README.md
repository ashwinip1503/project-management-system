# Project Management System

A simple **Project and Task Management System** built with the MERN stack.
It allows users to create projects, manage tasks inside projects, filter tasks, and sort tasks by due date.

---

## 🚀 Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose

### Frontend

* React
* Tailwind CSS
* Axios
* React Router

### Tools

* Postman for API testing

---

## ✨ Features

### Project Management

* Create Project
* View All Projects
* Get Project by ID
* Delete Project
* Pagination for project list

### Task Management

* Create Task inside a Project
* View Tasks of a Project
* Update Task
* Delete Task
* Filter Tasks by Status
* Filter Tasks by Priority
* Sort Tasks by Due Date

### UI Features

* Clean dashboard layout
* Modal forms for creating projects and tasks
* Status & Priority badges
* Loading states
* Responsive UI with Tailwind CSS

## ⚙️ Backend Setup

1. Navigate to backend folder

```
cd backend
```

2. Install dependencies

```
npm install
```

3. Create `.env` file

```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

4. Start backend server

```
npm run dev
```

Server will run at:

```
http://localhost:5000
```

---

## Environment Variables

Create a `.env` file inside the **backend** folder and add the following variables:

```
MONGO_URI=
PORT=
```

### Explanation

* **MONGO_URI** → Connection string for the MongoDB database
* **PORT** → Port where the backend server will run


## ⚙️ Frontend Setup

1. Navigate to frontend folder

```
cd frontend
```

2. Install dependencies

```
npm install
```

3. Start frontend

```
npm run dev
```

Frontend will run at:

```
http://localhost:5173
```

---

## 📡 API Endpoints

### Projects

| Method | Endpoint          | Description       |
| ------ | ----------------- | ----------------- |
| POST   | /api/projects     | Create project    |
| GET    | /api/projects     | Get all projects  |
| GET    | /api/projects/:id | Get project by ID |
| DELETE | /api/projects/:id | Delete project    |

### Tasks

| Method | Endpoint                       | Description |
| ------ | ------------------------------ | ----------- |
| POST   | /api/projects/:projectId/tasks | Create task |
| GET    | /api/projects/:projectId/tasks | Get tasks   |
| PUT    | /api/tasks/:id                 | Update task |
| DELETE | /api/tasks/:id                 | Delete task |

### Filters & Sorting

```
GET /api/projects/:projectId/tasks?status=todo
GET /api/projects/:projectId/tasks?priority=high
GET /api/projects/:projectId/tasks?sort=asc
```

---

## 🧪 API Testing

A Postman collection is included for testing all APIs.

Import the collection into Postman and run the requests.

---


## 📸 Screenshots

### Projects Page

![Projects Page](screenshots/projects-page.png)

### Create Project

![Create Project](screenshots/create-project.png)

### Tasks Page

![Tasks Page](screenshots/tasks-page.png)

### Add Task

![Add Task](screenshots/add-task.png)