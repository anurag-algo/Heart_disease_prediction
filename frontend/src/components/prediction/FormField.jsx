export function FormField({
  name,
  label,
  description,
  type = 'number',
  value,
  onChange,
  error,
  options,
  unit,
  min,
  max,
  step,
}) {
  const inputId = `field-${name}`
  const isSelect = type === 'select'
  const baseClasses =
    'mt-2 min-h-12 w-full rounded-xl border bg-white px-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4'

  return (
    <div>
      <label htmlFor={inputId} className="text-sm font-bold text-slate-800">
        {label} <span className="text-sky-700" aria-hidden="true">*</span>
      </label>
      {description && (
        <p id={`${inputId}-description`} className="mt-1 text-xs leading-5 text-slate-500">
          {description}
        </p>
      )}
      <div className="relative">
        {isSelect ? (
          <select
            id={inputId}
            name={name}
            value={value}
            onChange={onChange}
            aria-invalid={Boolean(error)}
            aria-describedby={`${description ? `${inputId}-description ` : ''}${error ? `${inputId}-error` : ''}`}
            className={`${baseClasses} ${error ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : 'border-slate-200 focus:border-sky-500 focus:ring-sky-100'}`}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        ) : (
          <>
            <input
              id={inputId}
              name={name}
              type={type}
              value={value}
              min={min}
              max={max}
              step={step}
              onChange={onChange}
              aria-invalid={Boolean(error)}
              aria-describedby={`${description ? `${inputId}-description ` : ''}${error ? `${inputId}-error` : ''}`}
              className={`${baseClasses} ${unit ? 'pr-20' : 'pr-4'} ${error ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-100' : 'border-slate-200 focus:border-sky-500 focus:ring-sky-100'}`}
            />
            {unit && (
              <span className="pointer-events-none absolute right-4 top-[1.55rem] -translate-y-1/2 text-xs font-bold text-slate-400">
                {unit}
              </span>
            )}
          </>
        )}
      </div>
      {error && (
        <p id={`${inputId}-error`} role="alert" className="mt-2 text-xs font-semibold text-rose-600">
          {error}
        </p>
      )}
    </div>
  )
}
