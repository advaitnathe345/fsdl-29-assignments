import mongoose from "mongoose";

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Please add a course title"],
  },
  description: {
    type: String,
    required: [true, "Please add a course description"],
  },
  instructor: {
    type: String,
    required: [true, "Please add an instructor name"],
  },
  averageRating: {
    type: Number,
    default: 0,
  },
  totalReviews: {
    type: Number,
    default: 0,
  }
}, {
  timestamps: true,
});

const Course = mongoose.model("Course", courseSchema);

export default Course;
