// src/atoms/Button/Button.jsx
export function Button({
  children,
  variant = 'portal',
  size = '',
  loading = false,
  className = '',
  ...props
}) {
  return (
    <button
      className={`btn btn--${variant} ${size ? `btn--${size}` : ''} ${loading ? 'btn--loading' : ''} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? <span className="btn-spinner">⟳</span> : children}
    </button>
  );
}

// src/atoms/Badge/Badge.jsx
export function Badge({ status }) {
  const s = status?.toLowerCase() || 'unknown';
  return (
    <span className={`badge badge--${s}`}>
      <span className="badge__dot" />
      {status || 'Unknown'}
    </span>
  );
}

// src/atoms/Input/Input.jsx
export function Input({
  label,
  error,
  icon,
  className = '',
  wrapperClassName = '',
  ...props
}) {
  return (
    <div className={`input-wrapper ${wrapperClassName}`}>
      {label && <label className="input-label">{label}</label>}
      <div style={{ position: 'relative' }}>
        <input
          className={`input ${error ? 'input--error' : ''} ${icon ? 'input--with-icon' : ''} ${className}`}
          {...props}
        />
        {icon && <span className="input-icon">{icon}</span>}
      </div>
      {error && <span className="input-error-msg">{error}</span>}
    </div>
  );
}

// src/atoms/Spinner/Spinner.jsx
export function Spinner({ size = '', center = false }) {
  return (
    <div className={`spinner ${size ? `spinner--${size}` : ''} ${center ? 'spinner--center' : ''}`}>
      <div className="spinner__ring" />
    </div>
  );
}

// src/atoms/Card/Card.jsx
export function Card({ children, className = '', ...props }) {
  return (
    <div className={`card ${className}`} {...props}>
      {children}
    </div>
  );
}
