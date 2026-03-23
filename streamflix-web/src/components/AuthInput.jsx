import { useState } from 'react';

const AuthInput = ({
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  name,
  autoComplete,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="auth-field">
      <label className="auth-label" htmlFor={name}>{label}</label>
      <div className="auth-input-wrap">
        <input
          id={name}
          name={name}
          type={resolvedType}
          className={`auth-input ${error ? 'auth-input-error' : ''}`}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
        />
        {isPassword && (
          <button
            type="button"
            className="auth-password-toggle"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '🙈' : '👁'}
          </button>
        )}
      </div>
      {error && <div className="auth-error mono">⚠ {error}</div>}
    </div>
  );
};

export default AuthInput;
