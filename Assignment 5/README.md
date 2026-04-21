# Travel Agency Web Application

A full-stack, functional Travel Agency website created with Node.js, Express, and NoSQL. This project showcases dynamic server-side rendering, modern web design aesthetics, and a localized NoSQL database.

## 🚀 Features

- **Dynamic Server Rendering:** Uses Express.js and EJS templates to render pages dynamically.
- **NoSQL Database:** Implements `nedb-promises` (a lightweight, local file-based NoSQL database with MongoDB-compatible syntax) to store destinations and bookings without requiring a separate database server.
- **Modern UI/UX:** Built with premium glassmorphism aesthetics, responsive layouts, vibrant gradients, and micro-animations using pure CSS.
- **Functional Booking System:** Users can explore destinations, click "Book Now", and fill out a booking form that safely stores their reservation into the NoSQL data store.

## 🛠️ Technology Stack

- **Backend:** Node.js, Express.js
- **Database:** NeDB (NoSQL Document Store)
- **Frontend Template Engine:** EJS (Embedded JavaScript templates)
- **Styling:** Vanilla CSS (CSS3)

## 📁 Project Structure

```text
Assignment 5/
├── data/                  # Contains the NoSQL database files (auto-generated)
│   ├── bookings.db
│   └── destinations.db
├── public/                # Static assets
│   └── style.css          # Premium glassmorphism stylesheet
├── views/                 # EJS view templates
│   ├── book.ejs           # Booking form page
│   ├── index.ejs          # Home page with destinations
│   ├── layout.ejs         # Shared HTML layout structure
│   └── success.ejs        # Booking success confirmation page
├── package.json           # Node.js dependencies and scripts
└── server.js              # Main Express application server
```

## ⚙️ How to Run Locally

1. **Navigate to the project directory:**
   ```bash
   cd "Assignment 5"
   ```

2. **Install the dependencies:**
   Make sure you have Node.js installed, then run:
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   node server.js
   ```
   *(Alternatively, you can run `npm start`)*

4. **View the website:**
   Open your browser and navigate to:
   [http://localhost:3000](http://localhost:3000)

## 📝 Assignment Objective
Create a simple functional college website / travel agency website / insurance website using Node.js and Express using any NoSQL data set like MongoDB if required.

*(This project successfully implements the Travel Agency option using NeDB to fulfill the NoSQL requirement natively).*
