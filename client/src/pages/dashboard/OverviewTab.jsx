import { useQuery } from '@tanstack/react-query';
import { ScoresApi, DrawsApi, UserApi } from '../../services/api';
import useAuthStore from '../../stores/authStore';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';

function StatCard({ label, value, sub }) {
  return (
    <Card className="flex flex-col gap-1">
      <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">{label}</p>
      <p className="text-2xl font-bold text-white">{value}</p>
      {sub && <p className="text-xs text-gray-500">{sub}</p>}
    </Card>
  );
}

export default function OverviewTab() {
  const { user } = useAuthStore();

  const { data: scores  = [], isLoading: ls } = useQuery({ queryKey: ['scores'],   queryFn: ScoresApi.getAll });
  const { data: draws   = [], isLoading: ld } = useQuery({ queryKey: ['draws'],    queryFn: DrawsApi.getAll });
  const { data: winnings = [], isLoading: lw } = useQuery({ queryKey: ['winnings'], queryFn: UserApi.getWinnings });

  const totalWon = winnings.reduce((s, w) => s + (w.prizeAmount || 0), 0);
  const renewal  = user?.subscriptionRenewalDate
    ? new Date(user.subscriptionRenewalDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : null;

  if (ls || ld || lw) return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Overview</h1>
        <p className="text-gray-400 text-sm">Welcome back, {user?.name}.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex flex-col gap-1">
          <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">Subscription</p>
          <Badge variant={user?.subscriptionStatus === 'active' ? 'success' : 'warning'}>
            {user?.subscriptionStatus ?? 'inactive'}
          </Badge>
          {renewal && <p className="text-xs text-gray-500 mt-1">Renews {renewal}</p>}
        </Card>
        <StatCard label="Scores Entered" value={scores.length} sub={`of 5 max`} />
        <StatCard label="Draws Entered"  value={draws.length}  sub="published draws" />
        <StatCard label="Total Won"      value={`£${totalWon.toFixed(2)}`} sub={`${winnings.length} win${winnings.length !== 1 ? 's' : ''}`} />
      </div>

      {/* Recent scores preview */}
      <div>
        <h2 className="text-base font-semibold text-white mb-3">Recent Scores</h2>
        {scores.length === 0 ? (
          <Card><p className="text-gray-500 text-sm">No scores yet — head to My Scores to add your first.</p></Card>
        ) : (
          <div className="flex flex-col gap-2">
            {scores.slice(0, 2).map(s => (
              <Card key={s._id} className="flex items-center justify-between py-3">
                <span className="text-2xl font-bold text-emerald-400">{s.value}</span>
                <span className="text-sm text-gray-400">
                  {new Date(s.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
