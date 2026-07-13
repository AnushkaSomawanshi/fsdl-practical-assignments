# Assignment-29: Student Record System

## Objective

Build a full-stack student record management system using Express.js backend and MongoDB database for CRUD operations.

## Problem Statement

Enterprise applications require backend functionality:
- Database operations (CRUD)
- RESTful API endpoints
- Data persistence
- Server-side validation
- Full-stack integration

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Frontend**: HTML5, CSS3, JavaScript
- **API**: RESTful architecture
- **Middleware**: express.json, express.static

## Folder Structure

```
Assignment-29/
├── source-code/
│   ├── server.js               # Express server
│   ├── package.json            # Dependencies
│   ├── public/
│   │   ├── index.html          # Frontend
│   │   ├── style.css
│   │   └── script.js
├── output-screenshots/
└── README.md
```

## Features

- ✅ Create student records
- ✅ Read/retrieve records
- ✅ Update existing records
- ✅ Delete records
- ✅ MongoDB integration
- ✅ RESTful API endpoints
- ✅ Frontend interface

## Files Included

| File | Purpose |
|------|---------|
| `server.js` | Express server and API routes |
| `package.json` | Project dependencies |
| `public/index.html` | Frontend interface |
| `public/script.js` | Frontend logic |
| `public/style.css` | Frontend styling |

## Setup Instructions

1. Install MongoDB and ensure it's running locally
2. Navigate to `source-code/` folder
3. Run `npm install` to install dependencies
4. Run `npm start` or `node server.js`
5. Open `http://localhost:3000` in browser

## Expected Output

- Frontend interface for student records
- Add new student functionality
- View all students
- Edit student information
- Delete student records
- Database persistence

## Learning Outcomes

- Express.js basics
- MongoDB integration
- RESTful API design
- CRUD operations
- Full-stack development
- Server-client communication
- Database schema design

## API Endpoints

- `POST /api/students` - Create student
- `GET /api/students` - Retrieve all students
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

---

**Assignment Type**: Full-Stack Backend Application  
**Difficulty Level**: Advanced  
**Time Estimate**: 120-150 minutes
