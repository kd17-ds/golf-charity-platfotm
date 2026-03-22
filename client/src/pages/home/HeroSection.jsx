import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 overflow-hidden">
      {/* Animated background orb */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, #10b981 0%, #059669 40%, transparent 70%)',
          animation: 'pulse 6s ease-in-out infinite',
        }}
      />

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.15; }
          50% { transform: translate(-50%, -50%) scale(1.15); opacity: 0.25; }
        }
      `}</style>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 py-1.5 mb-6">
          <span className="text-emerald-400 text-sm font-medium">Monthly draws now open</span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
          Play Golf.{' '}
          <span className="block">Win Prizes.</span>
          <span className="text-emerald-400">Change Lives.</span>
        </h1>

        <p className="text-xl text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
          Every score you enter funds a charity. Every month, players win real prizes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/register">
            <Button size="lg">Start Playing</Button>
          </Link>
          <Link to="/charities">
            <Button size="lg" variant="secondary">Explore Charities</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
