import type { ReactNode } from 'react'

/** Ilustración propia para estados vacíos (meeple + dados). */
function EmptyIllustration() {
  return (
    <svg viewBox="0 0 200 130" className="h-32 w-auto" aria-hidden="true">
      {/* aura */}
      <circle cx="100" cy="66" r="58" fill="var(--accent)" opacity="0.08" />
      {/* meeple */}
      <g fill="var(--accent)" opacity="0.9">
        <circle cx="88" cy="36" r="12" />
        <rect x="76" y="46" width="9" height="26" rx="4.5" transform="rotate(38 80.5 59)" />
        <rect x="91" y="46" width="9" height="26" rx="4.5" transform="rotate(-38 95.5 59)" />
        <path d="M78 44 L98 44 C100 62 103 80 105 94 L71 94 C73 80 76 62 78 44 Z" />
      </g>
      {/* dado grande */}
      <g transform="rotate(-10 140 78)">
        <rect x="116" y="54" width="48" height="48" rx="10" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
        <circle cx="128" cy="66" r="3.4" fill="var(--ink)" opacity="0.75" />
        <circle cx="140" cy="78" r="3.4" fill="var(--accent)" />
        <circle cx="152" cy="90" r="3.4" fill="var(--ink)" opacity="0.75" />
      </g>
      {/* dado pequeño */}
      <g transform="rotate(14 58 98)">
        <rect x="40" y="80" width="34" height="34" rx="8" fill="var(--card)" stroke="var(--line)" strokeWidth="2" />
        <circle cx="50" cy="90" r="2.6" fill="var(--ink)" opacity="0.6" />
        <circle cx="64" cy="104" r="2.6" fill="var(--ink)" opacity="0.6" />
      </g>
    </svg>
  )
}

/** Estado vacío con ilustración y llamada a la acción. */
export function EmptyState({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children?: ReactNode
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-dashed border-line bg-card">
      <div className="ambient flex justify-center px-6 pt-8">
        <EmptyIllustration />
      </div>
      <div className="space-y-2 p-6 pt-4 text-center">
        <p className="text-lg font-extrabold tracking-tight">{title}</p>
        <p className="text-sm text-muted">{description}</p>
        {children && <div className="flex flex-wrap justify-center gap-2 pt-2">{children}</div>}
      </div>
    </div>
  )
}
