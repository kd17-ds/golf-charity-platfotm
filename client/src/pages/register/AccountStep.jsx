import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function AccountStep({ fields, onChange, onNext, error }) {
  const { name, email, password } = fields;

  const handleSubmit = (e) => {
    e.preventDefault();
    onNext();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="name"
        label="Full Name"
        type="text"
        placeholder="Alex Smith"
        value={name}
        onChange={e => onChange('name', e.target.value)}
        required
      />
      <Input
        id="email"
        label="Email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={e => onChange('email', e.target.value)}
        required
      />
      <Input
        id="password"
        label="Password"
        type="password"
        placeholder="Min 6 characters"
        value={password}
        onChange={e => onChange('password', e.target.value)}
        required
        minLength={6}
      />

      {error && (
        <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
          {error}
        </p>
      )}

      <Button type="submit" className="w-full mt-1">Continue →</Button>
    </form>
  );
}
