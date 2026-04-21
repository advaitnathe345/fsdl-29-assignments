# Student Feedback Review System

A full-stack web application designed for students to submit course feedback and for administrators to view aggregated reviews. The project features a responsive React frontend and a Node.js/Express backend connected to MongoDB.

## Features

- **Course Listing:** View available courses with their average rating and total review counts.
- **Feedback Submission:** An interactive 5-star rating system with a text area for comprehensive feedback.
- **Dynamic Dashboard:** Admins/Teachers can select specific courses to view all submitted student reviews.
- **Premium Design:** Features a custom, handcrafted glassmorphism aesthetic using Vanilla CSS, complete with smooth animations and a rich color palette.
- **Offline Mock Support:** The frontend gracefully falls back to displaying mock data if the backend server or MongoDB database is offline.

## Tech Stack

- **Frontend:** React.js (Vite), React Router DOM, Axios, Lucide React (Icons), Vanilla CSS
- **Backend:** Node.js, Express.js, Mongoose (MongoDB ODM)
- **Database:** MongoDB

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- MongoDB running locally on `localhost:27017` (Optional: The UI provides offline mock data if the DB is unavailable).

### Installation & Setup

1. **Clone the repository and navigate to the project directory:**
   ```bash
   cd "Assignment 7"
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```
   *Optional:* If you have MongoDB running locally, you can seed the database with mock courses:
   ```bash
   npm run seed
   ```

3. **Frontend Setup:**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

You will need to run the frontend and backend servers concurrently. Open two separate terminal windows:

**Terminal 1 (Backend API):**
```bash
cd backend
npm run dev
```
*The server will run on http://localhost:5000*

**Terminal 2 (Frontend App):**
```bash
cd frontend
npm run dev
```
*The React app will typically be available at http://localhost:5173*

## API Endpoints

- `GET /api/courses`: Fetch all courses.
- `GET /api/courses/:id`: Fetch a specific course by ID.
- `GET /api/feedback/course/:courseId`: Fetch all feedback associated with a specific course.
- `POST /api/feedback`: Submit a new piece of feedback. 
  - Body: `{ course: String, studentName: String, rating: Number, comment: String }`

## Project Structure

- `backend/`: Express.js API server
  - `models/`: Mongoose schemas (`Course.js`, `Feedback.js`)
  - `routes/`: API endpoint definitions (`courseRoutes.js`, `feedbackRoutes.js`)
  - `config/`: Database connection setup
  - `data/`: Mock data and seeding script
- `frontend/`: React.js Application
  - `src/components/`: Reusable UI elements (`CourseCard`, `StarRating`)
  - `src/pages/`: Main application views (`Home`, `Dashboard`, `FeedbackForm`)
  - `src/index.css`: Global custom styles and theming tokens
