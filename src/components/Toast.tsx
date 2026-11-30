import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { cn } from '../lib/utils'
import { IconAlert, IconCheck, IconChat } from './icons'

type ToastKind = 'success' | 'error' | 'info'

interface ToastItem {
  id: number
  message: string
  kind: ToastKind
}

type PushToast = (message: string, kind?: ToastKind) => void

const ToastContext = createContext<PushToast | null>(null)

/** Avisos breves flotantes (éxitos, errores, información). */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const push = useCallback<PushToast>((message, kind = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((current) => [...current, { id, message, kind }])
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id))
    }, 3200)
  }, [])

  const value = useMemo(() => push, [push])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 top-[calc(4rem+env(safe-area-inset-top))] z-[70] flex flex-col items-center gap-2 px-4">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            role="status"
            className={cn(
              'fade-up flex max-w-sm items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-semibold shadow-lg backdrop-blur',
              toast.kind === 'success' && 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
              toast.kind === 'error' && 'border-rose-500/40 bg-rose-500/15 text-rose-600 dark:text-rose-300',
              toast.kind === 'info' && 'border-line bg-elev/95 text-ink',
            )}
          >
            {toast.kind === 'success' && <IconCheck className="h-4 w-4 shrink-0" />}
            {toast.kind === 'error' && <IconAlert className="h-4 w-4 shrink-0" />}
            {toast.kind === 'info' && <IconChat className="h-4 w-4 shrink-0" />}
            <span className="leading-snug">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(): PushToast {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast debe usarse dentro de ToastProvider')
  return ctx
}
