import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getBookById } from '../services/bookService';
import { createDigitalLoan } from '../services/loanService';
import { createReservation } from '../services/reservationService';
import { useAuth } from '../context/AuthContext';

export default function BookDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [book, setBook] = useState(null);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    const found = getBookById(id);
    if (!found) navigate('/catalog');
    else setBook(found);
  }, [id, navigate]);

  function handleDigitalLoan() {
    const result = createDigitalLoan(book.id, user.id, user.name, book.title);
    if (result.success) {
      setMessage({ type: 'success', text: '¡Préstamo digital registrado exitosamente!' });
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  }

  function handleReserve() {
    const result = createReservation(book.id, user.id, user.name, book.title);
    if (result.success) {
      setMessage({ type: 'success', text: '¡Reserva creada! Expira en 48 horas.' });
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  }

  if (!book) return null;

  return (
    <div className="book-detail-page">
      <button className="btn btn-ghost" onClick={() => navigate(-1)}>← Volver</button>

      <div className="book-detail-card">
        <div className="book-detail-cover">
          <span className="book-detail-emoji">📖</span>
        </div>

        <div className="book-detail-info">
          <span className="book-card-category">{book.category}</span>
          <h1>{book.title}</h1>
          <p className="book-detail-author">por {book.author}</p>
          <p className="book-detail-isbn">ISBN: {book.isbn}</p>
          <p className="book-detail-description">{book.description}</p>

          <div className="book-detail-availability">
            <h3>Disponibilidad</h3>
            <div className="availability-row">
              <span className={`badge ${book.physicalAvailable ? 'badge-available' : 'badge-unavailable'}`}>
                {book.physicalAvailable ? '✓ Ejemplar físico disponible' : '✗ Ejemplar físico no disponible'}
              </span>
              <span className={`badge ${book.ebookAvailable ? 'badge-available' : 'badge-unavailable'}`}>
                {book.ebookAvailable ? '✓ Versión digital disponible' : '✗ Sin versión digital'}
              </span>
            </div>
          </div>

          {message && (
            <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>
              {message.text}
            </div>
          )}

          {user.role === 'READER' && (
            <div className="book-detail-actions">
              {book.ebookAvailable && (
                <button className="btn btn-primary" onClick={handleDigitalLoan}>
                  📱 Solicitar Préstamo Digital
                </button>
              )}
              {!book.physicalAvailable && (
                <button className="btn btn-secondary" onClick={handleReserve}>
                  🔖 Reservar Libro Físico
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
