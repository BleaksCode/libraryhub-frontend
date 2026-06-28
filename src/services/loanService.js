import { updateBookAvailability } from './bookService';

const STORAGE_KEY = 'lh_loans';

function getLoans() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveLoans(loans) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(loans));
}

export function getAllLoans() {
  return getLoans();
}

export function getActiveLoansByUser(userId) {
  return getLoans().filter(l => l.userId === userId && l.status === 'ACTIVE');
}

export function getLoansByUser(userId) {
  return getLoans();
}

export function getHistoryByUser(userId) {
  return getLoans().filter(l => l.userId === userId);
}

export function createPhysicalLoan(bookId, userId, userName, bookTitle) {
  const loans = getLoans();
  const activeUserLoans = loans.filter(l => l.userId === userId && l.status === 'ACTIVE');

  if (activeUserLoans.length >= 5) {
    return { success: false, error: 'El lector ha alcanzado el límite de 5 préstamos activos' };
  }

  const activeBookLoan = loans.find(l => l.bookId === bookId && l.status === 'ACTIVE' && l.type === 'PHYSICAL');
  if (activeBookLoan) {
    return { success: false, error: 'Este libro físico ya está prestado a otro lector' };
  }

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 14);

  const loan = {
    id: String(Date.now()),
    bookId,
    userId,
    userName,
    bookTitle,
    type: 'PHYSICAL',
    status: 'ACTIVE',
    startDate: new Date().toISOString(),
    dueDate: dueDate.toISOString(),
    returnDate: null,
  };

  loans.push(loan);
  saveLoans(loans);
  updateBookAvailability(bookId, false);

  return { success: true, loan };
}

export function createDigitalLoan(bookId, userId, userName, bookTitle) {
  const loans = getLoans();
  const activeUserLoans = loans.filter(l => l.userId === userId && l.status === 'ACTIVE');

  if (activeUserLoans.length >= 5) {
    return { success: false, error: 'Ha alcanzado el límite de 5 préstamos activos' };
  }

  const alreadyBorrowed = loans.find(
    l => l.bookId === bookId && l.userId === userId && l.status === 'ACTIVE' && l.type === 'DIGITAL'
  );
  if (alreadyBorrowed) {
    return { success: false, error: 'Ya tiene este libro digital en préstamo' };
  }

  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + 14);

  const loan = {
    id: String(Date.now()),
    bookId,
    userId,
    userName,
    bookTitle,
    type: 'DIGITAL',
    status: 'ACTIVE',
    startDate: new Date().toISOString(),
    dueDate: dueDate.toISOString(),
    returnDate: null,
  };

  loans.push(loan);
  saveLoans(loans);

  return { success: true, loan };
}

export function returnBook(loanId) {
  const loans = getLoans();
  const index = loans.findIndex(l => l.id === loanId);
  if (index === -1) return { success: false, error: 'Préstamo no encontrado' };

  loans[index].status = 'RETURNED';
  loans[index].returnDate = new Date().toISOString();

  if (loans[index].type === 'PHYSICAL') {
    updateBookAvailability(loans[index].bookId, true);
  }

  saveLoans(loans);
  return { success: true };
}
