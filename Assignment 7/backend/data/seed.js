import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "../models/Course.js";
import Feedback from "../models/Feedback.js";
import connectDB from "../config/db.js";

dotenv.config();

connectDB();

const mockCourses = [
  {
    title: "Introduction to React",
    description: "Learn the fundamentals of React.js, hooks, and component-based architecture.",
    instructor: "John Doe",
  },
  {
    title: "Advanced Node.js",
    description: "Deep dive into Node.js, Express, and building scalable backend APIs.",
    instructor: "Jane Smith",
  },
  {
    title: "Database Design with MongoDB",
    description: "Master NoSQL database design, indexing, and aggregation with MongoDB.",
    instructor: "Alan Turing",
  },
  {
    title: "UI/UX Design for Developers",
    description: "Learn how to design beautiful, user-friendly interfaces.",
    instructor: "Ada Lovelace",
  }
];

const importData = async () => {
  try {
    await Course.deleteMany();
    await Feedback.deleteMany();

    await Course.insertMany(mockCourses);

    console.log("Data Imported!");
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
