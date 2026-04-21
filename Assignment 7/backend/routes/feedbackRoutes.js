import express from "express";
import Feedback from "../models/Feedback.js";

const router = express.Router();

// @route   GET /api/feedback/course/:courseId
// @desc    Get feedback for a specific course
// @access  Public
router.get("/course/:courseId", async (req, res) => {
  try {
    const feedback = await Feedback.find({ course: req.params.courseId }).sort({ createdAt: -1 });
    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

// @route   POST /api/feedback
// @desc    Submit new feedback
// @access  Public
router.post("/", async (req, res) => {
  try {
    const { course, studentName, rating, comment } = req.body;

    const feedback = new Feedback({
      course,
      studentName: studentName || "Anonymous",
      rating,
      comment
    });

    const createdFeedback = await feedback.save();
    res.status(201).json(createdFeedback);
  } catch (error) {
    res.status(400).json({ message: "Invalid feedback data", error: error.message });
  }
});

export default router;
