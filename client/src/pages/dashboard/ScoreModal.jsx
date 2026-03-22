import { useState, useEffect } from 'react';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function ScoreModal({ isOpen, onClose, onSubmit, initial = null, loading }) {
  const today = new Date().toISOString().split('T')[0];
  const [value, setValue] = useState('');
  const [date,  setDate]  = useState(today);
  const [error, setError] = useState('');

  // Prefill when editing
  useEffect(() => {
    if (initial) {
      setValue(String(initial.value));
      setDate(initial.date ? initial.date.split('T')[0] : today);
    } else {
      setValue('');
      setDate(today);
    }
    setError('');
  }, [initial, isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = Number(value);
    if (!value || isNaN(num) || num < 1 || num > 45) {
      return setError('Score must be a number between 1 and 45.');
    }
    onSubmit({ value: num, date });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initial ? 'Edit Score' : 'Add Score'}>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          id="score-value"
          label="Score (1–45)"
          type="number"
          min={1}
          max={45}
          placeholder="e.g. 32"
          value={value}
          onChange={e => { setValue(e.target.value); setError(''); }}
          required
        />
        <Input
          id="score-date"
          label="Date"
          type="date"
          value={date}
          onChange={e => setDate(e.target.value)}
          required
        />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <div className="flex gap-3 pt-1">
          <Button type="button" variant="ghost" onClick={onClose} className="flex-1">Cancel</Button>
          <Button type="submit" loading={loading} disabled={loading} className="flex-1">
            {initial ? 'Save Changes' : 'Add Score'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
