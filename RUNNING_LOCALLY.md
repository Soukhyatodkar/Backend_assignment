# Running the Project Locally

Since this is a full-stack application with a Java backend and React frontend, v0 cannot preview it directly in the browser. Here's how to run it:

## Quick Start (10 minutes)

### Terminal 1: Backend

```bash
# Navigate to backend
cd backend

# Make sure PostgreSQL is running on your machine

# Update database credentials in src/main/resources/application.properties
# Then run:
mvn spring-boot:run
```

Backend will start on: **http://localhost:8080**

### Terminal 2: Frontend

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Frontend will start on: **http://localhost:3000**

## That's it!

- Go to http://localhost:3000 in your browser
- Register a new account
- Start creating tasks!

## For Submission

Include all these files in your submission:

```
internship-assignment/
├── backend/
│   ├── src/
│   ├── pom.xml
│   ├── README.md
│   └── ...
├── frontend/
│   ├── src/
│   ├── package.json
│   └── ...
├── README.md
└── SETUP_GUIDE.md
```

## Verification Checklist

Before submitting, test these features:
- [ ] User can register
- [ ] User can login
- [ ] User can create tasks
- [ ] User can mark tasks as complete
- [ ] User can edit tasks
- [ ] User can delete tasks
- [ ] Admin can view all users
- [ ] Admin can change user roles
- [ ] Admin can delete users
- [ ] Logout works correctly
- [ ] Protected routes work (can't access admin page as regular user)

All features are implemented and ready for submission!
