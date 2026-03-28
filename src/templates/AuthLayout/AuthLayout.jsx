// src/templates/AuthLayout/AuthLayout.jsx
export function AuthLayout({ children }) {
  return (
    <div className="auth-layout">
      <div className="auth-layout__bg" aria-hidden="true" />
      <div className="auth-layout__portal" aria-hidden="true" />

      <div className="auth-layout__card">
        <div className="auth-layout__logo">
          <span className="auth-layout__logo-icon">🧬</span>
          <span className="auth-layout__logo-title">R&M Universe</span>
        </div>
        {children}
      </div>
    </div>
  );
}
