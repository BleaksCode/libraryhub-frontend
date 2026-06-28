import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { initializeSeedData } from './data/seedData';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import CatalogPage from './pages/CatalogPage';
import BookDetailPage from './pages/BookDetailPage';
import AdminCatalogPage from './pages/AdminCatalogPage';
import LoanManagementPage from './pages/LoanManagementPage';
import MyLoansPage from './pages/MyLoansPage';
import MyReservationsPage from './pages/MyReservationsPage';

initializeSeedData();

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            <Route path="/" element={
              <ProtectedRoute><DashboardPage /></ProtectedRoute>
            } />

            <Route path="/catalog" element={
              <ProtectedRoute><CatalogPage /></ProtectedRoute>
            } />

            <Route path="/book/:id" element={
              <ProtectedRoute><BookDetailPage /></ProtectedRoute>
            } />

            <Route path="/admin/catalog" element={
              <ProtectedRoute roles={['ADMIN']}><AdminCatalogPage /></ProtectedRoute>
            } />

            <Route path="/loan-management" element={
              <ProtectedRoute roles={['LIBRARIAN', 'ADMIN']}><LoanManagementPage /></ProtectedRoute>
            } />

            <Route path="/my-loans" element={
              <ProtectedRoute roles={['READER']}><MyLoansPage /></ProtectedRoute>
            } />

            <Route path="/my-reservations" element={
              <ProtectedRoute roles={['READER']}><MyReservationsPage /></ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
