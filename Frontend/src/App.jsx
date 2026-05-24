// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Імпорт ваших нових сторінок
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import SensorsPage from './pages/SensorsPage';
import AlertsPage from './pages/AlertsPage';
import UsersPage from './pages/UsersPage.jsx';
import ReadingsPage from './pages/ReadingsPage.jsx';
import ProtectedRoute from './components/ProtectedRoute';
import Sidebar from './components/Sidebar';

const DashboardLayout = () => (
  <div className="flex bg-slate-50 min-h-screen">
    <Sidebar />
    <div className="flex-1 overflow-auto">
      <Outlet />
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
          <Route path="/" element={<HomePage />} />

          {/* ПІДКЛЮЧЕННЯ ВАШИХ СТОРІНОК */}
          <Route path="/sensors" element={<SensorsPage />} />
          <Route path="/readings" element={<ReadingsPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/users" element={<UsersPage />} />

          <Route path="/settings" element={<div className="p-8 text-2xl font-bold">Налаштування в розробці...</div>} />
        </Route>

        <Route path="*" element={<div className="p-10 text-center text-2xl">404 - Сторінку не знайдено</div>} />
      </Routes>
    </Router>
  );
}

export default App;