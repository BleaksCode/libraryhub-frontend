import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { getHistoryByUser, returnBook } from '../services/loanService';

export default function MyLoansPage() {
  const { user } = useAuth();
  const [loans, setLoans] = useState([]);
  const [message, setMessage] = useState(null);

  useEffect(() => { loadLoans(); }, []);

  function loadLoans() {
    setLoans(getHistoryByUser(user.id));
  }

  function handleReturn(loanId) {
    const result = returnBook(loanId);
    if (result.success) {
      setMessage({ type: 'success', text: 'Libro devuelto exitosamente' });
      loadLoans();
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  }

  const activeLoans = loans.filter(l => l.status === 'ACTIVE');
  const returnedLoans = loans.filter(l => l.status === 'RETURNED');

  return (
    <div className="my-loans-page">
      <div className="page-header">
        <h1>📖 Mis Préstamos</h1>
        <p>{activeLoans.length} activos · {returnedLoans.length} devueltos</p>
      </div>

      {message && <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>{message.text}</div>}

      {activeLoans.length > 0 && (
        <section>
          <h2>Préstamos Activos</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Libro</th>
                  <th>Tipo</th>
                  <th>Desde</th>
                  <th>Vence</th>
                  <th>Acción</th>
                </tr>
              </thead>
              <tbody>
                {activeLoans.map(loan => (
                  <tr key={loan.id}>
                    <td><strong>{loan.bookTitle}</strong></td>
                    <td><span className={`badge ${loan.type === 'PHYSICAL' ? 'badge-physical' : 'badge-digital'}`}>{loan.type === 'PHYSICAL' ? 'Físico' : 'Digital'}</span></td>
                    <td>{new Date(loan.startDate).toLocaleDateString()}</td>
                    <td>{new Date(loan.dueDate).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-sm btn-secondary" onClick={() => handleReturn(loan.id)}>Devolver</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {returnedLoans.length > 0 && (
        <section style={{ marginTop: '2rem' }}>
          <h2>Historial</h2>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Libro</th>
                  <th>Tipo</th>
                  <th>Desde</th>
                  <th>Devuelto</th>
                </tr>
              </thead>
              <tbody>
                {returnedLoans.map(loan => (
                  <tr key={loan.id}>
                    <td>{loan.bookTitle}</td>
                    <td><span className={`badge ${loan.type === 'PHYSICAL' ? 'badge-physical' : 'badge-digital'}`}>{loan.type === 'PHYSICAL' ? 'Físico' : 'Digital'}</span></td>
                    <td>{new Date(loan.startDate).toLocaleDateString()}</td>
                    <td>{new Date(loan.returnDate).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {loans.length === 0 && (
        <div className="empty-state">
          <span className="empty-icon">📚</span>
          <p>Aún no tiene préstamos registrados</p>
        </div>
      )}
    </div>
  );
}
