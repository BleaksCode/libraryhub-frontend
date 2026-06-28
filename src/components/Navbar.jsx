import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ROLE_LABELS = {
  ADMIN: 'Administrador',
  LIBRARIAN: 'Bibliotecario',
  READER: 'Lector',
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  if (!user) return null;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          <span className="navbar-logo">📚</span>
          <span className="navbar-title">LibraryHub</span>
        </Link>
      </div>

      <div className="navbar-links">
        <Link to="/">Inicio</Link>
        <Link to="/catalog">Catálogo</Link>

        {user.role === 'READER' && (
          <>
            <Link to="/my-loans">Mis Préstamos</Link>
            <Link to="/my-reservations">Mis Reservas</Link>
          </>
        )}

        {user.role === 'LIBRARIAN' && (
          <Link to="/loan-management">Gestión Préstamos</Link>
        )}

        {user.role === 'ADMIN' && (
          <>
            <Link to="/admin/catalog">Gestionar Catálogo</Link>
            <Link to="/loan-management">Ver Préstamos</Link>
          </>
        )}
      </div>

      <div className="navbar-user">
        <span className="navbar-role">{ROLE_LABELS[user.role]}</span>
        <span className="navbar-name">{user.name}</span>
        <button className="btn btn-ghost" onClick={handleLogout}>Salir</button>
      </div>
    </nav>
  );
}
