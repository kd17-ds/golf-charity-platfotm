import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AdminApi } from '../../services/api';
import AdminLayout from '../../components/AdminLayout';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Spinner from '../../components/ui/Spinner';
import CharityFormModal from './CharityFormModal';

export default function AdminCharitiesPage() {
  const qc = useQueryClient();
  const [modal, setModal] = useState(null); // null | 'new' | charity-object

  const { data: charities = [], isLoading } = useQuery({ queryKey: ['adminCharities'], queryFn: AdminApi.getCharities });
  const refetch = () => qc.invalidateQueries({ queryKey: ['adminCharities'] });

  const createMut = useMutation({ mutationFn: AdminApi.createCharity, onSuccess: () => { refetch(); setModal(null); } });
  const updateMut = useMutation({
    mutationFn: ({ id, data }) => AdminApi.updateCharity(id, data),
    onSuccess: () => { refetch(); setModal(null); },
  });
  const deleteMut = useMutation({ mutationFn: AdminApi.deleteCharity, onSuccess: refetch });

  const handleSave = (data) => {
    if (modal === 'new') return createMut.mutate(data);
    updateMut.mutate({ id: modal._id, data });
  };

  const handleDelete = (c) => {
    if (window.confirm(`Delete "${c.name}"?`)) deleteMut.mutate(c._id);
  };

  if (isLoading) return <AdminLayout><div className="flex justify-center py-16"><Spinner size="lg" /></div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Charities</h1>
        <Button size="sm" onClick={() => setModal('new')}>+ Add Charity</Button>
      </div>

      {charities.length === 0 ? (
        <Card><p className="text-gray-500 text-sm text-center py-4">No charities yet.</p></Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {charities.map(c => (
            <Card key={c._id} className="flex flex-col gap-3">
              {c.imageUrl && (
                <img src={c.imageUrl} alt={c.name}
                  className="w-full h-32 object-cover rounded-lg border border-gray-700" />
              )}
              <div className="flex items-start justify-between gap-2">
                <p className="text-white font-medium text-sm">{c.name}</p>
                <div className="flex gap-1 flex-wrap shrink-0">
                  {c.isFeatured && <Badge variant="success">Featured</Badge>}
                  <Badge variant={c.isActive ? 'info' : 'gray'}>{c.isActive ? 'Active' : 'Inactive'}</Badge>
                </div>
              </div>
              <p className="text-emerald-400 text-xs">£{(c.totalContributed ?? 0).toLocaleString()} contributed</p>
              <div className="flex gap-2 mt-auto">
                <Button size="sm" variant="secondary" onClick={() => setModal(c)} className="flex-1">Edit</Button>
                <Button size="sm" variant="danger" loading={deleteMut.isPending} onClick={() => handleDelete(c)} className="flex-1">Delete</Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <CharityFormModal
        charity={modal}
        onClose={() => setModal(null)}
        onSave={handleSave}
        loading={createMut.isPending || updateMut.isPending}
      />
    </AdminLayout>
  );
}
