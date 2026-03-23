const AuthButton = ({
  label,
  loading = false,
  onClick,
  fullWidth = true,
  type = 'button',
  variant = 'primary',
  disabled = false,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`auth-btn auth-btn-${variant} ${fullWidth ? 'auth-btn-full' : ''}`}
      disabled={disabled || loading}
    >
      {loading ? <span className="spinner" aria-hidden="true" /> : label}
    </button>
  );
};

export default AuthButton;
