import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ScoresApi } from '../../services/api';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import ScoreModal from './ScoreModal';

export default function ScoresTab() {
  const qc = useQueryClient();
  const [modal, setModal]   = useState(null); // null | 'add' | score-object (edit)
  const [deleting, setDeleting] = useState(null);

  const { data: scores = [], isLoading } = useQuery({ queryKey: ['scores'], queryFn: ScoresApi.getAll });

  const refetch = () => qc.invalidateQueries({ queryKey: ['scores'] });

  const addMut = useMutation({
    mutationFn: ScoresApi.add,
    onSuccess: () => { refetch(); setModal(null); },
  });
  const editMut = useMutation({
    mutationFn: ({ id, data }) => ScoresApi.update(id, data),
    onSuccess: () => { refetch(); setModal(null); },
  });
  const deleteMut = useMutation({
    mutationFn: ScoresApi.delete,
    onSuccess: () => { refetch(); setDeleting(null); },
  });

  const handleSubmit = (data) => {
    if (modal === 'add') return addMut.mutate(data);
    editMut.mutate({ id: modal._id, data });
  };

  const confirmDelete = (score) => {
    if (window.confirm(`Delete score ${score.value}? This cannot be undone.`)) {
      setDeleting(score._id);
      deleteMut.mutate(score._id);
    }
  };

  if (isLoading) return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-white">My Scores</h1>
          <Badge variant="info">{scores.length}/5</Badge>
        </div>
        <Button size="sm" onClick={() => setModal('add')}>+ Add Score</Button>
      </div>

      {scores.length === 5 && (
        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-4 py-3 text-sm text-yellow-400">
          ⚠️ Adding a new score will remove your oldest score.
        </div>
      )}

      {scores.length === 0 ? (
        <Card><p className="text-gray-500 text-sm text-center py-4">No scores yet. Add your first score!</p></Card>
      ) : (
        <div className="flex flex-col gap-3">
          {scores.map(score => (
            <Card key={score._id} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-3xl font-bold text-emerald-400 w-10 text-center">{score.value}</span>
                <span className="text-sm text-gray-400">
                  {new Date(score.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => setModal(score)}>✏️</Button>
                <Button
                  variant="danger"
                  size="sm"
                  loading={deleting === score._id}
                  onClick={() => confirmDelete(score)}
                >
                  🗑️
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <ScoreModal
        isOpen={modal !== null}
        onClose={() => setModal(null)}
        initial={modal === 'add' ? null : modal}
        onSubmit={handleSubmit}
        loading={addMut.isPending || editMut.isPending}
      />
    </div>
  );
}
