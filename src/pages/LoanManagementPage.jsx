import { useState, useEffect } from 'react';
import { getAllBooks, searchBooks } from '../services/bookService';
import { createPhysicalLoan, getAllLoans, returnBook } from '../services/loanService';
import { getAllUsers } from '../services/authService';

export default function LoanManagementPage() {
  const [books, setBooks] = useState([]);
  const [loans, setLoans] = useState([]);
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState(null);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [message, setMessage] = useState(null);
  const [activeTab, setActiveTab] = useState('new');

  useEffect(() => {
    loadData();
  }, []);

  function loadData() {
    setBooks(getAllBooks());
    setLoans(getAllLoans());
    setUsers(getAllUsers().filter(u => u.role === 'READER'));
  }

  function handleSearch(e) {
    const value = e.target.value;
    setSearchQuery(value);
    if (value.trim()) {
      setBooks(searchBooks(value).filter(b => b.physicalAvailable));
    } else {
      setBooks(getAllBooks().filter(b => b.physicalAvailable));
    }
  }

  function handleCreateLoan(e) {
    e.preventDefault();
    if (!selectedBook || !selectedUserId) {
      setMessage({ type: 'error', text: 'Seleccione un libro y un lector' });
      return;
    }
    const selectedUser = users.find(u => u.id === selectedUserId);
    const result = createPhysicalLoan(selectedBook.id, selectedUserId, selectedUser.name, selectedBook.title);
    if (result.success) {
      setMessage({ type: 'success', text: `Préstamo registrado: "${selectedBook.title}" → ${selectedUser.name}` });
      setSelectedBook(null);
      setSelectedUserId('');
      setSearchQuery('');
      loadData();
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  }

  function handleReturn(loanId) {
    const result = returnBook(loanId);
    if (result.success) {
      setMessage({ type: 'success', text: 'Libro devuelto exitosamente' });
      loadData();
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  }

  const activeLoans = loans.filter(l => l.status === 'ACTIVE');
  const returnedLoans = loans.filter(l => l.status === 'RETURNED');
  const availableBooks = books.filter(b => b.physicalAvailable);

  return (
    <div className="loan-management-page">
      <div className="page-header">
        <h1>📋 Gestión de Préstamos</h1>
        <p>{activeLoans.length} préstamos activos</p>
      </div>

      {message && <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>{message.text}</div>}

      <div className="tabs">
        <button className={`tab ${activeTab === 'new' ? 'active' : ''}`} onClick={() => setActiveTab('new')}>
          Nuevo Préstamo
        </button>
        <button className={`tab ${activeTab === 'active' ? 'active' : ''}`} onClick={() => setActiveTab('active')}>
          Activos ({activeLoans.length})
        </button>
        <button className={`tab ${activeTab === 'history' ? 'active' : ''}`} onClick={() => setActiveTab('history')}>
          Historial ({returnedLoans.length})
        </button>
      </div>

      {activeTab === 'new' && (
        <div className="loan-form-section">
          <form onSubmit={handleCreateLoan} className="loan-form">
            <div className="form-group">
              <label>Lector</label>
              <select value={selectedUserId} onChange={e => setSelectedUserId(e.target.value)} required>
                <option value="">Seleccionar lector...</option>
                {users.map(u => (
                  <option key={u.id} value={u.id}>{u.name} ({u.email})</option>
                ))}
              </select>
            </div>

            {selectedBook ? (
              <div className="selected-book">
                <div>
                  <strong>{selectedBook.title}</strong> — {selectedBook.author}
                  <br /><small>ISBN: {selectedBook.isbn}</small>
                </div>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setSelectedBook(null)}>Cambiar</button>
              </div>
            ) : (
              <div className="form-group">
                <label>Buscar libro disponible</label>
                <input type="text" placeholder="Buscar por título, autor o ISBN..." value={searchQuery} onChange={handleSearch} />
                {searchQuery && (
                  <div className="search-results">
                    {availableBooks.map(book => (
                      <div key={book.id} className="search-result-item" onClick={() => { setSelectedBook(book); setSearchQuery(''); }}>
                        <strong>{book.title}</strong> — {book.author}
                        <small>ISBN: {book.isbn}</small>
                      </div>
                    ))}
                    {availableBooks.length === 0 && <p className="search-empty">No hay libros disponibles con esos criterios</p>}
                  </div>
                )}
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={!selectedBook || !selectedUserId}>
              Registrar Préstamo
            </button>
          </form>
        </div>
      )}

      {activeTab === 'active' && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Libro</th>
                <th>Lector</th>
                <th>Tipo</th>
                <th>Fecha Inicio</th>
                <th>Fecha Devolución</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {activeLoans.map(loan => (
                <tr key={loan.id}>
                  <td><strong>{loan.bookTitle}</strong></td>
                  <td>{loan.userName}</td>
                  <td><span className={`badge ${loan.type === 'PHYSICAL' ? 'badge-physical' : 'badge-digital'}`}>{loan.type === 'PHYSICAL' ? 'Físico' : 'Digital'}</span></td>
                  <td>{new Date(loan.startDate).toLocaleDateString()}</td>
                  <td>{new Date(loan.dueDate).toLocaleDateString()}</td>
                  <td>
                    {loan.type === 'PHYSICAL' && (
                      <button className="btn btn-sm btn-secondary" onClick={() => handleReturn(loan.id)}>Devolver</button>
                    )}
                  </td>
                </tr>
              ))}
              {activeLoans.length === 0 && (
                <tr><td colSpan="6" className="empty-cell">No hay préstamos activos</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Libro</th>
                <th>Lector</th>
                <th>Tipo</th>
                <th>Fecha Inicio</th>
                <th>Fecha Devolución</th>
              </tr>
            </thead>
            <tbody>
              {returnedLoans.map(loan => (
                <tr key={loan.id}>
                  <td>{loan.bookTitle}</td>
                  <td>{loan.userName}</td>
                  <td><span className={`badge ${loan.type === 'PHYSICAL' ? 'badge-physical' : 'badge-digital'}`}>{loan.type === 'PHYSICAL' ? 'Físico' : 'Digital'}</span></td>
                  <td>{new Date(loan.startDate).toLocaleDateString()}</td>
                  <td>{new Date(loan.returnDate).toLocaleDateString()}</td>
                </tr>
              ))}
              {returnedLoans.length === 0 && (
                <tr><td colSpan="5" className="empty-cell">No hay historial de préstamos</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
