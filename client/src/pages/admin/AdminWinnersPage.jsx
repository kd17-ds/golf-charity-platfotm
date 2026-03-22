import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AdminApi } from '../../services/api';
import AdminLayout from '../../components/AdminLayout';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const FILTERS = ['All', 'Pending', 'Approved', 'Paid'];

function verifyVariant(s) { return s === 'approved' ? 'success' : s === 'rejected' ? 'danger' : 'warning'; }
function matchVariant(n)  { return n === 5 ? 'success' : n === 4 ? 'info' : 'gray'; }

export default function AdminWinnersPage() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState('All');

  const { data: winners = [], isLoading } = useQuery({ queryKey: ['adminWinners'], queryFn: AdminApi.getWinners });
  const refetch = () => qc.invalidateQueries({ queryKey: ['adminWinners'] });

  const verifyMut = useMutation({ mutationFn: ({ id, s }) => AdminApi.verifyWinner(id, s), onSuccess: refetch });
  const payoutMut = useMutation({ mutationFn: AdminApi.payoutWinner, onSuccess: refetch });

  const filtered = winners.filter(w => {
    if (filter === 'Pending')  return w.verificationStatus === 'pending';
    if (filter === 'Approved') return w.verificationStatus === 'approved';
    if (filter === 'Paid')     return w.paymentStatus === 'paid';
    return true;
  });

  if (isLoading) return <AdminLayout><div className="flex justify-center py-16"><Spinner size="lg" /></div></AdminLayout>;

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-white mb-4">Winners</h1>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {FILTERS.map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === f ? 'bg-emerald-500 text-white' : 'bg-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <Card><p className="text-gray-500 text-sm text-center py-4">No winners match this filter.</p></Card>
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map(w => {
            const draw   = w.drawId;
            const month  = draw ? MONTH_NAMES[(draw.month ?? 1) - 1] : '—';
            const isPending  = w.verificationStatus === 'pending';
            const canPayout  = w.verificationStatus === 'approved' && w.paymentStatus === 'pending';

            return (
              <Card key={w._id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <p className="text-white font-medium">{w.userId?.name ?? '—'}</p>
                  <p className="text-gray-400 text-xs">{w.userId?.email ?? ''}</p>
                  <p className="text-gray-400 text-xs">{month} {draw?.year ?? ''}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={matchVariant(w.matchType)}>{w.matchType}-match</Badge>
                  <span className="text-white font-medium text-sm">£{(w.prizeAmount ?? 0).toFixed(2)}</span>
                  <Badge variant={verifyVariant(w.verificationStatus)}>{w.verificationStatus}</Badge>
                  <Badge variant={w.paymentStatus === 'paid' ? 'success' : 'warning'}>{w.paymentStatus}</Badge>
                </div>

                <div className="flex gap-2 flex-wrap shrink-0">
                  {isPending && (
                    <>
                      <Button size="sm" loading={verifyMut.isPending}
                        onClick={() => verifyMut.mutate({ id: w._id, s: 'approved' })}>✅ Approve</Button>
                      <Button size="sm" variant="danger" loading={verifyMut.isPending}
                        onClick={() => verifyMut.mutate({ id: w._id, s: 'rejected' })}>❌ Reject</Button>
                    </>
                  )}
                  {canPayout && (
                    <Button size="sm" variant="secondary" loading={payoutMut.isPending}
                      onClick={() => payoutMut.mutate(w._id)}>💰 Mark Paid</Button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </AdminLayout>
  );
}
