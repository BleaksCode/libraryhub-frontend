import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { user, register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (user) return <Navigate to="/" replace />;

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }
    const result = register(name, email, password);
    if (!result.success) setError(result.error);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <span className="auth-logo">📚</span>
          <h1>LibraryHub</h1>
          <p>Crear nueva cuenta de Lector</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          <h2>Registro</h2>

          {error && <div className="alert alert-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="name">Nombre completo</label>
            <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre" required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="usuario@email.com" required />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 6 caracteres" required />
          </div>

          <button type="submit" className="btn btn-primary btn-full">Crear Cuenta</button>

          <p className="auth-link">
            ¿Ya tiene cuenta? <Link to="/login">Iniciar Sesión</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
