# Quick Start Guide

## Backend Setup (5 minutes)

1. **Prerequisites Check**
   ```bash
   java -version  # Should be 17+
   mvn -version   # Should be 3.6+
   psql --version # PostgreSQL should be running
   ```

2. **Create Database**
   ```bash
   psql -U postgres
   CREATE DATABASE internship_db;
   \q
   ```

3. **Update Configuration**
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.password=your_postgres_password
   jwt.secret=your-256-bit-secret-key-here
   ```

4. **Run Backend**
   ```bash
   mvn spring-boot:run
   ```
   ✅ Backend running on http://localhost:8080

## Frontend Setup (3 minutes)

1. **Install Dependencies**
   ```bash
   cd frontend
   npm install
   ```

2. **Start Frontend**
   ```bash
   npm start
   ```
   ✅ Frontend running on http://localhost:3000

## Quick Test

1. Go to http://localhost:3000
2. Register: `test@example.com` / `password123`
3. Login with same credentials
4. Create a task: "My First Task"
5. Mark it as complete
6. Logout

## What You've Built

| Feature | Status |
|---------|--------|
| User Authentication (JWT) | ✅ |
| User Registration | ✅ |
| Role-Based Access (Admin/User) | ✅ |
| User Management APIs | ✅ |
| Task CRUD Operations | ✅ |
| Task Assignment to Users | ✅ |
| Admin Panel | ✅ |
| Responsive UI | ✅ |
| Database Persistence | ✅ |
| Error Handling | ✅ |

## Endpoints Summary

**Auth**: POST /api/auth/login, POST /api/auth/register
**Users**: GET/PUT/DELETE /api/users/{id}, GET /api/users (admin)
**Tasks**: POST/GET/PUT/DELETE /api/tasks, GET /api/tasks/my-tasks

## Key Technologies

- **Backend**: Java 17, Spring Boot 3.2, PostgreSQL, JWT, Spring Security
- **Frontend**: React 18, React Router, Axios, CSS3
- **Database**: PostgreSQL with JPA/Hibernate ORM

Enjoy your internship assignment! 🚀
