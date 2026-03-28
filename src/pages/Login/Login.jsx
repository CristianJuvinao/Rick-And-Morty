// src/pages/Login/Login.jsx
import { AuthLayout } from '../../templates/index.js';
import { LoginForm } from '../../organisms/index.js';

export function Login() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}
