// src/organisms/LoginForm/LoginForm.jsx
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { Button, Input } from '../../atoms/index.js';

export function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ username: '', password: '' });
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!form.username.trim()) errs.username = 'El usuario es requerido';
    if (!form.password.trim()) errs.password = 'La contraseña es requerida';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setGlobalError('');
    // Simulamos delay de red
    await new Promise(r => setTimeout(r, 600));
    const result = login(form.username, form.password);
    setLoading(false);

    if (result.ok) {
      navigate(from, { replace: true });
    } else {
      setGlobalError(result.error);
    }
  };

  const handleChange = (field) => (e) => {
    setForm(prev => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
    if (globalError) setGlobalError('');
  };

  const fillDemo = (user, pass) => {
    setForm({ username: user, password: pass });
    setErrors({});
    setGlobalError('');
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div>
        <h1 className="login-form__title">Accede al<br />Multiverso</h1>
        <p className="login-form__subtitle">Introduce tus credenciales galácticas</p>
      </div>

      {globalError && (
        <div className="login-form__error">⚠️ {globalError}</div>
      )}

      <div className="login-form__fields">
        <Input
          label="Usuario"
          type="text"
          placeholder="rick, morty o admin"
          value={form.username}
          onChange={handleChange('username')}
          error={errors.username}
          icon="👤"
          autoComplete="username"
        />
        <Input
          label="Contraseña"
          type="password"
          placeholder="••••••••••"
          value={form.password}
          onChange={handleChange('password')}
          error={errors.password}
          icon="🔐"
          autoComplete="current-password"
        />
      </div>

      <Button
        type="submit"
        variant="portal"
        size="lg"
        loading={loading}
        style={{ width: '100%' }}
      >
        {loading ? 'Abriendo portal...' : '🌀 Entrar al universo'}
      </Button>

      <div className="login-form__demo">
        <strong>Usuarios de demo:</strong><br />
        <span
          style={{ cursor: 'pointer', color: 'var(--color-portal)', marginRight: '12px' }}
          onClick={() => fillDemo('rick', 'wubbalubbadubdub')}
        >
          rick / wubbalubbadubdub
        </span>
        <span
          style={{ cursor: 'pointer', color: 'var(--color-acid)' }}
          onClick={() => fillDemo('morty', 'morty123')}
        >
          morty / morty123
        </span>
      </div>
    </form>
  );
}
