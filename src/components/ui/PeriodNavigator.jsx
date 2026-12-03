import { ChevronLeft, ChevronRight } from 'lucide-react'

const buttonClass =
  'flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-brand-600 hover:text-white hover:shadow-[0_0_18px_-2px_rgba(146,71,255,0.8)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

function PeriodNavigator({
  label,
  onPrevious,
  onNext,
  previousLabel,
  nextLabel,
}) {
  return (
    <div className="inline-flex items-center gap-6 rounded-full border border-border bg-surface p-1 m-5 shadow-sm">
      <button
        type="button"
        onClick={onPrevious}
        aria-label={previousLabel}
        className={buttonClass}
      >
        <ChevronLeft size={18} />
      </button>

      <span
        className="min-w-40 px-2 text-center text-sm font-semibold text-foreground"
        aria-live="polite"
      >
        {label}
      </span>

      <button
        type="button"
        onClick={onNext}
        aria-label={nextLabel}
        className={buttonClass}
      >
        <ChevronRight size={18} />
      </button>
    </div>
  )
}

export default PeriodNavigator
