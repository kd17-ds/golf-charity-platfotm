import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuthStore from '../stores/authStore';
import { AuthApi } from '../services/api';
import Button from './ui/Button';

export default function Navbar() {
  const { user, isAuthenticated, clearUser } = useAuthStore();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    try { await AuthApi.logout(); } catch (_) { /* ignore */ }
    clearUser();
    navigate('/login');
  };

  return (
    <nav className="sticky top-0 z-40 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-white tracking-tight">
          Golf<span className="text-emerald-400">Gives</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          <Link to="/charities" className="text-sm text-gray-400 hover:text-white transition-colors">
            Charities
          </Link>
          {isAuthenticated && (
            <Link to="/dashboard" className="text-sm text-gray-400 hover:text-white transition-colors">
              Dashboard
            </Link>
          )}
          {user?.role === 'admin' && (
            <Link to="/admin" className="text-sm text-emerald-400 hover:text-emerald-300 transition-colors font-medium">
              Admin
            </Link>
          )}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-gray-400">{user?.name}</span>
              <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">Login</Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-gray-400 hover:text-white transition-colors"
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle menu"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-800 px-4 py-4 flex flex-col gap-3 bg-gray-950">
          <Link to="/charities" onClick={() => setMenuOpen(false)} className="text-sm text-gray-300 hover:text-white">Charities</Link>
          {isAuthenticated && (
            <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="text-sm text-gray-300 hover:text-white">Dashboard</Link>
          )}
          {user?.role === 'admin' && (
            <Link to="/admin" onClick={() => setMenuOpen(false)} className="text-sm text-emerald-400 hover:text-emerald-300 font-medium">Admin Panel</Link>
          )}
          {isAuthenticated ? (
            <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}><Button variant="secondary" size="sm" className="w-full">Login</Button></Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}><Button size="sm" className="w-full">Get Started</Button></Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
