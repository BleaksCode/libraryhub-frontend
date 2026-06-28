const CATEGORIES = [
  'Ficción', 'Ciencia', 'Historia', 'Tecnología', 'Matemáticas',
  'Literatura', 'Filosofía', 'Arte', 'Medicina', 'Derecho'
];

const SEED_BOOKS = [
  { id: '1', title: 'Cien años de soledad', author: 'Gabriel García Márquez', isbn: '9780307474728', category: 'Ficción', physicalAvailable: true, ebookAvailable: true, description: 'Una de las obras más importantes de la literatura latinoamericana.' },
  { id: '2', title: 'El principito', author: 'Antoine de Saint-Exupéry', isbn: '9780156012195', category: 'Ficción', physicalAvailable: true, ebookAvailable: true, description: 'Un clásico de la literatura universal con enseñanzas profundas.' },
  { id: '3', title: 'Breve historia del tiempo', author: 'Stephen Hawking', isbn: '9780553380163', category: 'Ciencia', physicalAvailable: true, ebookAvailable: true, description: 'Una introducción accesible a la cosmología moderna.' },
  { id: '4', title: 'Sapiens: De animales a dioses', author: 'Yuval Noah Harari', isbn: '9780062316097', category: 'Historia', physicalAvailable: true, ebookAvailable: false, description: 'Un recorrido por la historia de la humanidad.' },
  { id: '5', title: 'Clean Code', author: 'Robert C. Martin', isbn: '9780132350884', category: 'Tecnología', physicalAvailable: false, ebookAvailable: true, description: 'Guía esencial para escribir código limpio y mantenible.' },
  { id: '6', title: 'El arte de la guerra', author: 'Sun Tzu', isbn: '9781590302255', category: 'Filosofía', physicalAvailable: true, ebookAvailable: true, description: 'Tratado militar chino con aplicaciones en estrategia moderna.' },
  { id: '7', title: 'Don Quijote de la Mancha', author: 'Miguel de Cervantes', isbn: '9780060934347', category: 'Literatura', physicalAvailable: true, ebookAvailable: true, description: 'La obra maestra de la literatura española.' },
  { id: '8', title: 'Cosmos', author: 'Carl Sagan', isbn: '9780345539434', category: 'Ciencia', physicalAvailable: true, ebookAvailable: false, description: 'Un viaje fascinante por el universo.' },
  { id: '9', title: 'Design Patterns', author: 'Gang of Four', isbn: '9780201633610', category: 'Tecnología', physicalAvailable: true, ebookAvailable: true, description: 'Patrones de diseño orientados a objetos reutilizables.' },
  { id: '10', title: 'Cálculo', author: 'James Stewart', isbn: '9781285740621', category: 'Matemáticas', physicalAvailable: true, ebookAvailable: true, description: 'Texto universitario de referencia para cálculo diferencial e integral.' },
  { id: '11', title: 'Historia del arte', author: 'E.H. Gombrich', isbn: '9780714832470', category: 'Arte', physicalAvailable: false, ebookAvailable: true, description: 'La introducción al arte más leída del mundo.' },
  { id: '12', title: 'La República', author: 'Platón', isbn: '9780140455113', category: 'Filosofía', physicalAvailable: true, ebookAvailable: true, description: 'Diálogo filosófico sobre justicia y el estado ideal.' },
  { id: '13', title: 'Introducción a los algoritmos', author: 'Thomas H. Cormen', isbn: '9780262033848', category: 'Tecnología', physicalAvailable: true, ebookAvailable: false, description: 'El texto de referencia más completo sobre algoritmos.' },
  { id: '14', title: 'Anatomía de Gray', author: 'Henry Gray', isbn: '9780702052309', category: 'Medicina', physicalAvailable: true, ebookAvailable: true, description: 'La referencia clásica de anatomía humana.' },
  { id: '15', title: 'El proceso', author: 'Franz Kafka', isbn: '9780805209990', category: 'Literatura', physicalAvailable: true, ebookAvailable: false, description: 'Novela sobre la burocracia y la alienación del individuo.' },
];

const SEED_USERS = [
  { id: '1', name: 'Administrador', email: 'admin@libraryhub.com', password: 'admin123', role: 'ADMIN' },
  { id: '2', name: 'María Bibliotecaria', email: 'biblio@libraryhub.com', password: 'biblio123', role: 'LIBRARIAN' },
  { id: '3', name: 'Carlos Lector', email: 'lector@libraryhub.com', password: 'lector123', role: 'READER' },
];

export function initializeSeedData() {
  if (!localStorage.getItem('lh_initialized')) {
    localStorage.setItem('lh_books', JSON.stringify(SEED_BOOKS));
    localStorage.setItem('lh_users', JSON.stringify(SEED_USERS));
    localStorage.setItem('lh_loans', JSON.stringify([]));
    localStorage.setItem('lh_reservations', JSON.stringify([]));
    localStorage.setItem('lh_initialized', 'true');
  }
}

export { CATEGORIES, SEED_BOOKS };
