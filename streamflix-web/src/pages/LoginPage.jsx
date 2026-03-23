import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import PosterWall from '../components/PosterWall';
import AuthInput from '../components/AuthInput';
import AuthButton from '../components/AuthButton';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const navigate = useNavigate();
  const { isLoggedIn, login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    remember: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (isLoggedIn) {
    return <Navigate to="/home" replace />;
  }

  const validate = () => {
    const nextErrors = {};
    const email = formData.email.trim();

    if (!email || !email.includes('@') || !email.includes('.')) {
      nextErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password || formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      login({
        email: formData.email.trim(),
      });
      setLoading(false);
      navigate('/home', { replace: true });
    }, 1000);
  };

  return (
    <div className="auth-page">
      <div className="auth-left-panel">
        <PosterWall opacity={0.42} blur={1.2} />
        <div className="auth-left-content">
          <h1 className="auth-left-logo">
            <span className="landing-logo-red">STREAM</span>
            <span className="landing-logo-white">FLIX</span>
          </h1>
          <p className="auth-left-tag">Welcome back.</p>
        </div>
      </div>

      <div className="auth-right-panel">
        <div className="auth-panel">
          <h1 className="auth-brand-small">
            <span className="landing-logo-red">STREAM</span>
            <span className="landing-logo-white">FLIX</span>
          </h1>

          <h2 className="auth-title">Sign In</h2>

          <p className="auth-switch-text">
            New to Streamflix? <Link to="/signup">Create an account →</Link>
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <AuthInput
              label="Email Address"
              name="login-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              error={errors.email}
              placeholder="you@example.com"
              autoComplete="email"
            />

            <AuthInput
              label="Password"
              name="login-password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
              error={errors.password}
              placeholder="Enter your password"
              autoComplete="current-password"
            />

            <label className="auth-check-row">
              <input
                type="checkbox"
                checked={formData.remember}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, remember: e.target.checked }))
                }
              />
              <span>Remember me on this device</span>
            </label>

            <AuthButton type="submit" label="SIGN IN" loading={loading} fullWidth />
          </form>

          <div className="auth-divider">or continue with</div>

          <div className="auth-oauth-stack">
            <button type="button" className="auth-oauth-btn">G  Continue with Google</button>
            <button type="button" className="auth-oauth-btn">𝕏  Continue with X</button>
          </div>

          <div className="auth-bottom-row">
            <a href="#" className="auth-forgot-link">Forgot password?</a>
          </div>

          <p className="auth-terms">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
