import { ChevronLeft, ChevronRight } from 'lucide-react'

const buttonClass =
  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:bg-brand-600 hover:text-white hover:shadow-[0_0_18px_-2px_rgba(146,71,255,0.8)] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface'

function PeriodNavigator({
  label,
  onPrevious,
  onNext,
  previousLabel,
  nextLabel,
}) {
  return (
    <div className="flex w-full items-center justify-between gap-2 rounded-full border border-border bg-surface p-1 shadow-sm sm:w-auto sm:gap-4">
      <button
        type="button"
        onClick={onPrevious}
        aria-label={previousLabel}
        className={buttonClass}
      >
        <ChevronLeft size={18} />
      </button>

      <span
        className="min-w-0 flex-1 truncate px-1 text-center text-sm font-semibold text-foreground sm:min-w-40 sm:flex-none sm:px-2"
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
