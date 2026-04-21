import { useState, useEffect } from "react";
import axios from "axios";
import StarRating from "../components/StarRating";

function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/courses");
        setCourses(data);
      } catch (err) {
        setCourses([
          { _id: "1", title: "Introduction to React", averageRating: 4.5, totalReviews: 2 },
          { _id: "2", title: "Advanced Node.js", averageRating: 0, totalReviews: 0 }
        ]);
      }
    };
    fetchCourses();
  }, []);

  useEffect(() => {
    if (selectedCourse) {
      setLoading(true);
      const fetchFeedback = async () => {
        try {
          const { data } = await axios.get(`http://localhost:5000/api/feedback/course/${selectedCourse}`);
          setFeedbacks(data);
        } catch (err) {
          if (selectedCourse === "1") {
            setFeedbacks([
              { _id: "f1", studentName: "Alice", rating: 5, comment: "Great course, very helpful!", createdAt: new Date().toISOString() },
              { _id: "f2", studentName: "Anonymous", rating: 4, comment: "Good pacing but needs more exercises.", createdAt: new Date().toISOString() }
            ]);
          } else {
            setFeedbacks([]);
          }
        } finally {
          setLoading(false);
        }
      };
      fetchFeedback();
    }
  }, [selectedCourse]);

  return (
    <div className="grid" style={{ gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
      <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
        <h3 style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--surface-border)' }}>Courses</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {courses.map(course => (
            <button
              key={course._id}
              onClick={() => setSelectedCourse(course._id)}
              style={{
                padding: '1rem',
                background: selectedCourse === course._id ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                border: '1px solid',
                borderColor: selectedCourse === course._id ? 'var(--primary)' : 'var(--surface-border)',
                borderRadius: '8px',
                color: 'var(--text-main)',
                textAlign: 'left',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
            >
              <div style={{ fontWeight: '600' }}>{course.title}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                <StarRating rating={Math.round(course.averageRating)} readOnly /> 
                ({course.totalReviews})
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '1.5rem' }}>
        <h2 style={{ marginBottom: '1.5rem' }}>Student Feedback</h2>
        
        {!selectedCourse ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            Select a course from the sidebar to view its feedback.
          </div>
        ) : loading ? (
          <div style={{ textAlign: 'center', padding: '3rem' }}>Loading feedback...</div>
        ) : feedbacks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            No feedback yet for this course.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {feedbacks.map(fb => (
              <div key={fb._id} style={{ background: 'rgba(15, 23, 42, 0.4)', padding: '1.5rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <div style={{ fontWeight: '500' }}>{fb.studentName}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {new Date(fb.createdAt).toLocaleDateString()}
                  </div>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <StarRating rating={fb.rating} readOnly />
                </div>
                <p style={{ color: 'var(--text-main)', lineHeight: '1.6' }}>"{fb.comment}"</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
