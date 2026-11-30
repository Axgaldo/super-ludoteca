import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useGames } from '../context/GamesContext'
import { loadActiveSession } from '../lib/session'
import {
  checklistStorageKey,
  loadActiveExpansionIds,
  resolveGame,
  saveActiveExpansionIds,
} from '../lib/expansions'
import { haptic } from '../lib/haptics'
import { DIFFICULTY_CLASSES, DIFFICULTY_LABELS, GAME_TAGS } from '../types'
import { cn, coverGradient, formatDuration, formatPlayers, initials } from '../lib/utils'
import { Button, ConfirmDialog } from '../components/ui'
import { ChatPanel } from '../components/ChatPanel'
import { SetupChecklist } from '../components/SetupChecklist'
import { StartSessionDialog } from '../components/StartSessionDialog'
import { useToast } from '../components/Toast'
import {
  IconChat,
  IconChevronLeft,
  IconClock,
  IconListChecks,
  IconPencil,
  IconPlay,
  IconSparkles,
  IconTrophy,
  IconTrash,
  IconUser,
  IconUsers,
} from '../components/icons'

type TabKey = 'setup' | 'turn' | 'end' | 'dudas'

const TABS: Array<{ key: TabKey; label: string; icon: typeof IconListChecks }> = [
  { key: 'setup', label: 'Preparación', icon: IconListChecks },
  { key: 'turn', label: 'Turno', icon: IconUser },
  { key: 'end', label: 'Fin y puntos', icon: IconTrophy },
  { key: 'dudas', label: 'Dudas', icon: IconChat },
]

/** Ficha de refresco rápido con cabecera inmersiva y pestañas táctiles. */
export default function GameDetailView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { games, loading, removeGame } = useGames()
  const toast = useToast()
  const game = games.find((g) => g.id === id)

  const [tab, setTab] = useState<TabKey>('setup')
  const [confirm, setConfirm] = useState<0 | 1 | 2>(0)
  const [deleting, setDeleting] = useState(false)
  const [heroFailed, setHeroFailed] = useState(false)
  const [startOpen, setStartOpen] = useState(false)
  const [activeIds, setActiveIds] = useState<string[]>(() => (id ? loadActiveExpansionIds(id) : []))

  useEffect(() => {
    if (id) setActiveIds(loadActiveExpansionIds(id))
  }, [id])

  if (loading && !game) {
    return (
      <div className="space-y-4">
        <div className="h-60 w-full rounded-3xl bg-elev shimmer" />
        <div className="h-6 w-2/3 rounded-lg bg-elev shimmer" />
        <div className="h-24 w-full rounded-2xl bg-elev shimmer" />
      </div>
    )
  }

  if (!game) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-card p-8 text-center">
        <p className="font-bold">Juego no encontrado</p>
        <p className="mt-1 text-sm text-muted">Puede que se haya eliminado o que aún se esté cargando.</p>
        <div className="mt-4 flex justify-center">
          <Link to="/">
            <Button>
              <IconChevronLeft className="h-4 w-4" />
              Volver a Mi Ludoteca
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const heroImage = game.imageWide ?? game.image
  const showImage = Boolean(heroImage) && !heroFailed
  const activeSession = loadActiveSession()
  const canResume = activeSession?.gameId === game.id
  const resolved = resolveGame(game, activeIds)
  const gameId = game.id

  function toggleExpansion(expId: string) {
    setActiveIds((prev) => {
      const next = prev.includes(expId) ? prev.filter((x) => x !== expId) : [...prev, expId]
      saveActiveExpansionIds(gameId, next)
      return next
    })
    haptic(10)
  }

  async function handleDelete() {
    if (!game) return
    setDeleting(true)
    try {
      await removeGame(game.id)
      toast('Juego eliminado de tu ludoteca', 'success')
      navigate('/')
    } catch (err) {
      console.error(err)
      setDeleting(false)
      setConfirm(0)
      toast(err instanceof Error ? err.message : 'No se pudo eliminar el juego', 'error')
    }
  }

  return (
    <div className="space-y-4">
      {/* Cabecera inmersiva */}
      <div className="relative overflow-hidden rounded-3xl border border-line">
        <div className={cn('relative h-60 w-full', !showImage && coverGradient(game.title))}>
          {showImage ? (
            <img
              src={heroImage}
              alt=""
              className="h-full w-full object-cover"
              referrerPolicy="no-referrer"
              onError={() => setHeroFailed(true)}
            />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center text-6xl font-extrabold tracking-wider text-white/90 drop-shadow-md">
              {initials(game.title)}
            </span>
          )}

          <div
            className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-black/10"
            aria-hidden="true"
          />

          <Link
            to="/"
            className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/45 px-3 py-1.5 text-xs font-bold text-white backdrop-blur transition-colors hover:bg-black/60"
          >
            <IconChevronLeft className="h-4 w-4" />
            Ludoteca
          </Link>

          <span
            className={cn(
              'absolute right-3 top-3 rounded-full border px-2.5 py-1 text-[11px] font-bold backdrop-blur',
              DIFFICULTY_CLASSES[game.difficulty],
            )}
          >
            {DIFFICULTY_LABELS[game.difficulty]}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-4">
            <h1 className="text-2xl font-extrabold leading-tight text-white drop-shadow">{game.title}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-white/85">
              <span className="inline-flex items-center gap-1">
                <IconUsers className="h-3.5 w-3.5" />
                {formatPlayers({ playersMin: resolved.playersMin, playersMax: resolved.playersMax })}
              </span>
              <span className="inline-flex items-center gap-1">
                <IconClock className="h-3.5 w-3.5" />
                {formatDuration(resolved.durationMin)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Etiquetas + expansiones */}
      {game.tags && game.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {game.tags.map((tag) => (
            <span
              key={tag}
              className={cn('rounded-full border px-2 py-0.5 text-[11px] font-bold', GAME_TAGS[tag].classes)}
            >
              {GAME_TAGS[tag].label}
            </span>
          ))}
        </div>
      )}

      {game.expansions && game.expansions.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wide text-muted">
            Expansiones y variantes
          </p>
          <div className="flex flex-wrap gap-2">
            {game.expansions.map((exp) => {
              const isActive = activeIds.includes(exp.id)
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => toggleExpansion(exp.id)}
                  aria-pressed={isActive}
                  title={exp.description}
                  className={cn(
                    'min-h-9 rounded-full border px-3 text-xs font-bold transition-colors',
                    isActive
                      ? 'border-accent bg-accent text-accent-ink'
                      : 'border-line bg-card text-muted hover:text-ink',
                  )}
                >
                  {exp.name}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <Button
          variant="primary"
          onClick={() => (canResume ? navigate('/partida') : setStartOpen(true))}
        >
          <IconPlay className="h-4 w-4" />
          {canResume ? 'Continuar partida' : 'Jugar'}
        </Button>
        <Link to={`/editar/${game.id}`}>
          <Button>
            <IconPencil className="h-4 w-4" />
            Editar
          </Button>
        </Link>
        <Button variant="danger" onClick={() => setConfirm(1)}>
          <IconTrash className="h-4 w-4" />
          Eliminar
        </Button>
      </div>

      {game.anytime && (
        <div className="flex items-start gap-2 rounded-2xl border border-accent/40 bg-accent-softer px-3 py-2.5">
          <IconSparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          <p className="text-xs leading-relaxed">
            <span className="font-bold">Pueden pasar en cualquier momento: </span>
            {game.anytime}
          </p>
        </div>
      )}

      {/* Pestañas segmentadas */}
      <nav className="sticky top-14 z-30 -mx-4 bg-app/90 px-4 py-2 backdrop-blur sm:-mx-6 sm:px-6">
        <div className="flex gap-1 rounded-2xl border border-line bg-card/90 p-1">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              aria-current={tab === t.key}
              className={cn(
                'flex min-h-12 flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-1 text-[10px] font-bold transition-colors sm:text-xs',
                tab === t.key
                  ? 'bg-accent text-accent-ink shadow-sm'
                  : 'text-muted hover:text-ink',
              )}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Contenido de la pestaña */}
      <div className="fade-up" key={tab}>
        {tab === 'setup' && (
          <SetupChecklist
            game={game}
            items={resolved.setup}
            storageKey={checklistStorageKey(game.id, activeIds)}
          />
        )}

        {tab === 'turn' && (
          <ol className="space-y-2">
            {resolved.turn.map((step, index) => (
              <li key={index} className="flex gap-3 rounded-xl border border-line bg-card p-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-accent-ink">
                  {index + 1}
                </span>
                <span className="text-sm leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        )}

        {tab === 'end' && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-accent/40 bg-accent-softer p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-muted">Fin de la partida</p>
              <p className="mt-1 font-semibold leading-snug">{resolved.endCondition}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wide text-muted">Cómo se suman los puntos</p>
              {resolved.scoring.map((item, index) => (
                <div key={index} className="flex items-start gap-3 rounded-xl border border-line bg-card p-3">
                  <IconTrophy className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'dudas' && (
          <div className="space-y-6">
            {resolved.forgotten.length > 0 && (
              <section className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide text-muted">
                  Reglas que siempre se olvidan
                </p>
                {resolved.forgotten.map((rule, index) => (
                  <div key={index} className="rounded-2xl border border-line bg-card p-4">
                    <p className="font-bold leading-tight">{rule.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{rule.text}</p>
                  </div>
                ))}
              </section>
            )}
            <section className="space-y-2">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-muted">
                <IconSparkles className="h-4 w-4 text-accent" />
                Pregunta tus dudas a la IA
              </p>
              <ChatPanel game={game} expansions={resolved.active.map((exp) => exp.name)} />
            </section>
          </div>
        )}
      </div>

      {/* Doble confirmación de borrado */}
      <ConfirmDialog
        open={confirm === 1}
        title={`¿Eliminar «${game.title}»?`}
        description="Se quitará de tu ludoteca."
        confirmLabel="Eliminar"
        danger
        onConfirm={() => setConfirm(2)}
        onClose={() => setConfirm(0)}
      />
      <ConfirmDialog
        open={confirm === 2}
        title="¿Seguro que quieres eliminarlo?"
        description="Esta acción no se puede deshacer: el juego y su ficha se perderán definitivamente."
        confirmLabel="Sí, eliminar definitivamente"
        danger
        busy={deleting}
        onConfirm={() => void handleDelete()}
        onClose={() => setConfirm(0)}
      />

      <StartSessionDialog open={startOpen} onClose={() => setStartOpen(false)} game={game} />
    </div>
  )
}
