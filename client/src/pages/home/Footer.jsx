import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-950 py-8 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm">
          Golf<span className="text-emerald-400">Gives</span> © {new Date().getFullYear()}
        </p>
        <div className="flex items-center gap-6">
          <Link to="/charities" className="text-sm text-gray-500 hover:text-white transition-colors">Charities</Link>
          <Link to="/login"     className="text-sm text-gray-500 hover:text-white transition-colors">Login</Link>
          <Link to="/register"  className="text-sm text-gray-500 hover:text-white transition-colors">Register</Link>
        </div>
      </div>
    </footer>
  );
}
