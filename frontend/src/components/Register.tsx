import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { impactMedium, hapticSuccess, hapticError } from '../utils/haptics';
import '../Auth.css';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    first_name: '',
    last_name: ''
  });
  const [success, setSuccess] = useState(false);
  const { register, isLoading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await impactMedium();
      await register(formData);
      await hapticSuccess();
      setSuccess(true);
      setTimeout(() => navigate('/login'), 3000);
    } catch (err) {
      await hapticError();
      // Error handled by store
    }
  };

  if (success) {
    return (
      <div className="auth-container">
        <div className="auth-card glass-panel animate-fade-in" style={{ textAlign: 'center' }}>
          <h2 className="gradient-text">Account Created!</h2>
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
            Registration successful. Redirecting you to login...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <div className="auth-card glass-panel animate-fade-in">
        <div className="auth-header">
          <UserPlus color="var(--secondary)" size={48} />
          <h1 className="gradient-text">Create Account</h1>
          <p style={{ color: 'var(--text-muted)' }}>Secure your digital future today</p>
        </div>

        {error && (
          <div style={{ background: 'rgba(255, 76, 76, 0.1)', color: 'var(--error)', padding: '0.75rem', borderRadius: '8px', marginBottom: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="grid-2-col">
            <div className="input-group">
              <label className="input-label">First Name</label>
              <input 
                type="text" 
                name="first_name"
                className="input-field" 
                value={formData.first_name}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="input-group">
              <label className="input-label">Last Name</label>
              <input 
                type="text" 
                name="last_name"
                className="input-field" 
                value={formData.last_name}
                onChange={handleChange}
                required 
              />
            </div>
          </div>
          <div className="input-group">
            <label className="input-label">Email</label>
            <input 
              type="email" 
              name="email"
              className="input-field" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>
          <div className="input-group">
            <label className="input-label">Password</label>
            <input 
              type="password" 
              name="password"
              className="input-field" 
              value={formData.password}
              onChange={handleChange}
              required 
              placeholder="Min 12 characters"
              minLength={12}
            />
          </div>
          <button type="submit" className="btn-primary" disabled={isLoading} style={{ width: '100%', marginTop: '0.5rem' }}>
            {isLoading ? 'Creating Account...' : 'Register Now'}
          </button>
        </form>

        <div className="auth-footer">
          <span style={{ color: 'var(--text-muted)' }}>Already have an account? </span>
          <Link to="/login" style={{ color: 'var(--secondary)', textDecoration: 'none', fontWeight: 'bold' }}>Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
