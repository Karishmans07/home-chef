import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Info, ShieldCheck, ChefHat, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { isValidEmail, isValidPhone } from '../utils/validators';

export default function AuthPage({ initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode);
  const { login, signup, demoLogin, showToast } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useDocumentTitle(
    mode === 'signup'
      ? 'Create Account'
      : mode === 'forgot'
      ? 'Reset Password'
      : 'Sign In',
    'Frontend simulated authentication for HOME CHEF.'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Bengaluru');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [resetSent, setResetSent] = useState(false);

  const handleDemo = (role) => {
    demoLogin(role);
    if (role === 'chef') navigate('/chef-dashboard');
    else if (role === 'admin') navigate('/admin');
    else navigate('/profile');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (mode === 'login') {
      if (password.length < 4) {
        nextErrors.password = 'Please enter at least 4 characters for this demo login.';
      }
      if (Object.keys(nextErrors).length) {
        setErrors(nextErrors);
        return;
      }
      setErrors({});
      login({ email });
      navigate('/profile');
      return;
    }

    if (mode === 'signup') {
      if (name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
      if (!isValidPhone(phone)) nextErrors.phone = 'Enter a valid 10-digit phone number.';
      if (password.length < 6) nextErrors.password = 'Use at least 6 characters for your demo password.';

      if (Object.keys(nextErrors).length) {
        setErrors(nextErrors);
        return;
      }
      setErrors({});
      signup({ name, email, phone, city });
      navigate('/profile');
      return;
    }

    if (mode === 'forgot') {
      if (Object.keys(nextErrors).length) {
        setErrors(nextErrors);
        return;
      }
      setErrors({});
      setResetSent(true);
      showToast({
        title: 'Demo Reset Simulated',
        message: `Password reset instructions simulated for ${email}.`,
        type: 'info',
      });
    }
  };

  return (
    <div className="auth-page surface-ivory section">
      <div className="container auth-grid">
        <div className="auth-editorial card surface-forest">
          <span className="eyebrow">Welcome to HOME CHEF</span>
          <h1>Not Just Food. A Story Made at Home.</h1>
          <p>
            Sign in to save favourite home kitchens, manage delivery addresses, track small-batch
            orders in real time, or preview our Chef &amp; Admin studios.
          </p>

          <div className="demo-notice-box">
            <Info size={18} aria-hidden="true" />
            <div>
              <strong>Frontend Demonstration Notice</strong>
              <p>
                Authentication is simulated locally in your browser via <code>localStorage</code>.
                No real server credentials or payments are processed.
              </p>
            </div>
          </div>

          <div className="quick-demo-box">
            <span className="eyebrow">One-Click Demo Access</span>
            <div className="quick-demo-buttons">
              <button
                type="button"
                className="btn btn-gold btn-sm"
                onClick={() => handleDemo('customer')}
              >
                <User size={15} aria-hidden="true" />
                Demo Customer
              </button>
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={() => handleDemo('chef')}
              >
                <ChefHat size={15} aria-hidden="true" />
                Demo Home Chef
              </button>
              <button
                type="button"
                className="btn btn-outline-light btn-sm"
                onClick={() => handleDemo('admin')}
              >
                <ShieldCheck size={15} aria-hidden="true" />
                Demo Admin
              </button>
            </div>
          </div>
        </div>

        <div className="auth-form-card card">
          <div className="auth-tabs" role="tablist" aria-label="Authentication mode">
            <Link
              to="/login"
              className={`auth-tab ${mode === 'login' ? 'is-active' : ''}`}
              onClick={() => {
                setErrors({});
                setResetSent(false);
              }}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className={`auth-tab ${mode === 'signup' ? 'is-active' : ''}`}
              onClick={() => {
                setErrors({});
                setResetSent(false);
              }}
            >
              Sign Up
            </Link>
            <Link
              to="/forgot-password"
              className={`auth-tab ${mode === 'forgot' ? 'is-active' : ''}`}
              onClick={() => {
                setErrors({});
                setResetSent(false);
              }}
            >
              Reset
            </Link>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <h2>
              {mode === 'signup'
                ? 'Create Your Dining Account'
                : mode === 'forgot'
                ? 'Forgot Your Password?'
                : 'Sign In to Your Table'}
            </h2>
            <p className="field-hint" style={{ marginBottom: '1.25rem' }}>
              {mode === 'forgot'
                ? 'Enter your email below to simulate a password recovery link.'
                : 'Local browser demo session — persisted automatically.'}
            </p>

            {mode === 'signup' && (
              <div className="field">
                <label htmlFor="auth-name">Full Name</label>
                <input
                  id="auth-name"
                  type="text"
                  className="input"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ananya Krishnan"
                  aria-invalid={Boolean(errors.name)}
                  required
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>
            )}

            <div className="field">
              <label htmlFor="auth-email">Email Address</label>
              <input
                id="auth-email"
                type="email"
                className="input"
                autoComplete="email"
                autocorrect="off"
                autoCapitalize="none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ananya@example.com"
                aria-invalid={Boolean(errors.email)}
                required
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            {mode === 'signup' && (
              <div className="two-col-fields">
                <div className="field">
                  <label htmlFor="auth-phone">Phone Number</label>
                  <input
                    id="auth-phone"
                    type="tel"
                    className="input"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98401 44512"
                    aria-invalid={Boolean(errors.phone)}
                    required
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                <div className="field">
                  <label htmlFor="auth-city">City</label>
                  <select
                    id="auth-city"
                    className="select"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  >
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Kolkata">Kolkata</option>
                    <option value="Pune">Pune</option>
                  </select>
                </div>
              </div>
            )}

            {mode !== 'forgot' && (
              <div className="field">
                <label htmlFor="auth-password">Password</label>
                <div className="password-wrap">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    className="input"
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password (demo)"
                    aria-invalid={Boolean(errors.password)}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    aria-pressed={showPassword}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((s) => !s)}
                  >
                    {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                  </button>
                </div>
                {errors.password && <span className="field-error">{errors.password}</span>}
              </div>
            )}

            {resetSent && (
              <div className="inline-success-banner" role="status">
                Simulated reset link sent to <strong>{email}</strong>. You may now return to Sign
                In or use a Quick Demo button.
              </div>
            )}

            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              {mode === 'signup'
                ? 'Create Demo Account'
                : mode === 'forgot'
                ? 'Send Simulated Reset Link'
                : 'Sign In (Demo)'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
