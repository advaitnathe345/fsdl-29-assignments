import mongoose from "mongoose";

const feedbackSchema = new mongoose.Schema({
  course: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Course",
  },
  studentName: {
    type: String,
    default: "Anonymous",
  },
  rating: {
    type: Number,
    required: [true, "Please add a rating between 1 and 5"],
    min: 1,
    max: 5,
  },
  comment: {
    type: String,
    required: [true, "Please add a comment"],
  }
}, {
  timestamps: true,
});

// Update the course average rating and total reviews after saving new feedback
feedbackSchema.post('save', async function() {
  const Course = mongoose.model('Course');
  
  // Aggregate to calculate new average rating and total reviews
  const obj = await this.constructor.aggregate([
    {
      $match: { course: this.course }
    },
    {
      $group: {
        _id: '$course',
        averageRating: { $avg: '$rating' },
        totalReviews: { $sum: 1 }
      }
    }
  ]);

  if (obj.length > 0) {
    await Course.findByIdAndUpdate(this.course, {
      averageRating: Math.round(obj[0].averageRating * 10) / 10,
      totalReviews: obj[0].totalReviews
    });
  }
});

const Feedback = mongoose.model("Feedback", feedbackSchema);

export default Feedback;
