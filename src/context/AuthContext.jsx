import { createContext, useContext, useState, useEffect } from 'react';
import * as authService from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (currentUser) setUser(currentUser);
    setLoading(false);
  }, []);

  function handleLogin(email, password) {
    const result = authService.login(email, password);
    if (result.success) setUser(result.user);
    return result;
  }

  function handleRegister(name, email, password) {
    const result = authService.register(name, email, password);
    if (result.success) setUser(result.user);
    return result;
  }

  function handleLogout() {
    authService.logout();
    setUser(null);
  }

  if (loading) return null;

  return (
    <AuthContext.Provider value={{ user, login: handleLogin, register: handleRegister, logout: handleLogout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
