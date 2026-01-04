# Internship Backend API & Frontend

A complete full-stack application built with Java Spring Boot backend and React frontend, featuring user authentication, role-based access control, and task management.

## Project Structure

```
.
├── src/main/java/com/internship/
│   ├── BackendApiApplication.java          # Main Spring Boot application
│   ├── config/
│   │   ├── SecurityConfig.java             # Spring Security configuration
│   │   └── CorsConfig.java                 # CORS configuration
│   ├── controller/
│   │   ├── AuthController.java             # Authentication endpoints
│   │   ├── UserController.java             # User management endpoints
│   │   └── TaskController.java             # Task management endpoints
│   ├── model/
│   │   ├── User.java                       # User entity
│   │   ├── Task.java                       # Task entity
│   │   └── Role.java                       # Role enum
│   ├── service/
│   │   ├── AuthService.java                # Authentication service
│   │   ├── UserService.java                # User business logic
│   │   └── TaskService.java                # Task business logic
│   ├── repository/
│   │   ├── UserRepository.java             # User data access
│   │   └── TaskRepository.java             # Task data access
│   ├── dto/
│   │   ├── AuthRequest.java                # Login/Register request
│   │   ├── AuthResponse.java               # Login response
│   │   ├── UserDTO.java                    # User data transfer object
│   │   ├── TaskDTO.java                    # Task data transfer object
│   │   └── ...                             # Other DTOs
│   └── security/
│       ├── JwtTokenProvider.java           # JWT token generation and validation
│       ├── UserPrincipal.java              # User principal for Spring Security
│       ├── CustomUserDetailsService.java   # Custom user details service
│       ├── JwtAuthenticationFilter.java    # JWT authentication filter
│       └── JwtAuthenticationEntryPoint.java# JWT error handler
└── frontend/
    ├── src/
    │   ├── pages/
    │   │   ├── LoginPage.tsx               # Login page
    │   │   ├── RegisterPage.tsx            # Registration page
    │   │   ├── DashboardPage.tsx           # User dashboard with tasks
    │   │   └── AdminPage.tsx               # Admin panel for user management
    │   ├── components/
    │   │   ├── PrivateRoute.tsx            # Protected route wrapper
    │   │   ├── TaskForm.tsx                # Task creation form
    │   │   ├── TaskList.tsx                # Task list display
    │   │   └── TaskItem.tsx                # Individual task component
    │   ├── context/
    │   │   └── AuthContext.tsx             # Global authentication context
    │   ├── styles/
    │   │   ├── auth.css                    # Authentication pages styling
    │   │   ├── dashboard.css               # Dashboard styling
    │   │   └── admin.css                   # Admin panel styling
    │   ├── App.tsx                         # Main App component
    │   └── index.tsx                       # React entry point
    └── package.json                        # Frontend dependencies
```

## Features

### Backend (Java Spring Boot)

- **User Authentication**: JWT-based token authentication
- **User Management**: Register, login, view profile, update user info
- **Role-Based Access Control (RBAC)**: Two roles - USER and ADMIN
- **Admin Functions**: View all users, assign roles, delete users
- **Task Management**: Create, read, update, delete tasks
- **Database**: PostgreSQL with JPA/Hibernate
- **Security**: Spring Security with JWT tokens, password hashing with BCrypt
- **API Documentation**: RESTful endpoints with proper HTTP status codes

### Frontend (React)

- **Authentication Pages**: Login and registration with form validation
- **User Dashboard**: Create, manage, and track tasks
- **Task Management**: Create tasks, mark as complete, edit, and delete
- **Admin Panel**: Manage users and assign roles
- **Protected Routes**: Role-based route protection
- **Token Storage**: JWT token stored in localStorage for persistent sessions
- **Responsive Design**: Mobile-friendly UI with CSS styling

## Setup Instructions

### Backend Setup

#### Prerequisites
- Java 17 or higher
- Maven 3.6+
- PostgreSQL 12+

#### Steps

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Configure PostgreSQL Database**
   - Create a new database:
     ```sql
     CREATE DATABASE internship_db;
     ```
   - Update `src/main/resources/application.properties`:
     ```properties
     spring.datasource.url=jdbc:postgresql://localhost:5432/internship_db
     spring.datasource.username=postgres
     spring.datasource.password=your_password
     ```

3. **Update JWT Secret** (Important for production!)
   - Edit `src/main/resources/application.properties`:
     ```properties
     jwt.secret=your-secret-key-change-this-in-production-make-it-at-least-256-bits
     ```

4. **Build the project**
   ```bash
   mvn clean install
   ```

5. **Run the application**
   ```bash
   mvn spring-boot:run
   ```

   The backend will start on `http://localhost:8080`

### Frontend Setup

#### Prerequisites
- Node.js 16+ and npm

#### Steps

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

   The frontend will open on `http://localhost:3000`

## API Endpoints

### Authentication

- **POST** `/api/auth/register` - Register a new user
  ```json
  {
    "email": "user@example.com",
    "password": "password123",
    "firstName": "John",
    "lastName": "Doe"
  }
  ```

- **POST** `/api/auth/login` - Login user
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

### Users

- **GET** `/api/users` - Get all users (Admin only)
- **GET** `/api/users/{id}` - Get user by ID
- **PUT** `/api/users/{id}` - Update user info
- **PUT** `/api/users/{id}/role` - Update user role (Admin only)
  ```json
  {
    "role": "ADMIN"
  }
  ```
- **DELETE** `/api/users/{id}` - Delete user (Admin only)

### Tasks

- **POST** `/api/tasks` - Create a task (Authenticated)
  ```json
  {
    "title": "Task title",
    "description": "Task description"
  }
  ```

- **GET** `/api/tasks/my-tasks` - Get current user's tasks
- **GET** `/api/tasks` - Get all tasks (Admin only)
- **GET** `/api/tasks/{id}` - Get task by ID
- **PUT** `/api/tasks/{id}` - Update task
  ```json
  {
    "title": "Updated title",
    "description": "Updated description",
    "completed": true
  }
  ```
- **DELETE** `/api/tasks/{id}` - Delete task

## Testing the Application

1. **Register a new user**
   - Go to `http://localhost:3000`
   - Click "Register here"
   - Fill in the registration form
   - Click "Register"

2. **Login**
   - Use the credentials from registration
   - You'll be redirected to the dashboard

3. **Create a task**
   - On the dashboard, fill in the task form
   - Click "Create Task"

4. **Manage tasks**
   - Check the checkbox to mark tasks as complete
   - Click "Edit" to update task details
   - Click "Delete" to remove a task

5. **Test admin features**
   - Create another user account
   - Login as the first user
   - Go to the admin panel (if you're an admin)
   - Change the second user's role to ADMIN
   - Login with the second user to see admin features

## Security Features

1. **Password Encryption**: Passwords are hashed using BCrypt
2. **JWT Tokens**: Stateless authentication with JWT tokens
3. **CORS**: Configured to allow requests from localhost:3000
4. **Role-Based Access**: @PreAuthorize annotations for endpoint protection
5. **Token Validation**: Tokens are validated on every request

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Tasks Table
```sql
CREATE TABLE tasks (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE,
  user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Environment Variables

### Backend (application.properties)
- `spring.datasource.url` - PostgreSQL database URL
- `spring.datasource.username` - Database username
- `spring.datasource.password` - Database password
- `jwt.secret` - JWT secret key
- `jwt.expiration` - Token expiration time in milliseconds

### Frontend (.env)
- API endpoints are hardcoded to `http://localhost:8080` in development

## Troubleshooting

### Database Connection Issues
- Ensure PostgreSQL is running
- Check database name, username, and password in application.properties
- Create the database if it doesn't exist

### Frontend can't connect to backend
- Ensure backend is running on port 8080
- Check CORS configuration in `CorsConfig.java`
- Verify browser console for CORS errors

### JWT Token Errors
- Clear browser localStorage: `localStorage.clear()`
- Ensure JWT secret is properly configured
- Check token expiration time

## Submitting Your Internship Assignment

Make sure to include:
1. ✅ Backend Spring Boot application with all APIs
2. ✅ React frontend with UI components
3. ✅ User authentication and authorization
4. ✅ Role-based access control
5. ✅ Task management CRUD operations
6. ✅ Database schema and configuration
7. ✅ This README with setup and testing instructions

## Notes

- This is a complete implementation of the internship assignment
- All required features are implemented
- The code follows best practices for security and architecture
- Feel free to customize styling and add additional features

Good luck with your internship assignment!
