import { useQuery } from '@tanstack/react-query';
import { UserApi } from '../../services/api';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function verifyBadge(status) {
  if (status === 'approved') return <Badge variant="success">Approved</Badge>;
  if (status === 'rejected') return <Badge variant="danger">Rejected</Badge>;
  return <Badge variant="warning">Pending</Badge>;
}

export default function WinningsTab() {
  const { data: winnings = [], isLoading } = useQuery({ queryKey: ['winnings'], queryFn: UserApi.getWinnings });

  const totalWon = winnings.reduce((s, w) => s + (w.prizeAmount || 0), 0);

  if (isLoading) return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">My Winnings</h1>
        <p className="text-gray-400 text-sm">{winnings.length} win{winnings.length !== 1 ? 's' : ''} recorded</p>
      </div>

      {/* Summary */}
      <Card className="flex items-center gap-4 bg-emerald-500/5 border-emerald-500/30">
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-1">Total Won</p>
          <p className="text-3xl font-bold text-emerald-400">£{totalWon.toFixed(2)}</p>
        </div>
      </Card>

      {winnings.length === 0 ? (
        <Card><p className="text-gray-500 text-sm text-center py-4">No winnings yet. Keep entering scores!</p></Card>
      ) : (
        <div className="flex flex-col gap-3">
          {winnings.map(w => {
            const draw = w.drawId;
            const month = draw ? MONTH_NAMES[(draw.month ?? 1) - 1] : '—';
            const year  = draw?.year ?? '—';
            return (
              <Card key={w._id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-white font-medium">{month} {year}</p>
                  <p className="text-sm text-gray-400">{w.matchType}-match win</p>
                </div>
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-emerald-400 font-bold">£{(w.prizeAmount ?? 0).toFixed(2)}</span>
                  {verifyBadge(w.verificationStatus)}
                  <Badge variant={w.paymentStatus === 'paid' ? 'success' : 'gray'}>{w.paymentStatus}</Badge>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
