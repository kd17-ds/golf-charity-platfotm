import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AdminApi } from '../../services/api';
import AdminLayout from '../../components/AdminLayout';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import DrawSimulatePanel from './DrawSimulatePanel';

const MONTH_NAMES = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

function statusVariant(s) {
  return s === 'published' ? 'success' : s === 'simulated' ? 'warning' : 'gray';
}

export default function AdminDrawsPage() {
  const qc = useQueryClient();
  const [simResult, setSimResult] = useState(null);
  const [publishMsg, setPublishMsg] = useState('');

  const { data: draws = [], isLoading } = useQuery({ queryKey: ['adminDraws'], queryFn: AdminApi.getDraws });
  const refetch = () => qc.invalidateQueries({ queryKey: ['adminDraws'] });

  const simulateMut = useMutation({
    mutationFn: AdminApi.simulateDraw,
    onSuccess: (data) => { setSimResult(data); setPublishMsg(''); refetch(); },
  });

  const publishMut = useMutation({
    mutationFn: AdminApi.publishDraw,
    onSuccess: (data) => {
      setPublishMsg(`✅ Draw published! ${data.winners?.length ?? 0} winner(s) found.`);
      setSimResult(null);
      refetch();
    },
  });

  const pendingSimulation = draws.find(d => d.status === 'simulated');

  return (
    <AdminLayout>
      <h1 className="text-2xl font-bold text-white mb-6">Draw Management</h1>

      {/* Actions */}
      <Card className="mb-6 flex flex-col gap-4">
        <p className="text-white font-medium text-sm">Run a Draw</p>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" loading={simulateMut.isPending} onClick={() => simulateMut.mutate()}>
            🎲 Simulate Draw
          </Button>
          <Button
            disabled={!pendingSimulation || publishMut.isPending}
            loading={publishMut.isPending}
            onClick={() => pendingSimulation && publishMut.mutate(pendingSimulation._id)}
          >
            🚀 Publish Latest Simulation
          </Button>
        </div>
        {publishMsg && <p className="text-emerald-400 text-sm">{publishMsg}</p>}
      </Card>

      {/* Simulate result panel */}
      <div className="mb-6">
        <DrawSimulatePanel
          result={simResult}
          onPublish={(id) => publishMut.mutate(id)}
          publishing={publishMut.isPending}
        />
      </div>

      {/* History */}
      <h2 className="text-base font-semibold text-white mb-3">Draw History</h2>
      {isLoading ? (
        <div className="flex justify-center py-8"><Spinner /></div>
      ) : draws.length === 0 ? (
        <Card><p className="text-gray-500 text-sm">No draws run yet.</p></Card>
      ) : (
        <div className="flex flex-col gap-3">
          {draws.map(d => (
            <Card key={d._id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-white font-medium">
                  {MONTH_NAMES[(d.month ?? 1) - 1]} {d.year}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {(d.drawnNumbers ?? []).map(n => (
                    <span key={n} className="w-7 h-7 flex items-center justify-center rounded-full bg-gray-800 border border-gray-700 text-gray-300 text-xs font-bold">{n}</span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={statusVariant(d.status)}>{d.status}</Badge>
                <span className="text-xs text-gray-500">{new Date(d.createdAt).toLocaleDateString('en-GB')}</span>
              </div>
            </Card>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
