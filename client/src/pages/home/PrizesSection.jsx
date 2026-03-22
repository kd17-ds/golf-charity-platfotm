const prizes = [
  {
    medal: '🥇',
    match: '5 Match',
    label: 'JACKPOT',
    pool: '40% of pool',
    highlight: true,
    description: 'All five numbers match — take the jackpot.',
  },
  {
    medal: '🥈',
    match: '4 Match',
    label: 'MAJOR WIN',
    pool: '35% of pool',
    highlight: false,
    description: 'Four matching numbers — a serious prize.',
  },
  {
    medal: '🥉',
    match: '3 Match',
    label: 'WIN',
    pool: '25% of pool',
    highlight: false,
    description: 'Three matching numbers — still a real reward.',
  },
];

export default function PrizesSection() {
  return (
    <section className="py-24 px-4 bg-gray-950">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Monthly Prize Pool</h2>
          <p className="text-gray-400 max-w-sm mx-auto">Match your scores to the drawn numbers and win your share.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {prizes.map((p) => (
            <div
              key={p.match}
              className={[
                'rounded-xl border p-6 flex flex-col gap-3 transition-all duration-200',
                p.highlight
                  ? 'bg-emerald-500/5 border-emerald-500/60 shadow-[0_0_30px_rgba(16,185,129,0.15)]'
                  : 'bg-gray-900 border-gray-800 hover:border-gray-700',
              ].join(' ')}
            >
              <span className="text-3xl">{p.medal}</span>
              <div>
                <span className={`text-xs font-bold uppercase tracking-widest ${p.highlight ? 'text-emerald-400' : 'text-gray-500'}`}>
                  {p.label}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">{p.match}</h3>
              </div>
              <p className={`text-2xl font-semibold ${p.highlight ? 'text-emerald-400' : 'text-white'}`}>
                {p.pool}
              </p>
              <p className="text-gray-400 text-sm">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
