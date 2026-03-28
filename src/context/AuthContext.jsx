// src/context/AuthContext.jsx
import { createContext, useContext, useState, useCallback } from 'react';

const AuthContext = createContext(null);

const DEMO_USERS = [
  { username: 'rick', password: 'wubbalubbadubdub', name: 'Rick Sanchez', role: 'Scientist' },
  { username: 'morty', password: 'morty123', name: 'Morty Smith', role: 'Sidekick' },
  { username: 'admin', password: 'admin', name: 'Admin', role: 'Admin' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('rm_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const login = useCallback((username, password) => {
    const found = DEMO_USERS.find(
      u => u.username === username.toLowerCase() && u.password === password
    );
    if (found) {
      const userData = { username: found.username, name: found.name, role: found.role };
      setUser(userData);
      sessionStorage.setItem('rm_user', JSON.stringify(userData));
      return { ok: true };
    }
    return { ok: false, error: 'Credenciales incorrectas. Intenta de nuevo.' };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    sessionStorage.removeItem('rm_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
