import { NavLink } from 'react-router-dom';
import useAuthStore from '../stores/authStore';

const LINKS = [
  { to: '/admin',            label: 'Overview',   icon: '📊', end: true },
  { to: '/admin/users',      label: 'Users',      icon: '👥' },
  { to: '/admin/draws',      label: 'Draws',      icon: '🎯' },
  { to: '/admin/charities',  label: 'Charities',  icon: '💚' },
  { to: '/admin/winners',    label: 'Winners',    icon: '🏆' },
];

function NavItem({ to, label, icon, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        [
          'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
          isActive
            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
            : 'text-gray-400 hover:text-white hover:bg-gray-800',
        ].join(' ')
      }
    >
      <span>{icon}</span>
      <span>{label}</span>
    </NavLink>
  );
}

export default function AdminLayout({ children }) {
  const { user } = useAuthStore();

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Top bar */}
      <div className="border-b border-gray-800 px-4 sm:px-6 py-3 flex items-center justify-between bg-gray-900/60">
        <p className="text-white font-semibold text-sm">Admin Panel</p>
        <p className="text-gray-400 text-sm">{user?.name}</p>
      </div>

      {/* Mobile tab bar */}
      <nav className="lg:hidden flex border-b border-gray-800 overflow-x-auto bg-gray-900/40">
        {LINKS.map(l => (
          <NavLink
            key={l.to}
            to={l.to}
            end={l.end}
            className={({ isActive }) =>
              `flex-shrink-0 flex items-center gap-1.5 px-4 py-3 text-xs font-medium border-b-2 transition-colors ${
                isActive
                  ? 'text-emerald-400 border-emerald-500'
                  : 'text-gray-400 border-transparent hover:text-white'
              }`
            }
          >
            <span>{l.icon}</span> {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
        {/* Desktop sidebar */}
        <aside className="hidden lg:flex flex-col gap-1 w-52 shrink-0">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest px-3 mb-2">Admin</p>
          {LINKS.map(l => <NavItem key={l.to} {...l} />)}
        </aside>

        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
