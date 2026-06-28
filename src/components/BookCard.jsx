import { useNavigate } from 'react-router-dom';

export default function BookCard({ book }) {
  const navigate = useNavigate();

  return (
    <div className="book-card" onClick={() => navigate(`/book/${book.id}`)}>
      <div className="book-card-cover">
        <span className="book-card-emoji">📖</span>
      </div>
      <div className="book-card-info">
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">{book.author}</p>
        <span className="book-card-category">{book.category}</span>
        <div className="book-card-availability">
          {book.physicalAvailable && <span className="badge badge-available">Físico ✓</span>}
          {!book.physicalAvailable && <span className="badge badge-unavailable">Físico ✗</span>}
          {book.ebookAvailable && <span className="badge badge-available">Digital ✓</span>}
          {!book.ebookAvailable && <span className="badge badge-unavailable">Digital ✗</span>}
        </div>
      </div>
    </div>
  );
}
