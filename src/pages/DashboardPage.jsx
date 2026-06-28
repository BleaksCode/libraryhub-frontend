import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getRecommendations } from '../services/recommendationService';
import { getActiveLoansByUser } from '../services/loanService';
import { getActiveReservationsByUser } from '../services/reservationService';
import BookCard from '../components/BookCard';

export default function DashboardPage() {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [activeLoans, setActiveLoans] = useState([]);
  const [activeReservations, setActiveReservations] = useState([]);

  useEffect(() => {
    if (user) {
      setRecommendations(getRecommendations(user.id));
      setActiveLoans(getActiveLoansByUser(user.id));
      setActiveReservations(getActiveReservationsByUser(user.id));
    }
  }, [user]);

  const ROLE_LABELS = {
    ADMIN: 'Administrador',
    LIBRARIAN: 'Bibliotecario',
    READER: 'Lector',
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-welcome">
        <h1>Bienvenido, {user.name}</h1>
        <p>Panel de {ROLE_LABELS[user.role]} — LibraryHub</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <span className="stat-icon">📖</span>
          <div>
            <span className="stat-value">{activeLoans.length}</span>
            <span className="stat-label">Préstamos Activos</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🔖</span>
          <div>
            <span className="stat-value">{activeReservations.length}</span>
            <span className="stat-label">Reservas Activas</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">⭐</span>
          <div>
            <span className="stat-value">{recommendations.length}</span>
            <span className="stat-label">Recomendaciones</span>
          </div>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🎯</span>
          <div>
            <span className="stat-value">{5 - activeLoans.length}</span>
            <span className="stat-label">Préstamos Disponibles</span>
          </div>
        </div>
      </div>

      {recommendations.length > 0 && (
        <section className="dashboard-section">
          <h2>📚 Recomendaciones para ti</h2>
          <p className="section-subtitle">Basadas en tu historial de lectura</p>
          <div className="books-grid">
            {recommendations.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}

      {activeLoans.length > 0 && (
        <section className="dashboard-section">
          <h2>📖 Préstamos Activos</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Libro</th>
                  <th>Tipo</th>
                  <th>Fecha Inicio</th>
                  <th>Fecha Devolución</th>
                </tr>
              </thead>
              <tbody>
                {activeLoans.map(loan => (
                  <tr key={loan.id}>
                    <td>{loan.bookTitle}</td>
                    <td><span className={`badge ${loan.type === 'PHYSICAL' ? 'badge-physical' : 'badge-digital'}`}>{loan.type === 'PHYSICAL' ? 'Físico' : 'Digital'}</span></td>
                    <td>{new Date(loan.startDate).toLocaleDateString()}</td>
                    <td>{new Date(loan.dueDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
