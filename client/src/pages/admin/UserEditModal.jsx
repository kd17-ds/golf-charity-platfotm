import { useState, useEffect } from 'react';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function UserEditModal({ user, onClose, onSave, loading }) {
  const [form, setForm] = useState({ name: '', email: '', subscriptionStatus: 'inactive', role: 'user' });

  useEffect(() => {
    if (user) setForm({
      name:               user.name ?? '',
      email:              user.email ?? '',
      subscriptionStatus: user.subscriptionStatus ?? 'inactive',
      role:               user.role ?? 'user',
    });
  }, [user]);

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <Modal isOpen={!!user} onClose={onClose} title="Edit User">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input id="u-name"  label="Name"  value={form.name}  onChange={e => set('name', e.target.value)} required />
        <Input id="u-email" label="Email" type="email" value={form.email} onChange={e => set('email', e.target.value)} required />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-300">Subscription Status</label>
          <select
            value={form.subscriptionStatus}
            onChange={e => set('subscriptionStatus', e.target.value)}
            className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2.5 text-white text-sm outline-none focus:border-emerald-500"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-300">Role</label>
          <select
            value={form.role}
            onChange={e => set('role', e.target.value)}
            className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2.5 text-white text-sm outline-none focus:border-emerald-500"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="flex gap-3 pt-1">
          <Button type="button" variant="ghost" onClick={onClose} className="flex-1">Cancel</Button>
          <Button type="submit" loading={loading} disabled={loading} className="flex-1">Save</Button>
        </div>
      </form>
    </Modal>
  );
}
