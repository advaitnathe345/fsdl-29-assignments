import { Link } from "react-router-dom";
import { Star, MessageSquare } from "lucide-react";

function CourseCard({ course }) {
  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-main)' }}>{course.title}</h3>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', flexGrow: 1 }}>
        {course.description}
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <Star size={16} fill={course.averageRating > 0 ? "gold" : "none"} color={course.averageRating > 0 ? "gold" : "currentColor"} />
          {course.averageRating > 0 ? course.averageRating.toFixed(1) : "New"}
        </span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <MessageSquare size={16} />
          {course.totalReviews} Reviews
        </span>
      </div>

      <Link to={`/feedback/${course._id}`} className="btn btn-primary" style={{ width: '100%', textDecoration: 'none' }}>
        Leave Feedback
      </Link>
    </div>
  );
}

export default CourseCard;
