import { useState, useEffect } from 'react';
import { getAllBooks, createBook, updateBook, deleteBook } from '../services/bookService';
import { CATEGORIES } from '../data/seedData';
import Modal from '../components/Modal';

const EMPTY_FORM = { title: '', author: '', isbn: '', category: '', description: '', physicalAvailable: true, ebookAvailable: false };

export default function AdminCatalogPage() {
  const [books, setBooks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [message, setMessage] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => { loadBooks(); }, []);

  function loadBooks() { setBooks(getAllBooks()); }

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  }

  function openCreate() {
    setEditingBook(null);
    setForm(EMPTY_FORM);
    setMessage(null);
    setIsModalOpen(true);
  }

  function openEdit(book) {
    setEditingBook(book);
    setForm({ title: book.title, author: book.author, isbn: book.isbn, category: book.category, description: book.description || '', physicalAvailable: book.physicalAvailable, ebookAvailable: book.ebookAvailable });
    setMessage(null);
    setIsModalOpen(true);
  }

  function handleSubmit(e) {
    e.preventDefault();
    let result;
    if (editingBook) {
      result = updateBook(editingBook.id, form);
    } else {
      result = createBook(form);
    }
    if (result.success) {
      loadBooks();
      setIsModalOpen(false);
      setMessage({ type: 'success', text: editingBook ? 'Libro actualizado' : 'Libro creado exitosamente' });
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  }

  function handleDelete(book) {
    if (!window.confirm(`¿Eliminar "${book.title}"?`)) return;
    const result = deleteBook(book.id);
    if (result.success) {
      loadBooks();
      setMessage({ type: 'success', text: 'Libro eliminado' });
    } else {
      setMessage({ type: 'error', text: result.error });
    }
  }

  const filteredBooks = searchQuery
    ? books.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase()) || b.author.toLowerCase().includes(searchQuery.toLowerCase()) || b.isbn.includes(searchQuery))
    : books;

  return (
    <div className="admin-catalog-page">
      <div className="page-header">
        <div>
          <h1>⚙️ Gestionar Catálogo</h1>
          <p>{books.length} libros en el catálogo</p>
        </div>
        <button className="btn btn-primary" onClick={openCreate}>+ Nuevo Libro</button>
      </div>

      {message && !isModalOpen && (
        <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>{message.text}</div>
      )}

      <div className="search-box" style={{ marginBottom: '1.5rem' }}>
        <input type="text" placeholder="Buscar en el catálogo..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Título</th>
              <th>Autor</th>
              <th>ISBN</th>
              <th>Categoría</th>
              <th>Físico</th>
              <th>Digital</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map(book => (
              <tr key={book.id}>
                <td><strong>{book.title}</strong></td>
                <td>{book.author}</td>
                <td><code>{book.isbn}</code></td>
                <td><span className="book-card-category">{book.category}</span></td>
                <td>{book.physicalAvailable ? <span className="badge badge-available">✓</span> : <span className="badge badge-unavailable">✗</span>}</td>
                <td>{book.ebookAvailable ? <span className="badge badge-available">✓</span> : <span className="badge badge-unavailable">✗</span>}</td>
                <td>
                  <div className="table-actions">
                    <button className="btn btn-sm btn-ghost" onClick={() => openEdit(book)}>✏️</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(book)}>🗑️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingBook ? 'Editar Libro' : 'Nuevo Libro'}>
        <form onSubmit={handleSubmit} className="modal-form">
          {message && isModalOpen && (
            <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>{message.text}</div>
          )}
          <div className="form-group">
            <label>Título</label>
            <input name="title" value={form.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Autor</label>
            <input name="author" value={form.author} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>ISBN (13 dígitos)</label>
            <input name="isbn" value={form.isbn} onChange={handleChange} required pattern="\d{13}" title="El ISBN debe tener 13 dígitos" />
          </div>
          <div className="form-group">
            <label>Categoría</label>
            <select name="category" value={form.category} onChange={handleChange} required>
              <option value="">Seleccionar...</option>
              {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Descripción</label>
            <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
          </div>
          <div className="form-row">
            <label className="checkbox-label">
              <input type="checkbox" name="physicalAvailable" checked={form.physicalAvailable} onChange={handleChange} />
              Ejemplar físico disponible
            </label>
            <label className="checkbox-label">
              <input type="checkbox" name="ebookAvailable" checked={form.ebookAvailable} onChange={handleChange} />
              Versión digital disponible
            </label>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setIsModalOpen(false)}>Cancelar</button>
            <button type="submit" className="btn btn-primary">{editingBook ? 'Guardar Cambios' : 'Crear Libro'}</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
