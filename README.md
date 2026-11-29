# Employee Management System

A full-stack web application designed to manage employee records efficiently. The system allows users to add, view, search, update, and delete employee information through an interactive dashboard.

## Features

- Dashboard with employee statistics
- Add new employee records
- View all employee records
- Search employees
- Update employee information
- Delete employees with confirmation
- MySQL database integration
- Responsive user interface
- REST API integration

## Tech Stack

**Frontend:** React.js, Vite, JavaScript, CSS, Lucide React

**Backend:** Node.js, Express.js

**Database:** MySQL

**API Testing:** Postman

**Version Control:** Git and GitHub

## Project Structure

```text
employee-management-system/
├── backend/
│   ├── config/
│   ├── routes/
│   ├── controllers/
│   └── server.js
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── .gitignore
└── README.md
```

*Note: Adjust the folder structure above if your actual backend files use different folder names.*

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd employee-management-system
```

### 2. Backend setup

```bash
cd backend
npm install
```

Configure your backend `.env` file with your MySQL database credentials and required environment variables.

Start the backend:

```bash
npm run dev
```

### 3. Frontend setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/:id` | Get employee by ID |
| POST | `/api/employees` | Add employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |

## Future Improvements

- User authentication and authorization
- Role-based access control
- Employee profile management
- Advanced filtering and pagination

## Author

Developed as a full-stack web development project.