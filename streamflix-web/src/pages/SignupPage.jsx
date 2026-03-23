import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Crown } from 'lucide-react';
import PosterWall from '../components/PosterWall';
import AuthInput from '../components/AuthInput';
import AuthButton from '../components/AuthButton';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
  const navigate = useNavigate();
  const { isLoggedIn, login } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    plan: 'Premium',
    agreed: false,
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (isLoggedIn) {
    return <Navigate to="/home" replace />;
  }

  const strength = useMemo(() => {
    const password = formData.password;
    const hasLen = password.length >= 8;
    const hasNum = /\d/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);

    if (!password || !hasLen) {
      return { label: 'Weak', level: 1, color: '#E50914' };
    }
    if (hasLen && !hasNum) {
      return { label: 'Fair', level: 2, color: '#ff8f00' };
    }
    if (hasLen && hasNum && !hasSpecial) {
      return { label: 'Strong', level: 3, color: '#f5c518' };
    }
    return { label: 'Very Strong', level: 4, color: '#00c853' };
  }, [formData.password]);

  const validate = () => {
    const nextErrors = {};

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Full name must be at least 2 characters';
    }

    if (!formData.email.includes('@') || !formData.email.includes('.')) {
      nextErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password || formData.password.length < 8 || !/\d/.test(formData.password)) {
      nextErrors.password = 'Password must be 8+ chars and include a number';
    }

    if (formData.confirmPassword !== formData.password) {
      nextErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreed) {
      nextErrors.agreed = 'You must agree to the terms to continue';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setTimeout(() => {
      login({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        plan: `${formData.plan} Plan`,
      });
      setLoading(false);
      navigate('/home', { replace: true });
    }, 1000);
  };

  const plans = [
    { name: 'Basic', price: '₹99/mo' },
    { name: 'Premium', price: '₹149/mo', popular: true },
    { name: 'Family', price: '₹199/mo' },
  ];

  return (
    <div className="auth-page">
      <div className="auth-left-panel">
        <PosterWall opacity={0.42} blur={1.2} />
        <div className="auth-left-content">
          <h1 className="auth-left-logo">
            <span className="landing-logo-red">STREAM</span>
            <span className="landing-logo-white">FLIX</span>
          </h1>
          <p className="auth-left-tag">Create your vibe.</p>
        </div>
      </div>

      <div className="auth-right-panel">
        <div className="auth-panel">
          <h1 className="auth-brand-small">
            <span className="landing-logo-red">STREAM</span>
            <span className="landing-logo-white">FLIX</span>
          </h1>

          <h2 className="auth-title auth-title-signup">Create Account</h2>

          <p className="auth-switch-text">
            Already have an account? <Link to="/login">Sign in →</Link>
          </p>

          <form className="auth-form" onSubmit={handleSubmit}>
            <AuthInput
              label="Full Name"
              name="signup-name"
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
              error={errors.fullName}
              placeholder="Your full name"
              autoComplete="name"
            />

            <AuthInput
              label="Email Address"
              name="signup-email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              error={errors.email}
              placeholder="you@example.com"
              autoComplete="email"
            />

            <AuthInput
              label="Password"
              name="signup-password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
              error={errors.password}
              placeholder="Create a password"
              autoComplete="new-password"
            />

            <div className="strength-wrap">
              <div className="strength-bar">
                {[1, 2, 3, 4].map((segment) => (
                  <span
                    key={segment}
                    className="strength-segment"
                    style={{
                      background: segment <= strength.level ? strength.color : 'var(--border)',
                    }}
                  />
                ))}
              </div>
              <span className="strength-text" style={{ color: strength.color }}>{strength.label}</span>
            </div>

            <AuthInput
              label="Confirm Password"
              name="signup-confirm-password"
              type="password"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))
              }
              error={errors.confirmPassword}
              placeholder="Confirm your password"
              autoComplete="new-password"
            />

            <div className="plan-select-wrap">
              <p className="auth-label">Choose Your Plan:</p>
              <div className="plan-radio-row">
                {plans.map((plan) => (
                  <label
                    key={plan.name}
                    className={`plan-radio-card ${formData.plan === plan.name ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="plan"
                      value={plan.name}
                      checked={formData.plan === plan.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, plan: e.target.value }))}
                    />
                    <span className="plan-radio-name">{plan.name}</span>
                    <span className="plan-radio-price">{plan.price}</span>
                    {plan.popular && <span className="plan-radio-pop"><Crown className="icon-sm" /></span>}
                  </label>
                ))}
              </div>
            </div>

            <label className="auth-check-row auth-terms-row">
              <input
                type="checkbox"
                checked={formData.agreed}
                onChange={(e) => setFormData((prev) => ({ ...prev, agreed: e.target.checked }))}
              />
              <span>I agree to the Terms of Service and Privacy Policy</span>
            </label>
            {errors.agreed && <div className="auth-error mono">⚠ {errors.agreed}</div>}

            <AuthButton type="submit" label="CREATE MY ACCOUNT" loading={loading} fullWidth />
          </form>

          <div className="auth-divider">or continue with</div>

          <div className="auth-oauth-stack">
            <button type="button" className="auth-oauth-btn">G  Sign up with Google</button>
            <button type="button" className="auth-oauth-btn">𝕏  Sign up with X</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
