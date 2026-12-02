import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login({ onClose }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleClose = () => {
    if (onClose) onClose();
    else navigate('/');
  };

  const handlePreviewRoute = (path) => {
    handleClose();
    navigate(path);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const endpoint = isRegistering ? '/api/auth/register' : '/api/auth/login';
    const payload = isRegistering
      ? { username, email, password, role }
      : { email, password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const contentType = res.headers.get('content-type') || '';
      const data = contentType.includes('application/json') ? await res.json() : {};

      if (res.ok && data.token) {
        localStorage.setItem('rewireToken', data.token);
        localStorage.setItem('rewireUser', JSON.stringify(data));

        handleClose();
        if (data.role === 'recycler') navigate('/recycler');
        else navigate('/user');
      } else if (res.status >= 500 && !data.message) {
        setError('Backend API is not running in this static preview. You can explore the prototype pages below.');
      } else {
        setError(data.message || 'Authentication failed. Please check your credentials.');
      }
    } catch {
      setError('Backend server is unreachable in static mode. You can preview the EcoCircuit pages below.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page" onClick={handleClose} role="dialog" aria-modal="true" aria-labelledby="auth-modal-title">
      <div className="auth-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="auth-close" onClick={handleClose} aria-label="Close login modal">
          &times;
        </button>
        <h1 id="auth-modal-title" className="auth-title">
          {isRegistering ? 'Create EcoCircuit Account' : 'Sign In to EcoCircuit'}
        </h1>
        <p className="auth-sub">
          Connect with the backend server for live accounts, or explore the static prototype pages directly.
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          {isRegistering && (
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          )}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {isRegistering && (
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="user">Student / Household User</option>
              <option value="recycler">Recycling Partner</option>
            </select>
          )}

          <button type="submit" className="btn btn-teal auth-submit" disabled={submitting}>
            {submitting ? 'Connecting...' : isRegistering ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <button
          type="button"
          onClick={() => {
            setError('');
            setIsRegistering((prev) => !prev);
          }}
          className="auth-switch"
        >
          {isRegistering ? 'Already have an account? Sign in' : 'Need an account? Register'}
        </button>

        <div className="auth-demo-links">
          <div>Prefer to browse without signing in?</div>
          <div className="auth-demo-actions">
            <button type="button" className="btn btn-outline btn-sm" onClick={() => handlePreviewRoute('/user')}>
              Household Preview
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={() => handlePreviewRoute('/recycler')}>
              Partner Preview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
