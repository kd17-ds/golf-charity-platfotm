import { Link } from 'react-router-dom';
import Badge from './ui/Badge';
import Button from './ui/Button';

export default function CharityCard({ charity }) {
  return (
    <div className="group bg-gray-900 border border-gray-800 rounded-xl overflow-hidden
                    hover:border-emerald-500/50 hover:scale-[1.02]
                    transition-all duration-200 flex flex-col">
      {/* Image */}
      <div className="relative h-44 bg-gray-800 overflow-hidden">
        {charity.imageUrl ? (
          <img
            src={charity.imageUrl}
            alt={charity.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-4xl">🏌️</div>
        )}
        {charity.isFeatured && (
          <div className="absolute top-3 right-3">
            <Badge variant="success">Featured</Badge>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="text-white font-semibold text-base">{charity.name}</h3>
        <p className="text-gray-400 text-sm leading-relaxed line-clamp-2 flex-1">
          {charity.description}
        </p>
        <Link to={`/charities/${charity._id}`}>
          <Button variant="secondary" size="sm" className="w-full">Learn More →</Button>
        </Link>
      </div>
    </div>
  );
}
