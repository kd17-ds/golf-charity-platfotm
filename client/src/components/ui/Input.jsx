export default function Input({
  label,
  error,
  id,
  className = '',
  ...props
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-gray-300">
          {label}
        </label>
      )}
      <input
        id={id}
        className={[
          'w-full rounded-lg bg-gray-800 border px-4 py-2.5 text-white text-sm',
          'placeholder:text-gray-500 outline-none',
          'transition-colors duration-150',
          error
            ? 'border-red-500 focus:border-red-400'
            : 'border-gray-700 focus:border-emerald-500',
          className,
        ].join(' ')}
        {...props}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
