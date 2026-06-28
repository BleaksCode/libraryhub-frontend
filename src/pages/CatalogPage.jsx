import { useState, useEffect } from 'react';
import { getAllBooks, searchBooks } from '../services/bookService';
import BookCard from '../components/BookCard';
import { CATEGORIES } from '../data/seedData';

export default function CatalogPage() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');

  useEffect(() => {
    loadBooks();
  }, []);

  function loadBooks() {
    setBooks(getAllBooks());
  }

  function handleSearch(e) {
    const value = e.target.value;
    setQuery(value);
    if (value.trim()) {
      let results = searchBooks(value);
      if (categoryFilter) results = results.filter(b => b.category === categoryFilter);
      setBooks(results);
    } else {
      let all = getAllBooks();
      if (categoryFilter) all = all.filter(b => b.category === categoryFilter);
      setBooks(all);
    }
  }

  function handleCategoryFilter(cat) {
    setCategoryFilter(cat);
    let results = query.trim() ? searchBooks(query) : getAllBooks();
    if (cat) results = results.filter(b => b.category === cat);
    setBooks(results);
  }

  return (
    <div className="catalog-page">
      <div className="page-header">
        <h1>📚 Catálogo de Libros</h1>
        <p>{books.length} libros encontrados</p>
      </div>

      <div className="catalog-filters">
        <div className="search-box">
          <input
            type="text"
            placeholder="Buscar por título, autor, ISBN o categoría..."
            value={query}
            onChange={handleSearch}
          />
        </div>

        <div className="category-filters">
          <button
            className={`btn btn-filter ${!categoryFilter ? 'active' : ''}`}
            onClick={() => handleCategoryFilter('')}
          >
            Todos
          </button>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              className={`btn btn-filter ${categoryFilter === cat ? 'active' : ''}`}
              onClick={() => handleCategoryFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="books-grid">
        {books.map(book => (
          <BookCard key={book.id} book={book} />
        ))}
        {books.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">🔍</span>
            <p>No se encontraron libros con esos criterios</p>
          </div>
        )}
      </div>
    </div>
  );
}
