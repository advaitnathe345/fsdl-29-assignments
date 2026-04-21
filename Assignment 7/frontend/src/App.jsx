import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { GraduationCap, LayoutDashboard } from "lucide-react";
import Home from "./pages/Home";
import FeedbackForm from "./pages/FeedbackForm";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <nav className="navbar glass-panel">
          <Link to="/" className="nav-brand">
            <GraduationCap className="icon" />
            EduFeed
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">Courses</Link>
            <Link to="/dashboard" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <LayoutDashboard size={18} />
              Dashboard
            </Link>
          </div>
        </nav>

        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/feedback/:id" element={<FeedbackForm />} />
            <Route path="/dashboard" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
