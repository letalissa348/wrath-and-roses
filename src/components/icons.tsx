export function RoseIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 6c7 4 11 10 11 16 0 8-6 14-11 14s-11-6-11-14c0-6 4-12 11-16Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M32 12c4 3 6 7 6 11 0 5-3 9-6 9s-6-4-6-9c0-4 2-8 6-11Z"
        fill="currentColor"
        opacity="0.5"
      />
      <path d="M32 34v22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M32 40c-4-2-9-1-11 3M32 46c4-2 9-1 11 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  )
}

export function PistolIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 34h26l4-6h12v6h4v6h-6v6h-8v-6H20l-4 8H8v-8h4v-6H8v-6Z"
        fill="currentColor"
        opacity="0.9"
      />
      <circle cx="46" cy="31" r="1.6" fill="var(--bg)" />
    </svg>
  )
}

export function CrestDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-6 text-[var(--gold)]">
      <span className="gold-divider w-16" />
      <RoseIcon className="w-4 h-4" />
      <PistolIcon className="w-4 h-4" />
      <RoseIcon className="w-4 h-4" />
      <span className="gold-divider w-16" />
    </div>
  )
}
