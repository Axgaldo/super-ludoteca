import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Game } from '../types'
import { createSession, loadActiveSession, loadSavedNames, saveActiveSession, savePlayerNames } from '../lib/session'
import { loadActiveExpansionIds, resolveGame } from '../lib/expansions'
import { haptic } from '../lib/haptics'
import { Button, Modal } from './ui'
import { useToast } from './Toast'
import { IconPlay, IconPlus, IconX } from './icons'

/** Diálogo para elegir jugadores y empezar una sesión de partida. */
export function StartSessionDialog({
  open,
  onClose,
  game,
}: {
  open: boolean
  onClose: () => void
  game: Game
}) {
  const navigate = useNavigate()
  const toast = useToast()
  const existing = loadActiveSession()
  const activeIds = loadActiveExpansionIds(game.id)
  const resolved = resolveGame(game, activeIds)

  const [names, setNames] = useState<string[]>(() => {
    const saved = loadSavedNames()
    if (saved.length >= 2) return saved
    const count = Math.min(6, Math.max(2, resolved.playersMin))
    return Array.from({ length: count }, (_, index) => `Jugador ${index + 1}`)
  })
  const [newName, setNewName] = useState('')

  function addName() {
    const value = newName.trim()
    if (!value) return
    setNames((prev) => [...prev, value])
    setNewName('')
  }

  function start() {
    const clean = names.map((name) => name.trim()).filter(Boolean)
    if (clean.length < 2) return
    savePlayerNames(clean)
    saveActiveSession(
      createSession(
        { id: game.id, title: game.title },
        clean,
        resolved.active.map((exp) => exp.name),
      ),
    )
    haptic(25)
    toast(`Partida de ${game.title} iniciada`, 'success')
    onClose()
    navigate('/partida')
  }

  return (
    <Modal open={open} onClose={onClose} title="Nueva partida">
      <div className="space-y-4">
        <p className="text-sm text-muted">
          Añade a los jugadores de la mesa. Tendréis turnos, puntuación, dados y la preparación en una
          sola pantalla, con el móvil siempre despierto.
        </p>

        {existing && existing.gameId !== game.id && (
          <p className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-muted">
            Tienes una partida en curso de «{existing.gameTitle}». Si empiezas esta, la anterior se
            descartará.
          </p>
        )}

        {resolved.active.length > 0 && (
          <p className="rounded-xl border border-accent/40 bg-accent-softer p-3 text-xs text-muted">
            Se jugará con: <span className="font-bold text-ink">{resolved.active.map((exp) => exp.name).join(', ')}</span>
          </p>
        )}

        <ul className="space-y-2">
          {names.map((name, index) => (
            <li key={index} className="flex items-center gap-2">
              <span className="w-5 shrink-0 text-center text-xs font-bold text-muted">{index + 1}</span>
              <input
                value={name}
                onChange={(e) =>
                  setNames((prev) => prev.map((n, i) => (i === index ? e.target.value : n)))
                }
                aria-label={`Nombre del jugador ${index + 1}`}
                className="min-h-11 min-w-0 flex-1 rounded-xl border border-line bg-card px-3 text-sm outline-none focus:border-accent"
              />
              <button
                type="button"
                onClick={() => setNames((prev) => prev.filter((_, i) => i !== index))}
                disabled={names.length <= 2}
                aria-label={`Quitar jugador ${index + 1}`}
                className="rounded-full p-2 text-muted transition-colors hover:text-rose-500 disabled:opacity-30"
              >
                <IconX className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>

        <div className="flex gap-2">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addName()
              }
            }}
            placeholder="Añadir otro jugador…"
            aria-label="Nombre del nuevo jugador"
            className="min-h-11 min-w-0 flex-1 rounded-xl border border-line bg-card px-3 text-sm outline-none placeholder:text-muted/70 focus:border-accent"
          />
          <Button onClick={addName} aria-label="Añadir jugador">
            <IconPlus className="h-5 w-5" />
          </Button>
        </div>

        <Button
          variant="primary"
          size="lg"
          className="w-full"
          onClick={start}
          disabled={names.filter((name) => name.trim()).length < 2}
        >
          <IconPlay className="h-5 w-5" />
          Empezar partida
        </Button>
        <p className="text-[11px] text-muted">
          La pantalla se mantiene encendida durante la partida si tu navegador lo permite.
        </p>
      </div>
    </Modal>
  )
}
