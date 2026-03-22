import { useQuery } from '@tanstack/react-query';
import { DrawsApi, UserApi } from '../../services/api';
import Badge from '../../components/ui/Badge';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function matchBadge(matchType) {
  if (matchType === 5) return <Badge variant="success">🏆 Jackpot Winner!</Badge>;
  if (matchType === 4) return <Badge variant="info">🥈 4 Match Winner!</Badge>;
  if (matchType === 3) return <Badge variant="warning">🥉 3 Match Winner!</Badge>;
  return <Badge variant="gray">No Match</Badge>;
}

export default function DrawsTab() {
  const { data: draws    = [], isLoading: ld } = useQuery({ queryKey: ['draws'],    queryFn: DrawsApi.getAll });
  const { data: winnings = [], isLoading: lw } = useQuery({ queryKey: ['winnings'], queryFn: UserApi.getWinnings });

  // Map drawId → winner for quick lookup
  const winMap = Object.fromEntries(winnings.map(w => [w.drawId?._id ?? w.drawId, w]));

  if (ld || lw) return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Monthly Draw Results</h1>
        <p className="text-gray-400 text-sm">{draws.length} published draw{draws.length !== 1 ? 's' : ''}</p>
      </div>

      {draws.length === 0 ? (
        <Card><p className="text-gray-500 text-sm text-center py-4">No draws have been run yet.</p></Card>
      ) : (
        <div className="flex flex-col gap-4">
          {draws.map(draw => {
            const winner = winMap[draw._id];
            return (
              <Card key={draw._id} className="flex flex-col gap-4">
                <div className="flex items-start justify-between flex-wrap gap-2">
                  <h3 className="text-white font-semibold">
                    {MONTH_NAMES[(draw.month ?? 1) - 1]} {draw.year}
                  </h3>
                  {matchBadge(winner?.matchType)}
                </div>

                {/* Drawn numbers */}
                <div>
                  <p className="text-xs text-gray-500 mb-2 uppercase tracking-wide">Drawn Numbers</p>
                  <div className="flex flex-wrap gap-2">
                    {(draw.drawnNumbers ?? []).map(n => (
                      <span
                        key={n}
                        className="w-9 h-9 flex items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 text-sm font-bold"
                      >
                        {n}
                      </span>
                    ))}
                  </div>
                </div>

                {winner && (
                  <div className="text-sm text-gray-400 border-t border-gray-800 pt-3">
                    Prize: <span className="text-white font-medium">£{(winner.prizeAmount ?? 0).toFixed(2)}</span>
                    {' · '}Payment: <Badge variant={winner.paymentStatus === 'paid' ? 'success' : 'gray'}>{winner.paymentStatus}</Badge>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
