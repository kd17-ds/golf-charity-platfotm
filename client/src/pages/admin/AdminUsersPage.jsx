import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { AdminApi } from '../../services/api';
import AdminLayout from '../../components/AdminLayout';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Spinner from '../../components/ui/Spinner';
import UserEditModal from './UserEditModal';

export default function AdminUsersPage() {
  const qc = useQueryClient();
  const [search, setSearch]   = useState('');
  const [editing, setEditing] = useState(null);

  const { data: users = [], isLoading } = useQuery({ queryKey: ['adminUsers'], queryFn: AdminApi.getUsers });
  const refetch = () => qc.invalidateQueries({ queryKey: ['adminUsers'] });

  const deleteMut = useMutation({ mutationFn: AdminApi.deleteUser, onSuccess: refetch });
  const editMut   = useMutation({
    mutationFn: ({ id, data }) => AdminApi.updateUser(id, data),
    onSuccess: () => { refetch(); setEditing(null); },
  });

  const filtered = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (u) => {
    if (window.confirm(`Delete ${u.name}? This also removes their scores.`)) deleteMut.mutate(u._id);
  };

  if (isLoading) return <AdminLayout><div className="flex justify-center py-16"><Spinner size="lg" /></div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold text-white">Users</h1>
          <span className="text-sm text-gray-400 bg-gray-800 px-2.5 py-0.5 rounded-full">{users.length}</span>
        </div>
        <div className="w-64"><Input placeholder="Search name or email…" value={search} onChange={e => setSearch(e.target.value)} /></div>
      </div>

      {/* Desktop table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800 text-gray-400 text-xs uppercase tracking-wide">
              {['Name','Email','Plan','Status','Role','Joined',''].map(h => (
                <th key={h} className="text-left py-3 px-2 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/50">
            {filtered.map(u => (
              <tr key={u._id} className="hover:bg-gray-900/40 transition-colors">
                <td className="py-3 px-2 text-white font-medium">{u.name}</td>
                <td className="py-3 px-2 text-gray-400">{u.email}</td>
                <td className="py-3 px-2 text-gray-400 capitalize">{u.subscriptionPlan ?? '—'}</td>
                <td className="py-3 px-2"><Badge variant={u.subscriptionStatus === 'active' ? 'success' : 'warning'}>{u.subscriptionStatus}</Badge></td>
                <td className="py-3 px-2"><Badge variant={u.role === 'admin' ? 'info' : 'gray'}>{u.role}</Badge></td>
                <td className="py-3 px-2 text-gray-400">{new Date(u.createdAt).toLocaleDateString('en-GB')}</td>
                <td className="py-3 px-2">
                  <div className="flex gap-1">
                    <Button size="sm" variant="ghost" onClick={() => setEditing(u)}>✏️</Button>
                    <Button size="sm" variant="danger" loading={deleteMut.isPending} onClick={() => handleDelete(u)}>🗑️</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden flex flex-col gap-3">
        {filtered.map(u => (
          <Card key={u._id} className="flex flex-col gap-2">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white font-medium">{u.name}</p>
                <p className="text-gray-400 text-xs">{u.email}</p>
              </div>
              <div className="flex gap-1">
                <Button size="sm" variant="ghost" onClick={() => setEditing(u)}>✏️</Button>
                <Button size="sm" variant="danger" onClick={() => handleDelete(u)}>🗑️</Button>
              </div>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Badge variant={u.subscriptionStatus === 'active' ? 'success' : 'warning'}>{u.subscriptionStatus}</Badge>
              <Badge variant={u.role === 'admin' ? 'info' : 'gray'}>{u.role}</Badge>
            </div>
          </Card>
        ))}
      </div>

      <UserEditModal
        user={editing}
        onClose={() => setEditing(null)}
        onSave={(data) => editMut.mutate({ id: editing._id, data })}
        loading={editMut.isPending}
      />
    </AdminLayout>
  );
}
