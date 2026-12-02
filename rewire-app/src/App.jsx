import { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
  Link,
} from 'react-router-dom';
import EcoLogo from './components/EcoLogo';
import Home from './pages/Home';
import Login from './pages/Login';
import User from './pages/User';
import Recycler from './pages/Recycler';
import Checkout from './pages/Checkout';

function AppContent() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const isAuthenticated = !!localStorage.getItem('rewireToken');

  const handleLogout = () => {
    localStorage.clear();
    setMobileMenuOpen(false);
    navigate('/');
  };

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 250);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="app-container">
      <nav aria-label="Primary Navigation">
        <Link to="/" className="logo" onClick={() => setMobileMenuOpen(false)}>
          <EcoLogo size={32} />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {mobileMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            )}
          </svg>
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <button type="button" className="nav-link-btn" onClick={() => scrollToSection('how')}>
            How It Works
          </button>
          <button type="button" className="nav-link-btn" onClick={() => scrollToSection('cats')}>
            Accepted E-Waste
          </button>
          <button type="button" className="nav-link-btn" onClick={() => scrollToSection('about')}>
            About
          </button>
          <Link to="/user" onClick={() => setMobileMenuOpen(false)}>
            Schedule Pickup
          </Link>
          <Link to="/recycler" onClick={() => setMobileMenuOpen(false)}>
            Partner Portal
          </Link>
          {isAuthenticated ? (
            <button type="button" onClick={handleLogout} className="btn btn-outline btn-sm">
              Logout
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsLoginOpen(true);
              }}
              className="btn btn-teal btn-sm"
            >
              Login
            </button>
          )}
        </div>
      </nav>

      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home openLogin={() => setIsLoginOpen(true)} />} />
          <Route path="/user" element={<User />} />
          <Route path="/recycler" element={<Recycler />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>

      {isLoginOpen && <Login onClose={() => setIsLoginOpen(false)} />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
