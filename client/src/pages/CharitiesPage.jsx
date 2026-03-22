import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { CharitiesApi } from '../services/api';
import CharityCard from '../components/CharityCard';
import Spinner from '../components/ui/Spinner';
import Input from '../components/ui/Input';

export default function CharitiesPage() {
  const [search, setSearch] = useState('');

  const { data: charities = [], isLoading } = useQuery({
    queryKey: ['charities'],
    queryFn: CharitiesApi.getAll,
    staleTime: 5 * 60 * 1000,
  });

  const filtered = charities.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-3">Our Charities</h1>
          <p className="text-gray-400 max-w-md mx-auto">
            Every subscription contributes to these causes. Choose one to champion.
          </p>
        </div>

        {/* Search */}
        <div className="max-w-sm mx-auto mb-10">
          <Input
            placeholder="Search charities…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex justify-center py-24">
            <Spinner size="lg" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <p className="text-gray-500 text-lg">
              {search ? `No charities matching "${search}"` : 'No charities available.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(c => (
              <CharityCard key={c._id} charity={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
