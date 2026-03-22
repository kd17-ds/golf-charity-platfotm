import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { CharitiesApi } from '../services/api';
import useAuthStore from '../stores/authStore';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';

export default function CharityDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();

  const [supporting, setSupporting] = useState(false);
  const [supported, setSupported]   = useState(false);
  const [supportError, setSupportError] = useState('');

  const { data: charity, isLoading, error } = useQuery({
    queryKey: ['charity', id],
    queryFn: () => CharitiesApi.getOne(id),
  });

  const handleSupport = async () => {
    setSupportError('');
    setSupporting(true);
    try {
      await CharitiesApi.updateUserCharity({ charityId: id });
      setSupported(true);
    } catch (err) {
      setSupportError(err.response?.data?.message || 'Failed to update charity.');
    } finally {
      setSupporting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner size="lg" />
      </div>
    );
  }

  if (error || !charity) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-gray-400">Charity not found.</p>
        <Button variant="secondary" onClick={() => navigate('/charities')}>← Back</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-12">
      <div className="max-w-3xl mx-auto">
        {/* Back */}
        <Link to="/charities" className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-white transition-colors mb-8">
          ← All Charities
        </Link>

        {/* Hero image */}
        {charity.imageUrl && (
          <img
            src={charity.imageUrl}
            alt={charity.name}
            className="w-full h-64 sm:h-80 object-cover rounded-2xl border border-gray-800 mb-8"
          />
        )}

        {/* Content */}
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">{charity.name}</h1>
        <p className="text-gray-400 leading-relaxed mb-8">{charity.description}</p>

        {/* Stat */}
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-5 py-3 mb-8">
          <span className="text-emerald-400 font-bold text-xl">
            £{(charity.totalContributed ?? 0).toLocaleString()}
          </span>
          <span className="text-gray-400 text-sm">total contributed</span>
        </div>

        {/* CTA */}
        {supported ? (
          <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-xl px-5 py-3 text-emerald-400 text-sm font-medium">
            ✓ You're now supporting this charity
          </div>
        ) : isAuthenticated ? (
          <div className="flex flex-col gap-2">
            <Button onClick={handleSupport} loading={supporting}>
              Support This Charity
            </Button>
            {supportError && <p className="text-sm text-red-400">{supportError}</p>}
          </div>
        ) : (
          <Link to="/register">
            <Button>Join to Support →</Button>
          </Link>
        )}
      </div>
    </div>
  );
}
