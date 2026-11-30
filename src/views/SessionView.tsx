import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useGames } from '../context/GamesContext'
import {
  archiveSession,
  loadActiveSession,
  saveActiveSession,
  type GameSession,
} from '../lib/session'
import { useWakeLock } from '../hooks/useWakeLock'
import { haptic } from '../lib/haptics'
import { cn, coverGradient, initials } from '../lib/utils'
import { Button, Chip, ConfirmDialog } from '../components/ui'
import { SetupChecklist } from '../components/SetupChecklist'
import { useToast } from '../components/Toast'
import {
  IconChevronLeft,
  IconClock,
  IconCrown,
  IconDices,
  IconPlay,
  IconPlus,
  IconSparkles,
  IconTrash,
} from '../components/icons'

function formatElapsed(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  const pad = (n: number) => String(n).padStart(2, '0')
  return hours > 0 ? `${hours}:${pad(minutes)}:${pad(seconds)}` : `${pad(minutes)}:${pad(seconds)}`
}

/** Partida en vivo: turnos, puntuación, dados y checklist. */
export default function SessionView() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const { games } = useGames()
  const toast = useToast()

  const [session, setSession] = useState<GameSession | null>(() => loadActiveSession())
  const [now, setNow] = useState(() => Date.now())
  const [step, setStep] = useState(1)
  const [newName, setNewName] = useState('')
  const [confirmEnd, setConfirmEnd] = useState(false)
  const [ending, setEnding] = useState(false)
  const [die, setDie] = useState<{ sides: number; value: number } | null>(null)

  useWakeLock(Boolean(session))

  useEffect(() => {
    const interval = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(interval)
  }, [])

  const game = useMemo(
    () => (session ? games.find((g) => g.id === session.gameId) : undefined),
    [games, session],
  )

  function update(mutate: (prev: GameSession) => GameSession) {
    setSession((prev) => {
      if (!prev) return prev
      const next = mutate(prev)
      saveActiveSession(next)
      return next
    })
  }

  function nextTurn() {
    haptic(10)
    update((prev) => {
      const count = prev.players.length
      return {
        ...prev,
        turns: prev.turns + 1,
        turnIndex: count > 0 ? ((prev.turnIndex % count) + 1) % count : 0,
        updatedAt: Date.now(),
      }
    })
  }

  function changeScore(playerId: string, delta: number) {
    haptic(6)
    update((prev) => ({
      ...prev,
      players: prev.players.map((p) => (p.id === playerId ? { ...p, score: p.score + delta } : p)),
      updatedAt: Date.now(),
    }))
  }

  function addPlayer() {
    const name = newName.trim()
    update((prev) => ({
      ...prev,
      players: [
        ...prev.players,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: name || `Jugador ${prev.players.length + 1}`,
          score: 0,
        },
      ],
      updatedAt: Date.now(),
    }))
    setNewName('')
  }

  function removePlayer(playerId: string) {
    update((prev) => {
      if (prev.players.length <= 2) return prev
      const nextPlayers = prev.players.filter((p) => p.id !== playerId)
      return {
        ...prev,
        players: nextPlayers,
        turnIndex: Math.min(prev.turnIndex, nextPlayers.length - 1),
        updatedAt: Date.now(),
      }
    })
  }

  if (!session) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-card p-8 text-center">
        <p className="font-bold">No hay ninguna partida en curso</p>
        <p className="mt-1 text-sm text-muted">
          Abre un juego de tu ludoteca y pulsa «Jugar» para empezar una sesión.
        </p>
        <div className="mt-4 flex justify-center">
          <Link to="/">
            <Button variant="primary">Ir a Mi Ludoteca</Button>
          </Link>
        </div>
      </div>
    )
  }

  const players = session.players
  const safeIndex = players.length > 0 ? session.turnIndex % players.length : 0
  const current = players[safeIndex]
  const bestScore = players.reduce((max, player) => Math.max(max, player.score), -Infinity)
  const round = players.length > 0 ? Math.floor(session.turns / players.length) + 1 : 1
  const elapsed = formatElapsed(now - session.startedAt)

  function rollDie(sides: number) {
    const value = 1 + Math.floor(Math.random() * sides)
    setDie({ sides, value })
    haptic(15)
  }

  async function endSession() {
    if (!session) return
    setEnding(true)
    try {
      await archiveSession(session, user)
      saveActiveSession(null)
      toast('Partida guardada. ¡Buenas tiradas!', 'success')
      navigate(game ? `/juego/${game.id}` : '/')
    } catch (err) {
      console.error(err)
      setEnding(false)
      toast('No se pudo guardar la partida', 'error')
    }
  }

  return (
    <div className="space-y-4">
      {/* Barra superior: salir + cronómetro */}
      <div className="flex items-center justify-between gap-3">
        <Link
          to={game ? `/juego/${game.id}` : '/'}
          className="inline-flex items-center gap-1 text-sm font-bold text-muted transition-colors hover:text-ink"
        >
          <IconChevronLeft className="h-4 w-4" />
          Salir
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-card px-3 py-1.5 text-sm font-bold tabular-nums">
          <IconClock className="h-4 w-4 text-accent" />
          {elapsed}
        </span>
      </div>

      {/* Cabecera de la partida */}
      <div className={cn('relative overflow-hidden rounded-3xl border border-line', !game?.image && coverGradient(session.gameTitle))}>
        {game?.imageWide || game?.image ? (
          <img src={game.imageWide ?? game.image} alt="" className="absolute inset-0 h-full w-full object-cover" referrerPolicy="no-referrer" />
        ) : (
          <span className="absolute inset-0 flex items-center justify-center text-5xl font-extrabold text-white/80">
            {initials(session.gameTitle)}
          </span>
        )}
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/10" aria-hidden="true" />
        <div className="relative flex h-36 flex-col justify-end p-4">
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/70">Partida en curso</p>
          <h1 className="line-clamp-2 text-2xl font-extrabold leading-tight text-white">{session.gameTitle}</h1>
          <p className="mt-1 text-xs font-semibold text-white/80">
            Ronda {round} · {players.length} jugadores
          </p>
          {session.expansions && session.expansions.length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1">
              {session.expansions.map((name) => (
                <span
                  key={name}
                  className="rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-bold text-white/90 backdrop-blur"
                >
                  {name}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Turno actual */}
      <div className="flex items-center gap-3 rounded-2xl border border-accent/40 bg-accent-softer p-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-extrabold text-accent-ink">
          {safeIndex + 1}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">Turno de</p>
          <p className="truncate text-lg font-extrabold leading-tight">{current?.name ?? '—'}</p>
        </div>
        <Button variant="primary" onClick={nextTurn}>
          <IconPlay className="h-4 w-4" />
          Siguiente
        </Button>
      </div>

      {/* Habilidades fuera de turno */}
      {game?.anytime && (
        <div className="flex items-start gap-2 rounded-2xl border border-accent/40 bg-accent-softer px-3 py-2.5">
          <IconSparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <p className="text-xs leading-relaxed">
            <span className="font-bold">Pueden pasar en cualquier momento: </span>
            {game.anytime}
          </p>
        </div>
      )}

      {/* Puntuación en vivo */}
      <section className="space-y-3 rounded-2xl border border-line bg-card p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-bold">Puntuación</p>
          <div className="flex items-center gap-1.5">
            {[1, 5, 10].map((value) => (
              <Chip
                key={value}
                active={step === value}
                onClick={() => setStep(value)}
                className="min-h-8 px-2.5 text-xs"
              >
                ±{value}
              </Chip>
            ))}
          </div>
        </div>

        <ul className="space-y-2">
          {players.map((player) => {
            const isLeader = players.length > 1 && player.score === bestScore && bestScore > 0
            return (
              <li key={player.id} className="flex items-center gap-2 rounded-xl border border-line bg-card p-2">
                <button
                  type="button"
                  onClick={() => changeScore(player.id, -step)}
                  aria-label={`Restar ${step} a ${player.name}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-elev text-xl font-extrabold transition-transform active:scale-95"
                >
                  −
                </button>
                <div className="min-w-0 flex-1 text-center">
                  <p className="flex items-center justify-center gap-1 truncate text-xs font-bold text-muted">
                    {isLeader && <IconCrown className="h-3.5 w-3.5 text-accent" />}
                    {player.name}
                  </p>
                  <p className="text-2xl font-extrabold leading-none tabular-nums">{player.score}</p>
                </div>
                <button
                  type="button"
                  onClick={() => changeScore(player.id, step)}
                  aria-label={`Sumar ${step} a ${player.name}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-xl font-extrabold text-accent-ink transition-transform active:scale-95"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => removePlayer(player.id)}
                  disabled={players.length <= 2}
                  aria-label={`Quitar a ${player.name}`}
                  className="rounded-full p-1.5 text-muted transition-colors hover:text-rose-500 disabled:opacity-20"
                >
                  <IconTrash className="h-4 w-4" />
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex gap-2">
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addPlayer()
              }
            }}
            placeholder="Añadir jugador…"
            aria-label="Nombre del jugador a añadir"
            className="min-h-10 min-w-0 flex-1 rounded-xl border border-line bg-card px-3 text-sm outline-none placeholder:text-muted/70 focus:border-accent"
          />
          <Button size="sm" onClick={addPlayer} aria-label="Añadir jugador">
            <IconPlus className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Dados rápidos */}
      <section className="flex items-center gap-3 rounded-2xl border border-line bg-card p-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft">
          <IconDices className="h-5 w-5 text-accent" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold">Dados rápidos</p>
          <p className="text-xs text-muted">
            {die ? `D${die.sides} · ${die.value}` : 'Tira cuando lo necesites'}
          </p>
        </div>
        {die && <span className="text-3xl font-extrabold tabular-nums">{die.value}</span>}
        <div className="flex gap-1.5">
          <Button size="sm" onClick={() => rollDie(6)}>
            D6
          </Button>
          <Button size="sm" onClick={() => rollDie(20)}>
            D20
          </Button>
        </div>
      </section>

      {/* Checklist de preparación */}
      {game && <SetupChecklist game={game} />}

      <Button variant="danger" size="lg" className="w-full" onClick={() => setConfirmEnd(true)}>
        <IconTrash className="h-4 w-4" />
        Terminar y guardar partida
      </Button>

      <ConfirmDialog
        open={confirmEnd}
        title="¿Terminar la partida?"
        description="Se guardará el resultado para tu historial (y en Firestore si tienes sesión de Google)."
        confirmLabel="Terminar partida"
        busy={ending}
        onConfirm={() => void endSession()}
        onClose={() => setConfirmEnd(false)}
      />
    </div>
  )
}
