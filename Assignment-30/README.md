# Assignment-30: Event Registration

## Objective

Develop a full-stack event registration system using Express.js and MongoDB for managing event registrations and participant data.

## Problem Statement

Event management platforms need:
- Participant registration
- Event data storage
- Registration tracking
- Attendee management
- Database persistence

## Technologies Used

- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Frontend**: HTML5, CSS3, JavaScript
- **API**: RESTful endpoints
- **Middleware**: express.json, express.static

## Folder Structure

```
Assignment-30/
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

- ✅ Event registration form
- ✅ Participant data storage
- ✅ Registration management
- ✅ Attendee list tracking
- ✅ MongoDB persistence
- ✅ RESTful API
- ✅ Frontend dashboard

## Files Included

| File | Purpose |
|------|---------|
| `server.js` | Express server and routes |
| `package.json` | Dependencies |
| `public/index.html` | Registration interface |
| `public/script.js` | Frontend logic |
| `public/style.css` | Styling |

## Setup Instructions

1. Install MongoDB locally
2. Navigate to `source-code/`
3. Run `npm install`
4. Run `npm start` or `node server.js`
5. Open `http://localhost:3000`

## Expected Output

- Event registration form
- Register participants
- View registered attendees
- Manage registrations
- Database storage
- Confirmation messages

## Learning Outcomes

- Express.js server setup
- MongoDB operations
- Form data handling
- RESTful API design
- Full-stack development
- Participant management
- Event data modeling

## API Endpoints

- `POST /api/registrations` - Register participant
- `GET /api/registrations` - Get all registrations
- `DELETE /api/registrations/:id` - Cancel registration
- `PUT /api/registrations/:id` - Update registration

---

**Assignment Type**: Full-Stack Backend Application  
**Difficulty Level**: Advanced  
**Time Estimate**: 120-150 minutes
