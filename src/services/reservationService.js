const STORAGE_KEY = 'lh_reservations';

function getReservations() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveReservations(reservations) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
}

export function checkExpiredReservations() {
  const reservations = getReservations();
  const now = new Date();
  let changed = false;

  reservations.forEach(r => {
    if (r.status === 'ACTIVE' && new Date(r.expiresAt) < now) {
      r.status = 'EXPIRED';
      changed = true;
    }
  });

  if (changed) saveReservations(reservations);
}

export function getAllReservations() {
  checkExpiredReservations();
  return getReservations();
}

export function getReservationsByUser(userId) {
  checkExpiredReservations();
  return getReservations().filter(r => r.userId === userId);
}

export function getActiveReservationsByUser(userId) {
  checkExpiredReservations();
  return getReservations().filter(r => r.userId === userId && r.status === 'ACTIVE');
}

export function createReservation(bookId, userId, userName, bookTitle) {
  checkExpiredReservations();
  const reservations = getReservations();

  const existing = reservations.find(
    r => r.bookId === bookId && r.userId === userId && r.status === 'ACTIVE'
  );
  if (existing) {
    return { success: false, error: 'Ya tiene una reserva activa para este libro' };
  }

  const now = new Date();
  const expiresAt = new Date(now.getTime() + 48 * 60 * 60 * 1000);

  const reservation = {
    id: String(Date.now()),
    bookId,
    userId,
    userName,
    bookTitle,
    status: 'ACTIVE',
    createdAt: now.toISOString(),
    expiresAt: expiresAt.toISOString(),
  };

  reservations.push(reservation);
  saveReservations(reservations);

  return { success: true, reservation };
}

export function cancelReservation(reservationId) {
  const reservations = getReservations();
  const index = reservations.findIndex(r => r.id === reservationId);
  if (index === -1) return { success: false, error: 'Reserva no encontrada' };

  reservations[index].status = 'CANCELLED';
  saveReservations(reservations);

  return { success: true };
}
