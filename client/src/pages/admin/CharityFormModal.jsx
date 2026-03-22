import { useState, useEffect } from 'react';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const EMPTY = { name: '', description: '', imageUrl: '', isFeatured: false, isActive: true };

export default function CharityFormModal({ charity, onClose, onSave, loading }) {
  const [form, setForm] = useState(EMPTY);

  useEffect(() => {
    setForm(charity
      ? { name: charity.name, description: charity.description, imageUrl: charity.imageUrl ?? '', isFeatured: charity.isFeatured, isActive: charity.isActive }
      : EMPTY
    );
  }, [charity]);

  const set = (key, val) => setForm(p => ({ ...p, [key]: val }));

  const handleSubmit = (e) => { e.preventDefault(); onSave(form); };

  return (
    <Modal isOpen={!!charity || charity === 'new'} onClose={onClose} title={charity === 'new' ? 'Add Charity' : 'Edit Charity'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input id="c-name" label="Name" value={form.name} onChange={e => set('name', e.target.value)} required />

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-300">Description</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={e => set('description', e.target.value)}
            className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-2.5 text-white text-sm outline-none focus:border-emerald-500 resize-none"
            required
          />
        </div>

        <Input id="c-img" label="Image URL" type="url" placeholder="https://…" value={form.imageUrl} onChange={e => set('imageUrl', e.target.value)} />

        <div className="flex gap-6">
          <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-300">
            <input type="checkbox" checked={form.isFeatured} onChange={e => set('isFeatured', e.target.checked)}
              className="accent-emerald-500 w-4 h-4" />
            Featured
          </label>
          <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-300">
            <input type="checkbox" checked={form.isActive} onChange={e => set('isActive', e.target.checked)}
              className="accent-emerald-500 w-4 h-4" />
            Active
          </label>
        </div>

        <div className="flex gap-3 pt-1">
          <Button type="button" variant="ghost" onClick={onClose} className="flex-1">Cancel</Button>
          <Button type="submit" loading={loading} disabled={loading} className="flex-1">Save</Button>
        </div>
      </form>
    </Modal>
  );
}
