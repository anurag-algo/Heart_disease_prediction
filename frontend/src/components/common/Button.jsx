export function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
  ...props
}) {
  const styles =
    variant === 'secondary'
      ? 'border border-slate-200 bg-white text-slate-700 hover:border-sky-200 hover:bg-sky-50'
      : 'bg-sky-700 text-white shadow-sm shadow-sky-900/10 hover:bg-sky-800'

  return (
    <button
      type={type}
      disabled={disabled}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 disabled:cursor-not-allowed disabled:opacity-60 ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
