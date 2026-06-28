import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getReservationsByUser, cancelReservation } from '../services/reservationService';

export default function MyReservationsPage() {
  const { user } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [message, setMessage] = useState(null);

  useEffect(() => { loadReservations(); }, []);

  function loadReservations() {
    setReservations(getReservationsByUser(user.id));
  }

  function handleCancel(reservationId) {
    const result = cancelReservation(reservationId);
    if (result.success) {
      setMessage({ type: 'success', text: 'Reserva cancelada' });
      loadReservations();
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  }

  function getTimeRemaining(expiresAt) {
    const now = new Date();
    const expires = new Date(expiresAt);
    const diffMs = expires - now;
    if (diffMs <= 0) return 'Expirada';
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m restantes`;
  }

  const STATUS_LABELS = {
    ACTIVE: 'Activa',
    EXPIRED: 'Expirada',
    CANCELLED: 'Cancelada',
  };

  const activeReservations = reservations.filter(r => r.status === 'ACTIVE');
  const pastReservations = reservations.filter(r => r.status !== 'ACTIVE');

  return (
    <div className="my-reservations-page">
      <div className="page-header">
        <h1>🔖 Mis Reservas</h1>
        <p>{activeReservations.length} activas</p>
      </div>

      {message && <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>{message.text}</div>}

      {activeReservations.length > 0 && (
        <section>
          <h2>Reservas Activas</h2>
          <div className="reservations-grid">
            {activeReservations.map(res => (
              <div key={res.id} className="reservation-card">
                <div className="reservation-card-header">
                  <h3>{res.bookTitle}</h3>
                  <span className="badge badge-active">{STATUS_LABELS[res.status]}</span>
                </div>
                <div className="reservation-card-body">
                  <p><strong>Creada:</strong> {new Date(res.createdAt).toLocaleString()}</p>
                  <p><strong>Expira:</strong> {new Date(res.expiresAt).toLocaleString()}</p>
                  <p className="reservation-countdown">⏱️ {getTimeRemaining(res.expiresAt)}</p>
                </div>
                <button className="btn btn-danger btn-sm" onClick={() => handleCancel(res.id)}>Cancelar Reserva</button>
              </div>
            ))}
          </div>
        </section>
      )}

      {pastReservations.length > 0 && (
        <section style={{ marginTop: '2rem' }}>
          <h2>Historial de Reservas</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Libro</th>
                  <th>Estado</th>
                  <th>Creada</th>
                  <th>Expiración</th>
                </tr>
              </thead>
              <tbody>
                {pastReservations.map(res => (
                  <tr key={res.id}>
                    <td>{res.bookTitle}</td>
                    <td><span className={`badge badge-${res.status.toLowerCase()}`}>{STATUS_LABELS[res.status]}</span></td>
                    <td>{new Date(res.createdAt).toLocaleDateString()}</td>
                    <td>{new Date(res.expiresAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {reservations.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">🔖</span>
          <p>No tiene reservas registradas</p>
        </div>
      )}
    </div>
  );
}
