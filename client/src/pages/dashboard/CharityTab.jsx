import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CharitiesApi, AuthApi } from '../../services/api';
import useAuthStore from '../../stores/authStore';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Spinner from '../../components/ui/Spinner';
import Badge from '../../components/ui/Badge';

export default function CharityTab() {
  const { user, setUser } = useAuthStore();
  const qc = useQueryClient();
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected]   = useState(user?.charityId?._id ?? user?.charityId ?? null);
  const [pct, setPct]             = useState(user?.charityContributionPercent ?? 10);
  const [saved, setSaved]         = useState(false);

  const { data: charities = [], isLoading } = useQuery({ queryKey: ['charities'], queryFn: CharitiesApi.getAll });

  const updateMut = useMutation({
    mutationFn: (data) => CharitiesApi.updateUserCharity(data),
    onSuccess: async () => {
      const res = await AuthApi.me();
      setUser(res.data);
      setSelecting(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    },
  });

  const currentCharity = charities.find(c => c._id === (user?.charityId?._id ?? user?.charityId));

  if (isLoading) return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold text-white">My Charity</h1>

      {saved && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-4 py-3 text-sm text-emerald-400">
          ✓ Charity updated successfully.
        </div>
      )}

      {/* Current charity */}
      {currentCharity ? (
        <Card className="flex flex-col sm:flex-row gap-4">
          {currentCharity.imageUrl && (
            <img src={currentCharity.imageUrl} alt={currentCharity.name}
              className="w-full sm:w-32 h-24 object-cover rounded-lg border border-gray-700" />
          )}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <h2 className="text-white font-semibold">{currentCharity.name}</h2>
              {currentCharity.isFeatured && <Badge variant="success">Featured</Badge>}
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{currentCharity.description}</p>
            <p className="text-emerald-400 text-sm mt-1 font-medium">
              You contribute {user?.charityContributionPercent ?? 10}% of your subscription
            </p>
          </div>
        </Card>
      ) : (
        <Card><p className="text-gray-500 text-sm">No charity selected yet.</p></Card>
      )}

      {!selecting ? (
        <Button variant="secondary" onClick={() => setSelecting(true)} className="self-start">
          Change Charity
        </Button>
      ) : (
        <div className="flex flex-col gap-5">
          <p className="text-sm font-medium text-gray-300">Select a charity:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {charities.map(c => (
              <button
                key={c._id}
                onClick={() => setSelected(c._id)}
                className={[
                  'text-left rounded-xl border p-4 transition-all duration-150',
                  selected === c._id
                    ? 'border-emerald-500 bg-emerald-500/5'
                    : 'border-gray-700 hover:border-gray-600',
                ].join(' ')}
              >
                <p className="text-white text-sm font-medium">{c.name}</p>
                <p className="text-gray-400 text-xs mt-0.5 line-clamp-1">{c.description}</p>
              </button>
            ))}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-300 block mb-2">
              Contribution: <span className="text-emerald-400">{pct}%</span>
            </label>
            <input type="range" min={10} max={100} step={5} value={pct}
              onChange={e => setPct(Number(e.target.value))}
              className="w-full accent-emerald-500" />
            <div className="flex justify-between text-xs text-gray-500 mt-1"><span>10%</span><span>100%</span></div>
          </div>

          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => setSelecting(false)}>Cancel</Button>
            <Button
              onClick={() => updateMut.mutate({ charityId: selected, charityContributionPercent: pct })}
              loading={updateMut.isPending}
              disabled={!selected || updateMut.isPending}
            >
              Save
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
