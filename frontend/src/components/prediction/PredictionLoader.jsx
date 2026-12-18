import { LoaderCircle } from 'lucide-react'

export function PredictionLoader() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm font-semibold text-sky-800" role="status" aria-live="polite">
      <LoaderCircle size={18} className="animate-spin" aria-hidden="true" />
      Analyzing input...
    </div>
  )
}
