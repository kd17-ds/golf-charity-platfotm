import { useQuery } from '@tanstack/react-query';
import { AdminApi } from '../../services/api';
import AdminLayout from '../../components/AdminLayout';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';

const STATS = [
  { key: 'totalUsers',            icon: '👥', label: 'Total Users' },
  { key: 'activeSubscribers',     icon: '✅', label: 'Active Subscribers' },
  { key: 'totalDraws',            icon: '🎯', label: 'Draws Run' },
  { key: 'totalWinners',          icon: '🏆', label: 'Total Winners' },
  { key: 'totalCharityContributed', icon: '💚', label: 'Charity Contributed', prefix: '£' },
];

export default function AdminPage() {
  const { data, isLoading } = useQuery({ queryKey: ['analytics'], queryFn: AdminApi.getAnalytics });

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard Overview</h1>

      {isLoading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {STATS.map(stat => (
            <Card key={stat.key} className="border-emerald-500/20 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{stat.icon}</span>
                <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">{stat.label}</p>
              </div>
              <p className="text-3xl font-bold text-white">
                {stat.prefix ?? ''}{data?.[stat.key] ?? 0}
              </p>
            </Card>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
