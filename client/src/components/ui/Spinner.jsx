const sizes = {
  sm: 'w-4 h-4 border-2',
  md: 'w-7 h-7 border-2',
  lg: 'w-12 h-12 border-3',
};

export default function Spinner({ size = 'md', className = '' }) {
  return (
    <span
      className={[
        'inline-block rounded-full border-gray-600 border-t-emerald-500 animate-spin',
        sizes[size],
        className,
      ].join(' ')}
      role="status"
      aria-label="Loading"
    />
  );
}
