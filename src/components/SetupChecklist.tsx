import { useLocalStorage } from '../hooks/useLocalStorage'
import type { Game } from '../types'
import { cn } from '../lib/utils'
import { Button } from './ui'
import { IconCheck, IconRotateCcw } from './icons'

/** Anillo de progreso del checklist. */
export function ProgressRing({ value, size = 40 }: { value: number; size?: number }) {
  const stroke = 4
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const clamped = Math.min(1, Math.max(0, value))
  const offset = circumference * (1 - clamped)

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="var(--line)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.35s ease' }}
      />
    </svg>
  )
}

/** Checklist interactivo de preparación, persistente por juego (y expansiones). */
export function SetupChecklist({
  game,
  items,
  storageKey,
  framed = true,
}: {
  game: Game
  /** Lista ya resuelta (base + expansiones); si falta se usa la del juego */
  items?: string[]
  /** Clave de persistencia; por defecto sl:check:<id> */
  storageKey?: string
  framed?: boolean
}) {
  const list = items ?? game.setup
  const key = storageKey ?? `sl:check:${game.id}`
  const [checked, setChecked] = useLocalStorage<number[]>(key, [])

  const toggle = (index: number) =>
    setChecked((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]))

  const progress = list.length > 0 ? checked.length / list.length : 0

  return (
    <div className={cn('space-y-3', framed && 'rounded-2xl border border-line bg-card p-4')}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ProgressRing value={progress} />
          <div>
            <p className="text-sm font-bold">Preparación</p>
            <p className="text-xs text-muted">
              {checked.length}/{list.length} pasos marcados
            </p>
          </div>
        </div>
        {checked.length > 0 && (
          <Button size="sm" onClick={() => setChecked([])}>
            <IconRotateCcw className="h-4 w-4" />
            Reiniciar
          </Button>
        )}
      </div>

      <ul className="space-y-2">
        {list.map((item, index) => {
          const isOn = checked.includes(index)
          return (
            <li key={index}>
              <button
                type="button"
                onClick={() => toggle(index)}
                aria-pressed={isOn}
                className={cn(
                  'flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors',
                  isOn ? 'border-accent/50 bg-accent-softer' : 'border-line bg-card hover:bg-elev',
                )}
              >
                <span
                  className={cn(
                    'mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-colors',
                    isOn ? 'border-accent bg-accent text-accent-ink' : 'border-line',
                  )}
                >
                  {isOn && <IconCheck className="h-4 w-4" />}
                </span>
                <span className={cn('text-sm leading-snug', isOn && 'text-muted line-through')}>{item}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
