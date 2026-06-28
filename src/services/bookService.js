const STORAGE_KEY = 'lh_books';

function getBooks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
}

export function getAllBooks() {
  return getBooks();
}

export function getBookById(id) {
  return getBooks().find(b => b.id === id) || null;
}

export function searchBooks(query) {
  const q = query.toLowerCase();
  return getBooks().filter(b =>
    b.title.toLowerCase().includes(q) ||
    b.author.toLowerCase().includes(q) ||
    b.isbn.includes(q) ||
    b.category.toLowerCase().includes(q)
  );
}

export function createBook(bookData) {
  const books = getBooks();
  if (books.find(b => b.isbn === bookData.isbn)) {
    return { success: false, error: 'Ya existe un libro con ese ISBN' };
  }
  const newBook = { id: String(Date.now()), ...bookData };
  books.push(newBook);
  saveBooks(books);
  return { success: true, book: newBook };
}

export function updateBook(id, bookData) {
  const books = getBooks();
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return { success: false, error: 'Libro no encontrado' };
  const duplicateIsbn = books.find(b => b.isbn === bookData.isbn && b.id !== id);
  if (duplicateIsbn) return { success: false, error: 'Ya existe otro libro con ese ISBN' };
  books[index] = { ...books[index], ...bookData };
  saveBooks(books);
  return { success: true, book: books[index] };
}

export function deleteBook(id) {
  const loans = JSON.parse(localStorage.getItem('lh_loans') || '[]');
  const hasActiveLoans = loans.some(l => l.bookId === id && l.status === 'ACTIVE');
  if (hasActiveLoans) {
    return { success: false, error: 'No se puede eliminar: el libro tiene préstamos activos' };
  }
  const books = getBooks();
  const filtered = books.filter(b => b.id !== id);
  saveBooks(filtered);
  return { success: true };
}

export function updateBookAvailability(bookId, physicalAvailable) {
  const books = getBooks();
  const index = books.findIndex(b => b.id === bookId);
  if (index !== -1) {
    books[index].physicalAvailable = physicalAvailable;
    saveBooks(books);
  }
}
