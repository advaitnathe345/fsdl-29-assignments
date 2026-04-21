import { useState, useEffect } from "react";
import axios from "axios";
import CourseCard from "../components/CourseCard";
import { Loader2 } from "lucide-react";

function Home() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/api/courses");
        setCourses(data);
        setLoading(false);
      } catch (err) {
        // Fallback for demo when backend is offline
        setCourses([
          { _id: "1", title: "Introduction to React", description: "Learn fundamentals of React.", averageRating: 4.5, totalReviews: 2 },
          { _id: "2", title: "Advanced Node.js", description: "Deep dive into Express and APIs.", averageRating: 0, totalReviews: 0 }
        ]);
        setError("Warning: Backend not connected. Displaying offline mock data.");
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '4rem', color: 'var(--primary)' }}>
        <Loader2 className="icon animate-spin" size={32} style={{ animation: 'spin 1s linear infinite' }} />
      </div>
    );
  }

  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 className="animate-fade-in">Select a Course to Review</h1>
        <p style={{ color: 'var(--text-muted)' }}>Share your feedback to help improve the curriculum.</p>
        {error && <div style={{ color: 'var(--danger)', marginTop: '1rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>{error}</div>}
      </div>

      <div className="grid md:grid-cols-2 md:grid-cols-3">
        {courses.map(course => (
          <CourseCard key={course._id} course={course} />
        ))}
      </div>
      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default Home;
