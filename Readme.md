# Full Stack Assignment – Course List & Enrollment

This is a complete full-stack project built for the Fresher Full-Stack Assignment.

The app displays a list of courses and allows users to enroll in any course.
The frontend is built using React, and the backend is built using Node.js + Express.
The database uses an in-memory JavaScript array.

---

## Tech Stack

### Frontend:
- React
- Hooks (useState, useEffect)
- Fetch API
- Simple CSS styling

### Backend:
- Node.js
- Express.js
- CORS enabled
- In-memory database (no SQL)

---

## How to Run the Project

### 1. Run Backend

cd backend
npm install
npm start

Backend will run on: http://localhost:5000/


Test endpoints:
- `GET http://localhost:5000/courses`
- `POST http://localhost:5000/courses/:id/enroll`

---

### 2. Run Frontend
cd frontend
npm install
npm start

Frontend will run on: http://localhost:3000/


---

## API Endpoints

### GET /courses
Returns all courses.

### POST /courses/:id/enroll  
Marks the selected course as enrolled.

---

## Screenshots
(Add your screenshots inside the `/screenshots` folder)

---

## Project Structure
Full-Stack-Assignment/
backend/
server.js
package.json
frontend/
src/App.js
src/App.css
package.json
screenshots/
README.md




---

## Features
- Shows list of courses
- Enroll button updates backend
- UI automatically refreshes after enrollment
- Fully working frontend-backend integration

---

## Conclusion
This project demonstrates end-to-end full-stack development using React, Node.js, Express, and REST APIs.

