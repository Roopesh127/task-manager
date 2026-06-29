# Task Management System - React.js

A Task Management System built with React.js featuring authentication, role-based access control, CRUD operations, search, filters, and dark mode.

## Login Credentials

| Role  | Email               | Password  |
|-------|---------------------|-----------|
| Admin | admin@example.com   | Admin@123 |
| User  | user@example.com    | User@123  |

---

## Features

- Login system with error handling and session persistence
- Role-based access (Admin / User)
- Create, Read, Update, Delete tasks
- Search tasks by name in real time
- Filter by status and priority
- Dashboard statistics (total, completed, pending, high priority)
- Form validation with duplicate name prevention
- Dark mode toggle
- Fully responsive design
- Data persisted via localStorage

---

## Role Permissions

| Action          | Admin | User |
|-----------------|-------|------|
| View tasks      | Yes   | Yes  |
| Create task     | Yes   | No   |
| Edit task       | Yes   | No   |
| Delete task     | Yes   | No   |
| Update status   | Yes   | Yes  |

---

## Folder Structure

```
src/
├── components/
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Navbar.jsx
│   ├── TaskForm.jsx
│   ├── TaskList.jsx
│   ├── TaskItem.jsx
│   ├── SearchBar.jsx
│   ├── Filter.jsx
│   └── StatsCards.jsx
├── context/
│   └── AuthContext.js
├── data/
│   └── users.js
└── App.jsx
```

---

## Getting Started

### Prerequisites

- Node.js >= 16
- npm or yarn

### Installation

```bash
git clone https://github.com/your-username/task-management-system.git
cd task-management-system
npm install
npm start
```

App runs at `http://localhost:3000`

---

## Tech Stack

- React 18
- React Router v6
- React Hooks (useState, useEffect, useMemo, useContext)
- Context API
- localStorage
- CSS Variables

---

## Form Validation

- Task name is required
- Description is required
- Priority is required
- Duplicate task names are not allowed

---

## Bonus Features Implemented

- localStorage for auth and task persistence
- Dark mode
- Delete confirmation dialog
- Context API for auth management