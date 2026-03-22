import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { AuthApi } from '../services/api';
import useAuthStore from '../stores/authStore';
import OverviewTab  from './dashboard/OverviewTab';
import ScoresTab    from './dashboard/ScoresTab';
import DrawsTab     from './dashboard/DrawsTab';
import CharityTab   from './dashboard/CharityTab';
import WinningsTab  from './dashboard/WinningsTab';

const TABS = [
  { id: 'overview',  label: 'Overview',      icon: '🏠' },
  { id: 'scores',    label: 'My Scores',     icon: '⛳' },
  { id: 'draws',     label: 'Draw Results',  icon: '🎯' },
  { id: 'charity',   label: 'My Charity',    icon: '💚' },
  { id: 'winnings',  label: 'Winnings',      icon: '🏆' },
];

export default function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, setUser } = useAuthStore();
  const [activeTab, setActiveTab] = useState('overview');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (searchParams.get('subscribed') === 'true') {
      setShowSuccess(true);
      AuthApi.me().then(res => setUser(res.data)).catch(() => {});
      setSearchParams({}, { replace: true });
      const t = setTimeout(() => setShowSuccess(false), 5000);
      return () => clearTimeout(t);
    }
  }, []);

  const TAB_CONTENT = { overview: OverviewTab, scores: ScoresTab, draws: DrawsTab, charity: CharityTab, winnings: WinningsTab };
  const ActiveComponent = TAB_CONTENT[activeTab];

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Subscription inactive banner */}
      {user?.subscriptionStatus === 'inactive' && (
        <div className="bg-yellow-500/10 border-b border-yellow-500/30 px-4 py-3 flex items-center justify-between">
          <p className="text-yellow-400 text-sm">Your subscription is inactive. Subscribe to enter draws.</p>
          <Link to="/register" className="text-xs bg-yellow-500 hover:bg-yellow-400 text-black font-medium px-3 py-1.5 rounded-lg transition-colors">
            Subscribe Now
          </Link>
        </div>
      )}

      {/* Success banner */}
      {showSuccess && (
        <div className="bg-emerald-500/10 border-b border-emerald-500/30 px-4 py-3 flex items-center justify-between">
          <p className="text-emerald-400 text-sm font-medium">🎉 Subscription activated! Welcome to GolfGives.</p>
          <button onClick={() => setShowSuccess(false)} className="text-emerald-400/60 hover:text-emerald-400 text-lg ml-4">✕</button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-8">
        {/* Sidebar — desktop */}
        <aside className="hidden lg:flex flex-col gap-1 w-52 shrink-0">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest px-3 mb-2">Dashboard</p>
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={[
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left w-full',
                activeTab === tab.id
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800',
              ].join(' ')}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 pb-24 lg:pb-0">
          <ActiveComponent />
        </main>
      </div>

      {/* Bottom tab bar — mobile */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-gray-900 border-t border-gray-800 flex z-30">
        {TABS.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={[
              'flex-1 flex flex-col items-center justify-center py-2.5 text-xs gap-0.5 transition-colors',
              activeTab === tab.id ? 'text-emerald-400' : 'text-gray-500',
            ].join(' ')}
          >
            <span className="text-lg leading-none">{tab.icon}</span>
            <span className="hidden sm:block">{tab.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
