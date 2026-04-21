# Used Vehicle E-commerce Portal (AutoTrader)

This project is a full-stack web application designed for listing and viewing used vehicles (cars, bikes, and others). It consists of a Node.js/Express backend that connects to a MongoDB database, and a plain HTML/CSS/JavaScript frontend.

## Project Structure

```
Assignment 6/
├── backend/            # Server-side code (Node.js/Express)
│   ├── models/         # Mongoose schemas
│   │   └── Vehicle.js  # Vehicle model definition
│   ├── routes/         # Express API routes
│   │   └── vehicles.js # Routes for GET and POST vehicles
│   ├── package.json    # Backend dependencies
│   └── server.js       # Main entry point for the backend
├── frontend/           # Client-side code
│   ├── index.html      # Main HTML layout
│   ├── style.css       # CSS styling
│   └── app.js          # Client-side logic for API requests and DOM manipulation
└── README.md           # Project documentation
```

## Prerequisites

- **Node.js**: Ensure Node.js is installed on your machine.
- **MongoDB**: This application requires a MongoDB database. By default, it connects to a local MongoDB instance (`mongodb://127.0.0.1:27017/used_vehicles`). You must have MongoDB Community Server installed and running.

## Setup Instructions

### 1. Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Start the backend server:
   ```bash
   node server.js
   ```
   *The server should start running on `http://localhost:5000` and confirm a connection to MongoDB.*

### 2. Frontend Setup

The frontend is a static site and does not require a build step.
1. Simply open the `frontend/index.html` file in your preferred web browser. You can do this by double-clicking the file or using a local server extension like Live Server in VS Code.

## Usage

- **List a Vehicle**: Use the form on the left side of the page to add a new vehicle to the database. You must provide the type, make, model, year, and price. An optional image URL and description can also be added.
- **View Vehicles**: Added vehicles will appear in the grid on the right side of the page. The frontend dynamically fetches these from the backend API.

## Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript.
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB, Mongoose (ODM).
- **Other**: CORS for cross-origin requests.
