import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function FeaturedCharitySection({ charity, isLoading }) {
  return (
    <section className="py-24 px-4 bg-gray-900/40 border-y border-gray-800">
      <div className="max-w-5xl mx-auto">
        <p className="text-emerald-400 text-sm font-semibold uppercase tracking-widest text-center mb-3">
          Featured Charity
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-12">
          This Month's Featured Cause
        </h2>

        {isLoading ? (
          /* Skeleton */
          <div className="flex flex-col md:flex-row gap-8 items-center animate-pulse">
            <div className="w-full md:w-80 h-52 bg-gray-800 rounded-xl" />
            <div className="flex-1 flex flex-col gap-4">
              <div className="h-6 bg-gray-800 rounded w-3/4" />
              <div className="h-4 bg-gray-800 rounded w-full" />
              <div className="h-4 bg-gray-800 rounded w-5/6" />
              <div className="h-10 bg-gray-800 rounded w-32 mt-2" />
            </div>
          </div>
        ) : charity ? (
          <div className="flex flex-col md:flex-row gap-8 items-center">
            {charity.imageUrl && (
              <img
                src={charity.imageUrl}
                alt={charity.name}
                className="w-full md:w-80 h-52 object-cover rounded-xl border border-gray-800"
              />
            )}
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white mb-3">{charity.name}</h3>
              <p className="text-gray-400 leading-relaxed mb-6">{charity.description}</p>
              <Link to={`/charities/${charity._id}`}>
                <Button variant="secondary">Learn More →</Button>
              </Link>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-500">No featured charity at the moment.</p>
        )}
      </div>
    </section>
  );
}
