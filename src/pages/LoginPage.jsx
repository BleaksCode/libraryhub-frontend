import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { user, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) return <Navigate to="/" replace />;

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    const result = login(email, password);
    if (!result.success) setError(result.error);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo">📚</span>
          <h1>LibraryHub</h1>
          <p>Sistema de Gestión de Biblioteca Digital</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <h2>Iniciar Sesión</h2>

          {error && <div className="alert alert-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="usuario@libraryhub.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full">Iniciar Sesión</button>

          <p className="auth-link">
            ¿No tiene cuenta? <Link to="/register">Registrarse</Link>
          </p>

          <div className="auth-demo">
            <p><strong>Cuentas de prueba:</strong></p>
            <div className="demo-accounts">
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setEmail('admin@libraryhub.com'); setPassword('admin123'); }}>
                Admin
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setEmail('biblio@libraryhub.com'); setPassword('biblio123'); }}>
                Bibliotecario
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setEmail('lector@libraryhub.com'); setPassword('lector123'); }}>
                Lector
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
