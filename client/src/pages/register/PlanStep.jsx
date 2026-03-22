import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';

const PLANS = [
  {
    id: 'monthly',
    name: 'Monthly',
    price: '£9.99',
    period: '/month',
    perks: ['Enter up to 5 scores', 'Monthly prize draw entry', 'Support your chosen charity'],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: '£99',
    period: '/year',
    badge: 'Best Value',
    perks: ['Enter up to 5 scores', 'Monthly prize draw entry', 'Support your chosen charity'],
  },
];

export default function PlanStep({ selected, onSelect, onSubmit, loading, error, onBack }) {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {PLANS.map(plan => (
          <button
            key={plan.id}
            type="button"
            onClick={() => onSelect(plan.id)}
            className={[
              'relative text-left rounded-xl border p-5 transition-all duration-200 cursor-pointer',
              selected === plan.id
                ? 'border-emerald-500 bg-emerald-500/5 shadow-[0_0_20px_rgba(16,185,129,0.15)]'
                : 'border-gray-700 bg-gray-800/50 hover:border-gray-600',
            ].join(' ')}
          >
            {plan.badge && (
              <span className="absolute top-3 right-3">
                <Badge variant="success">{plan.badge}</Badge>
              </span>
            )}
            <p className="text-white font-semibold mb-1">{plan.name}</p>
            <p className="text-2xl font-bold text-white">
              {plan.price}
              <span className="text-sm text-gray-400 font-normal">{plan.period}</span>
            </p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {plan.perks.map(p => (
                <li key={p} className="flex items-center gap-2 text-sm text-gray-300">
                  <span className="text-emerald-400 text-xs">✓</span> {p}
                </li>
              ))}
            </ul>
          </button>
        ))}
      </div>

      {error && (
        <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <Button onClick={onSubmit} loading={loading} disabled={loading || !selected} className="w-full">
        Subscribe with Stripe
      </Button>
      <button
        type="button"
        onClick={onBack}
        className="text-sm text-gray-500 hover:text-gray-300 transition-colors text-center"
      >
        ← Back
      </button>
    </div>
  );
}
