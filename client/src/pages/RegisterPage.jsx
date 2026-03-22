import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthApi, SubscriptionsApi } from '../services/api';
import useAuthStore from '../stores/authStore';
import Card from '../components/ui/Card';
import AccountStep from './register/AccountStep';
import PlanStep from './register/PlanStep';

export default function RegisterPage() {
  const { setUser, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const [step, setStep]     = useState(1);
  const [plan, setPlan]     = useState('monthly');
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const [fields, setFields] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated]);

  const handleChange = (key, val) => {
    setFields(prev => ({ ...prev, [key]: val }));
    setError('');
  };

  const handleNext = () => {
    const { name, email, password } = fields;
    if (!name.trim() || !email.trim() || !password.trim()) {
      return setError('All fields are required.');
    }
    if (fields.password.length < 6) {
      return setError('Password must be at least 6 characters.');
    }
    setError('');
    setStep(2);
  };

  const handleSubscribe = async () => {
    setError('');
    setLoading(true);
    try {
      const regRes = await AuthApi.register({ ...fields, plan });
      setUser(regRes.data.user);

      const checkoutRes = await SubscriptionsApi.createCheckout(plan);
      window.location.href = checkoutRes.data.url;
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="text-2xl font-bold text-white">
            Golf<span className="text-emerald-400">Gives</span>
          </Link>
          <h1 className="mt-4 text-2xl font-semibold text-white">Create your account</h1>
          <p className="mt-1 text-gray-400 text-sm">Step {step} of 2</p>
          {/* Step indicator */}
          <div className="flex items-center justify-center gap-2 mt-3">
            {[1, 2].map(s => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  s <= step ? 'bg-emerald-500 w-10' : 'bg-gray-700 w-6'
                }`}
              />
            ))}
          </div>
        </div>

        <Card>
          {step === 1 ? (
            <AccountStep fields={fields} onChange={handleChange} onNext={handleNext} error={error} />
          ) : (
            <PlanStep
              selected={plan}
              onSelect={setPlan}
              onSubmit={handleSubscribe}
              loading={loading}
              error={error}
              onBack={() => { setStep(1); setError(''); }}
            />
          )}

          <p className="text-center text-sm text-gray-500 mt-5">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-400 hover:text-emerald-300 transition-colors">
              Sign in
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}
