import { Link, useNavigate, useLocation } from 'react-router-dom';
import EcoLogo from './EcoLogo';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const goSec = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 300);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav>
      <div className="logo" onClick={() => navigate('/')}>
        <EcoLogo size={32} />
      </div>
      <ul className="nav-links">
        <li><a onClick={() => goSec('how')}>How It Works</a></li>
        <li><a onClick={() => goSec('cats')}>Accepted E-Waste</a></li>
        <li><a onClick={() => goSec('about')}>About</a></li>
        <li><Link to="/user" className="ncta">Schedule Pickup</Link></li>
      </ul>
    </nav>
  );
}
