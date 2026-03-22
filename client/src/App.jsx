import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import useAuthStore from './stores/authStore';
import { AuthApi } from './services/api';
import Spinner from './components/ui/Spinner';
import Navbar from './components/Navbar';
import { ProtectedRoute, AdminRoute } from './components/ProtectedRoute';

import HomePage            from './pages/HomePage';
import LoginPage           from './pages/LoginPage';
import RegisterPage        from './pages/RegisterPage';
import CharitiesPage       from './pages/CharitiesPage';
import CharityDetailPage   from './pages/CharityDetailPage';
import DashboardPage       from './pages/DashboardPage';
import AdminPage           from './pages/admin/AdminPage';
import AdminUsersPage      from './pages/admin/AdminUsersPage';
import AdminDrawsPage      from './pages/admin/AdminDrawsPage';
import AdminCharitiesPage  from './pages/admin/AdminCharitiesPage';
import AdminWinnersPage    from './pages/admin/AdminWinnersPage';

export default function App() {
  const { setUser, clearUser, isLoading } = useAuthStore();

  useEffect(() => {
    AuthApi.me()
      .then(res => setUser(res.data))
      .catch(() => clearUser());
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-950">
        <Spinner size="lg" />
      </div>
    );
  }

  const A = (Page) => <AdminRoute><Page /></AdminRoute>;

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Navbar />
      <Routes>
        <Route path="/"              element={<HomePage />} />
        <Route path="/login"         element={<LoginPage />} />
        <Route path="/register"      element={<RegisterPage />} />
        <Route path="/charities"     element={<CharitiesPage />} />
        <Route path="/charities/:id" element={<CharityDetailPage />} />
        <Route path="/dashboard"     element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />

        <Route path="/admin"            element={A(AdminPage)} />
        <Route path="/admin/users"      element={A(AdminUsersPage)} />
        <Route path="/admin/draws"      element={A(AdminDrawsPage)} />
        <Route path="/admin/charities"  element={A(AdminCharitiesPage)} />
        <Route path="/admin/winners"    element={A(AdminWinnersPage)} />
      </Routes>
    </div>
  );
}
