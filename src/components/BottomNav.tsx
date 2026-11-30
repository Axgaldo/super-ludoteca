import { Link, useLocation } from 'react-router-dom'
import { cn } from '../lib/utils'
import { IconDices, IconHome, IconSliders } from './icons'

interface BottomNavProps {
  onOpenTools: () => void
}

/** Barra inferior de app: Ludoteca · Herramientas de mesa · Ajustes. */
export function BottomNav({ onOpenTools }: BottomNavProps) {
  const { pathname } = useLocation()
  const inLibrary =
    pathname === '/' ||
    pathname.startsWith('/juego') ||
    pathname.startsWith('/nuevo') ||
    pathname.startsWith('/editar')

  const itemClasses = (active: boolean) =>
    cn(
      'flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-2 text-[11px] font-bold transition-colors',
      active ? 'bg-accent-soft text-ink' : 'text-muted hover:text-ink',
    )

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
      <div className="mx-auto flex w-full max-w-md items-center gap-1 rounded-2xl border border-line bg-card/90 p-1.5 shadow-xl backdrop-blur">
        <Link to="/" className={itemClasses(inLibrary)} aria-label="Mi Ludoteca">
          <IconHome className={cn('h-5 w-5', inLibrary && 'text-accent')} />
          Ludoteca
        </Link>
        <button type="button" onClick={onOpenTools} className={itemClasses(false)} aria-label="Herramientas de mesa">
          <IconDices className="h-5 w-5" />
          Mesa
        </button>
        <Link to="/ajustes" className={itemClasses(pathname.startsWith('/ajustes'))} aria-label="Ajustes">
          <IconSliders className={cn('h-5 w-5', pathname.startsWith('/ajustes') && 'text-accent')} />
          Ajustes
        </Link>
      </div>
    </nav>
  )
}
