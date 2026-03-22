export default function Card({ children, className = '', hover = false }) {
  return (
    <div
      className={[
        'bg-gray-900 border border-gray-800 rounded-xl p-6',
        hover && 'hover:border-emerald-500/50 transition-colors duration-200 cursor-default',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </div>
  );
}
