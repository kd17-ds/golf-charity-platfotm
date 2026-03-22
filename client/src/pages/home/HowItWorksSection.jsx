import Card from '../../components/ui/Card';

const steps = [
  {
    number: '01',
    icon: '🏌️',
    title: 'Subscribe',
    description: 'Pick a monthly or yearly plan for just £9.99/mo. Cancel anytime.',
  },
  {
    number: '02',
    icon: '📊',
    title: 'Enter Scores',
    description: 'Log up to 5 Stableford scores (1–45). New scores roll out the oldest.',
  },
  {
    number: '03',
    icon: '🏆',
    title: 'Win & Give',
    description: 'Monthly draw — match 3, 4, or 5 numbers. Prize pool funds your chosen charity.',
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-gray-400 max-w-md mx-auto">Simple to join. Exciting to play. Meaningful to win.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step) => (
            <Card key={step.number} hover className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-2.5 py-0.5">
                  {step.number}
                </span>
                <span className="text-2xl">{step.icon}</span>
              </div>
              <h3 className="text-lg font-semibold text-white">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
