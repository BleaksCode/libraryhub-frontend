import { getAllBooks } from './bookService';
import { getHistoryByUser } from './loanService';

export function getRecommendations(userId) {
  const history = getHistoryByUser(userId);
  const allBooks = getAllBooks();

  if (history.length === 0) {
    return allBooks
      .filter(b => b.physicalAvailable || b.ebookAvailable)
      .slice(0, 5);
  }

  const borrowedBookIds = new Set(history.map(l => l.bookId));
  const activeBookIds = new Set(
    history.filter(l => l.status === 'ACTIVE').map(l => l.bookId)
  );

  const categoryCount = {};
  history.forEach(loan => {
    const book = allBooks.find(b => b.id === loan.bookId);
    if (book) {
      categoryCount[book.category] = (categoryCount[book.category] || 0) + 1;
    }
  });

  const topCategories = Object.entries(categoryCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([cat]) => cat);

  const recommendations = allBooks
    .filter(book =>
      !activeBookIds.has(book.id) &&
      topCategories.includes(book.category) &&
      !borrowedBookIds.has(book.id)
    )
    .slice(0, 5);

  if (recommendations.length < 5) {
    const remaining = allBooks
      .filter(book =>
        !activeBookIds.has(book.id) &&
        !borrowedBookIds.has(book.id) &&
        !recommendations.find(r => r.id === book.id)
      )
      .slice(0, 5 - recommendations.length);
    recommendations.push(...remaining);
  }

  return recommendations;
}
