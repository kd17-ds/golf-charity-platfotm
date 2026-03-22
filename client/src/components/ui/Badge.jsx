const variants = {
  success: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
  warning: 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30',
  danger:  'bg-red-500/15  text-red-400  border border-red-500/30',
  info:    'bg-blue-500/15  text-blue-400  border border-blue-500/30',
  gray:    'bg-gray-700/50  text-gray-300  border border-gray-600/30',
};

export default function Badge({ children, variant = 'info', className = '' }) {
  return (
    <span
      className={[
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        variants[variant],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}
