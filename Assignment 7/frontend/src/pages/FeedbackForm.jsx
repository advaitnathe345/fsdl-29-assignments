import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import StarRating from "../components/StarRating";
import { ArrowLeft, Send } from "lucide-react";

function FeedbackForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [studentName, setStudentName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/courses/${id}`);
        setCourse(data);
      } catch (err) {
        setCourse({ _id: id, title: "Offline Mock Course" });
      }
    };
    fetchCourse();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      setMessage("Please provide a rating.");
      return;
    }
    
    setSubmitting(true);
    try {
      await axios.post("http://localhost:5000/api/feedback", {
        course: id,
        rating,
        comment,
        studentName
      });
      navigate("/dashboard");
    } catch (err) {
      setMessage("Backend not connected. Mock success!");
      setTimeout(() => navigate("/dashboard"), 1500);
    } finally {
      setSubmitting(false);
    }
  };

  if (!course) return <div style={{ textAlign: 'center', marginTop: '3rem' }}>Loading...</div>;

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <button 
        onClick={() => navigate(-1)} 
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginBottom: '1.5rem', fontSize: '1rem' }}
      >
        <ArrowLeft size={16} /> Back
      </button>

      <div className="glass-panel animate-fade-in" style={{ padding: '2rem' }}>
        <h2>Review: {course.title}</h2>
        {message && <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', borderRadius: '8px', marginBottom: '1rem' }}>{message}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Your Name (Optional)</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Anonymous"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Rating</label>
            <div style={{ padding: '0.5rem 0' }}>
              <StarRating rating={rating} setRating={setRating} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Feedback</label>
            <textarea 
              className="form-control" 
              rows="4" 
              placeholder="What did you think about the course content, instructor, etc.?"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={submitting}>
            {submitting ? "Submitting..." : <><Send size={16} /> Submit Review</>}
          </button>
        </form>
      </div>
    </div>
  );
}

export default FeedbackForm;
