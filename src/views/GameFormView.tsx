import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useGames } from '../context/GamesContext'
import { CATALOG, catalogToDraft, type CatalogGame } from '../data/catalog'
import type { Difficulty, ForgottenRule, Game, GameDraft, GameExpansion } from '../types'
import { DIFFICULTY_LABELS, GAME_TAGS, GAME_TAG_KEYS } from '../types'
import { cn, formatDuration, formatPlayersShort, uid } from '../lib/utils'
import { Button, Chip, ConfirmDialog, Field, inputClasses } from '../components/ui'
import { IconCheck, IconPlus, IconRefresh, IconSearch, IconX } from '../components/icons'

type FormTab = 'catalogo' | 'manual'

const DIFFICULTY_OPTIONS: Difficulty[] = [1, 2, 3, 4, 5]
const textareaClasses =
  'w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-accent'

function emptyDraft(): GameDraft {
  return {
    title: '',
    playersMin: 2,
    playersMax: 4,
    durationMin: 30,
    difficulty: 3,
    tags: [],
    expansions: [],
    setup: [''],
    turn: [''],
    endCondition: '',
    scoring: [''],
    forgotten: [],
  }
}

// ─── Editores de listas ─────────────────────────────────────────────────

function StringListEditor({
  label,
  hint,
  items,
  onChange,
  placeholder,
  addLabel,
}: {
  label: string
  hint?: string
  items: string[]
  onChange: (items: string[]) => void
  placeholder: string
  addLabel: string
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-bold">{label}</p>
      {hint && <p className="text-xs text-muted">{hint}</p>}
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center gap-2">
            <span className="w-5 shrink-0 text-center text-xs font-bold text-muted">{index + 1}</span>
            <input
              value={item}
              onChange={(e) => onChange(items.map((it, j) => (j === index ? e.target.value : it)))}
              placeholder={placeholder}
              aria-label={`${label} ${index + 1}`}
              className={inputClasses}
            />
            <button
              type="button"
              aria-label={`Quitar ${label.toLowerCase()} ${index + 1}`}
              onClick={() => onChange(items.filter((_, j) => j !== index))}
              className="rounded-full p-2 text-muted transition-colors hover:text-rose-500"
            >
              <IconX className="h-4 w-4" />
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => onChange([...items, ''])}
        className="inline-flex items-center gap-1.5 text-sm font-bold text-accent"
      >
        <IconPlus className="h-4 w-4" />
        {addLabel}
      </button>
    </div>
  )
}

function ForgottenListEditor({
  items,
  onChange,
}: {
  items: ForgottenRule[]
  onChange: (items: ForgottenRule[]) => void
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-bold">Reglas olvidadas / aclaraciones</p>
      <p className="text-xs text-muted">
        Las dudas típicas de este juego: se muestran en la pestaña «Dudas» de su ficha.
      </p>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={index} className="space-y-2 rounded-xl border border-line bg-card p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-muted">Regla {index + 1}</span>
              <button
                type="button"
                aria-label={`Quitar regla ${index + 1}`}
                onClick={() => onChange(items.filter((_, j) => j !== index))}
                className="rounded-full p-1.5 text-muted transition-colors hover:text-rose-500"
              >
                <IconX className="h-4 w-4" />
              </button>
            </div>
            <input
              value={item.title}
              onChange={(e) =>
                onChange(items.map((it, j) => (j === index ? { ...it, title: e.target.value } : it)))
              }
              placeholder="Título (ej.: El 7 y el ladrón)"
              aria-label={`Título de la regla ${index + 1}`}
              className={inputClasses}
            />
            <textarea
              value={item.text}
              onChange={(e) =>
                onChange(items.map((it, j) => (j === index ? { ...it, text: e.target.value } : it)))
              }
              placeholder="Explica la aclaración…"
              rows={2}
              aria-label={`Detalle de la regla ${index + 1}`}
              className={textareaClasses}
            />
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => onChange([...items, { title: '', text: '' }])}
        className="inline-flex items-center gap-1.5 text-sm font-bold text-accent"
      >
        <IconPlus className="h-4 w-4" />
        Añadir regla
      </button>
    </div>
  )
}

// ─── Editor de expansiones ─────────────────────────────────────────────

function ExpansionCard({
  exp,
  index,
  onPatch,
  onRemove,
}: {
  exp: GameExpansion
  index: number
  onPatch: (patch: Partial<GameExpansion>) => void
  onRemove: () => void
}) {
  const [open, setOpen] = useState(exp.name.trim().length === 0)

  return (
    <li className="rounded-xl border border-line bg-card">
      <details
        open={open}
        onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}
      >
        <summary className="flex cursor-pointer select-none items-center justify-between gap-2 px-3 py-3 text-sm font-bold">
          <span>{exp.name.trim() || `Expansión ${index + 1}`}</span>
          <span className="text-xs font-normal text-muted">editar</span>
        </summary>

        <div className="space-y-3 px-3 pb-3">
          <div className="flex gap-2">
            <input
              value={exp.name}
              onChange={(e) => onPatch({ name: e.target.value })}
              placeholder="Nombre (ej.: 5-6 jugadores, Marineros)"
              aria-label="Nombre de la expansión"
              className={inputClasses}
            />
            <button
              type="button"
              onClick={onRemove}
              aria-label="Quitar expansión"
              className="rounded-full p-2 text-muted transition-colors hover:text-rose-500"
            >
              <IconX className="h-4 w-4" />
            </button>
          </div>

          <input
            value={exp.description ?? ''}
            onChange={(e) => onPatch({ description: e.target.value })}
            placeholder="Descripción breve (opcional)"
            aria-label="Descripción de la expansión"
            className={inputClasses}
          />

          <div className="grid grid-cols-3 gap-2">
            <Field label="Jug. mín" htmlFor={`exp-${exp.id}-min`}>
              <input
                id={`exp-${exp.id}-min`}
                type="number"
                min={1}
                max={20}
                value={exp.playersMin ?? ''}
                onChange={(e) =>
                  onPatch({ playersMin: e.target.value ? Number(e.target.value) : undefined })
                }
                className={inputClasses}
              />
            </Field>
            <Field label="Jug. máx" htmlFor={`exp-${exp.id}-max`}>
              <input
                id={`exp-${exp.id}-max`}
                type="number"
                min={1}
                max={20}
                value={exp.playersMax ?? ''}
                onChange={(e) =>
                  onPatch({ playersMax: e.target.value ? Number(e.target.value) : undefined })
                }
                className={inputClasses}
              />
            </Field>
            <Field label="Min. extra" htmlFor={`exp-${exp.id}-dur`}>
              <input
                id={`exp-${exp.id}-dur`}
                type="number"
                min={0}
                max={300}
                value={exp.durationDeltaMin ?? ''}
                onChange={(e) =>
                  onPatch({ durationDeltaMin: e.target.value ? Number(e.target.value) : undefined })
                }
                className={inputClasses}
              />
            </Field>
          </div>

          <StringListEditor
            label="Pasos extra de preparación"
            items={exp.setup ?? []}
            onChange={(setup) => onPatch({ setup })}
            placeholder="Ej.: Monta el tablero ampliado"
            addLabel="Añadir paso"
          />

          <StringListEditor
            label="Reglas extra del turno"
            items={exp.turn ?? []}
            onChange={(turn) => onPatch({ turn })}
            placeholder="Ej.: Fase de construcción especial"
            addLabel="Añadir regla"
          />

          <ForgottenListEditor items={exp.forgotten ?? []} onChange={(forgotten) => onPatch({ forgotten })} />

          <Field label="Fin de partida alternativo (opcional)" htmlFor={`exp-${exp.id}-end`}>
            <textarea
              id={`exp-${exp.id}-end`}
              value={exp.endCondition ?? ''}
              onChange={(e) => onPatch({ endCondition: e.target.value })}
              placeholder="Solo si la expansión cambia la condición de fin"
              rows={2}
              className={textareaClasses}
            />
          </Field>
        </div>
      </details>
    </li>
  )
}

function ExpansionListEditor({
  items,
  onChange,
}: {
  items: GameExpansion[]
  onChange: (items: GameExpansion[]) => void
}) {
  return (
    <div className="space-y-2">
      <p className="text-sm font-bold">Expansiones y variantes</p>
      <p className="text-xs text-muted">
        Opciones del juego base (más jugadores, reglas extra…). En la ficha aparecen como chips que se
        activan o desactivan.
      </p>

      {items.length === 0 && (
        <p className="rounded-xl border border-dashed border-line bg-card p-3 text-xs text-muted">
          Sin expansiones. Puedes añadir, por ejemplo, «5-6 jugadores» o «Marineros».
        </p>
      )}

      <ul className="space-y-2">
        {items.map((exp, index) => (
          <ExpansionCard
            key={exp.id}
            exp={exp}
            index={index}
            onPatch={(patch) =>
              onChange(items.map((item, i) => (i === index ? { ...item, ...patch } : item)))
            }
            onRemove={() => onChange(items.filter((_, i) => i !== index))}
          />
        ))}
      </ul>

      <button
        type="button"
        onClick={() =>
          onChange([...items, { id: uid(), name: '', setup: [], turn: [], forgotten: [] }])
        }
        className="inline-flex items-center gap-1.5 text-sm font-bold text-accent"
      >
        <IconPlus className="h-4 w-4" />
        Añadir expansión
      </button>
    </div>
  )
}

// ─── Tarjeta del catálogo ───────────────────────────────────────────────

function CatalogCard({
  cat,
  added,
  busy,
  onAdd,
}: {
  cat: CatalogGame
  added: boolean
  busy: boolean
  onAdd: () => void
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-2 rounded-2xl border p-3 transition-colors',
        added ? 'border-accent/50 bg-accent-softer' : 'border-line bg-card',
      )}
    >
      <p className="font-bold leading-tight">{cat.title}</p>
      <p className="text-xs text-muted">
        {formatPlayersShort(cat)} · {formatDuration(cat.durationMin)} · {DIFFICULTY_LABELS[cat.difficulty]}
      </p>
      <p className="line-clamp-2 text-xs text-muted">{cat.description}</p>
      <div className="mt-auto pt-1">
        {added ? (
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <IconCheck className="h-4 w-4" />
            En tu ludoteca
          </span>
        ) : (
          <Button size="sm" variant="primary" onClick={onAdd} disabled={busy}>
            <IconPlus className="h-4 w-4" />
            Añadir
          </Button>
        )}
      </div>
    </div>
  )
}

// ─── Vista ──────────────────────────────────────────────────────────────

/** Copia editable de un juego (con sus expansiones y listas clonadas). */
function draftFromGame(game: Game): GameDraft {
  return {
    title: game.title,
    image: game.image,
    imageWide: game.imageWide,
    playersMin: game.playersMin,
    playersMax: game.playersMax,
    durationMin: game.durationMin,
    difficulty: game.difficulty,
    tags: game.tags ? [...game.tags] : [],
    setup: [...game.setup],
    turn: [...game.turn],
    endCondition: game.endCondition,
    anytime: game.anytime,
    scoring: [...game.scoring],
    expansions: game.expansions?.map((exp) => ({
      ...exp,
      setup: exp.setup ? [...exp.setup] : undefined,
      turn: exp.turn ? [...exp.turn] : undefined,
      scoring: exp.scoring ? [...exp.scoring] : undefined,
      forgotten: exp.forgotten ? exp.forgotten.map((f) => ({ ...f })) : undefined,
    })),
    forgotten: game.forgotten.map((f) => ({ ...f })),
  }
}

/** Alta y edición de juegos: desde catálogo precargado o con formulario manual. */
export default function GameFormView() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { games, loading, saveGame } = useGames()

  const editing = id ? games.find((g) => g.id === id) : undefined

  const [tab, setTab] = useState<FormTab>(
    editing || searchParams.get('tab') === 'manual' ? 'manual' : 'catalogo',
  )
  const [draft, setDraft] = useState<GameDraft>(() =>
    editing ? draftFromGame(editing) : emptyDraft(),
  )

  // Si el formulario se monta antes de que lleguen los juegos, precarga al aparecer.
  const initializedFor = useRef<string | null>(editing?.id ?? null)
  useEffect(() => {
    if (!editing || initializedFor.current === editing.id) return
    initializedFor.current = editing.id
    setDraft(draftFromGame(editing))
    setTab('manual')
  }, [editing])
  const [catalogQuery, setCatalogQuery] = useState('')
  const [saving, setSaving] = useState(false)
  const [errors, setErrors] = useState<string[]>([])
  const [saveError, setSaveError] = useState<string | null>(null)
  const [confirmRefresh, setConfirmRefresh] = useState(false)

  const patch = (p: Partial<GameDraft>) => setDraft((d) => ({ ...d, ...p }))

  const catalogSource = editing?.catalogId
    ? CATALOG.find((c) => c.id === editing.catalogId)
    : undefined

  const catalogVisible = useMemo(() => {
    const q = catalogQuery.trim().toLowerCase()
    return CATALOG.filter((c) => !q || c.title.toLowerCase().includes(q))
  }, [catalogQuery])

  async function addFromCatalog(cat: CatalogGame) {
    setSaving(true)
    setSaveError(null)
    try {
      await saveGame(catalogToDraft(cat), { catalogId: cat.id })
    } catch (err) {
      console.error(err)
      setSaveError(err instanceof Error ? err.message : 'No se pudo añadir el juego. Inténtalo otra vez.')
    } finally {
      setSaving(false)
    }
  }

  function validate(): string[] {
    const errs: string[] = []
    if (!draft.title.trim()) errs.push('El título es obligatorio.')
    if (draft.playersMin < 1) errs.push('El mínimo de jugadores debe ser 1 o más.')
    if (draft.playersMax < draft.playersMin) errs.push('El máximo de jugadores no puede ser menor que el mínimo.')
    if (draft.durationMin <= 0) errs.push('La duración estimada debe ser mayor que 0 minutos.')
    if (draft.setup.every((s) => !s.trim())) errs.push('Añade al menos un paso de preparación.')
    if (draft.turn.every((s) => !s.trim())) errs.push('Añade al menos un paso de la estructura del turno.')
    if (!draft.endCondition.trim()) errs.push('Describe la condición de fin de partida.')
    for (const exp of draft.expansions ?? []) {
      if (
        exp.name.trim() &&
        exp.playersMin !== undefined &&
        exp.playersMax !== undefined &&
        exp.playersMin > exp.playersMax
      ) {
        errs.push(`Expansión «${exp.name.trim()}»: el mínimo de jugadores no puede superar al máximo.`)
      }
    }
    return errs
  }

  async function submit() {
    const errs = validate()
    setErrors(errs)
    if (errs.length > 0) return
    const clean: GameDraft = {
      ...draft,
      title: draft.title.trim(),
      image: draft.image?.trim() || undefined,
      imageWide: draft.imageWide?.trim() || undefined,
      tags: [...new Set(draft.tags ?? [])],
      setup: draft.setup.map((s) => s.trim()).filter(Boolean),
      turn: draft.turn.map((s) => s.trim()).filter(Boolean),
      endCondition: draft.endCondition.trim(),
      anytime: draft.anytime?.trim() || undefined,
      scoring: draft.scoring.map((s) => s.trim()).filter(Boolean),
      forgotten: draft.forgotten
        .map((f) => ({ title: f.title.trim(), text: f.text.trim() }))
        .filter((f) => f.title && f.text),
      expansions: (draft.expansions ?? [])
        .map((exp) => ({
          ...exp,
          name: exp.name.trim(),
          description: exp.description?.trim() || undefined,
          setup: (exp.setup ?? []).map((s) => s.trim()).filter(Boolean),
          turn: (exp.turn ?? []).map((s) => s.trim()).filter(Boolean),
          scoring: (exp.scoring ?? []).map((s) => s.trim()).filter(Boolean),
          forgotten: (exp.forgotten ?? [])
            .map((f) => ({ title: f.title.trim(), text: f.text.trim() }))
            .filter((f) => f.title && f.text),
          endCondition: exp.endCondition?.trim() || undefined,
        }))
        .filter((exp) => exp.name.trim().length > 0),
    }
    setSaving(true)
    setSaveError(null)
    try {
      const game = await saveGame(clean, editing ? { id: editing.id } : undefined)
      navigate(`/juego/${game.id}`)
    } catch (err) {
      console.error(err)
      setSaving(false)
      setSaveError(err instanceof Error ? err.message : 'No se pudo guardar el juego. Inténtalo otra vez.')
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight">
          {editing ? 'Editar juego' : 'Añadir juego'}
        </h1>
        <p className="text-sm text-muted">
          {editing
            ? 'Retoca cualquier dato de la ficha: se guarda al instante.'
            : 'Desde el catálogo en un toque, o a mano si el juego es menos conocido.'}
        </p>
      </div>

      {catalogSource && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-line bg-card p-3">
          <p className="min-w-0 flex-1 text-xs text-muted">
            Esta ficha viene del catálogo. Puedes recuperar la versión más reciente de sus reglas.
          </p>
          <Button size="sm" onClick={() => setConfirmRefresh(true)}>
            <IconRefresh className="h-4 w-4" />
            Actualizar ficha
          </Button>
        </div>
      )}

      {id && loading && !editing ? (
        <div className="space-y-3 rounded-2xl border border-line bg-card p-4">
          <div className="h-10 w-full rounded-xl bg-elev shimmer" />
          <div className="h-10 w-full rounded-xl bg-elev shimmer" />
          <div className="h-24 w-full rounded-xl bg-elev shimmer" />
        </div>
      ) : (
        <>
          {!editing && (
            <div className="flex gap-1 rounded-2xl border border-line bg-card p-1">
              <button
                type="button"
                onClick={() => setTab('catalogo')}
                className={cn(
                  'min-h-10 flex-1 rounded-xl px-3 text-sm font-bold transition-colors',
                  tab === 'catalogo' ? 'bg-accent text-accent-ink' : 'text-muted hover:text-ink',
                )}
              >
                Desde catálogo
              </button>
              <button
                type="button"
                onClick={() => setTab('manual')}
                className={cn(
                  'min-h-10 flex-1 rounded-xl px-3 text-sm font-bold transition-colors',
                  tab === 'manual' ? 'bg-accent text-accent-ink' : 'text-muted hover:text-ink',
                )}
              >
                A mano
              </button>
            </div>
          )}

          {tab === 'catalogo' && !editing ? (
        <div className="space-y-3">
          <p className="text-sm text-muted">
            Toca «Añadir» en los juegos que tengas: se crean con su ficha de reglas completa
            (preparación, turno, puntuación y aclaraciones). Podrás editarlos después desde su ficha.
          </p>

          <div className="flex h-11 items-center gap-2 rounded-xl border border-line bg-card px-3">
            <IconSearch className="h-5 w-5 shrink-0 text-muted" />
            <input
              value={catalogQuery}
              onChange={(e) => setCatalogQuery(e.target.value)}
              placeholder="Buscar en el catálogo…"
              aria-label="Buscar en el catálogo"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted/70"
            />
          </div>

          {saveError && <p className="text-sm text-rose-500">{saveError}</p>}

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {catalogVisible.map((cat) => {
              const added = games.some((g) => g.catalogId === cat.id)
              return (
                <CatalogCard
                  key={cat.id}
                  cat={cat}
                  added={added}
                  busy={saving}
                  onAdd={() => void addFromCatalog(cat)}
                />
              )
            })}
          </div>

          {catalogVisible.length === 0 && (
            <p className="rounded-2xl border border-dashed border-line bg-card p-6 text-center text-sm text-muted">
              No hay resultados para «{catalogQuery}». Añádelo a mano en la pestaña «A mano».
            </p>
          )}
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            void submit()
          }}
          className="space-y-5 rounded-2xl border border-line bg-card p-4"
        >
          <Field label="Título del juego" htmlFor="game-title">
            <input
              id="game-title"
              value={draft.title}
              onChange={(e) => patch({ title: e.target.value })}
              placeholder="Ej.: Los Colonos de Catán"
              className={inputClasses}
              required
            />
          </Field>

          <Field
            label="URL de la imagen (opcional)"
            htmlFor="game-image"
            hint="Pega el enlace de una portada (BGG, editorial…). Si lo dejas vacío, se genera un degradado con las iniciales."
          >
            <input
              id="game-image"
              value={draft.image ?? ''}
              onChange={(e) => patch({ image: e.target.value })}
              placeholder="https://…"
              inputMode="url"
              className={inputClasses}
            />
          </Field>

          <div className="grid grid-cols-2 gap-3">
            <Field label="Jugadores mínimo" htmlFor="players-min">
              <input
                id="players-min"
                type="number"
                min={1}
                max={20}
                value={draft.playersMin}
                onChange={(e) => patch({ playersMin: Number(e.target.value) || 0 })}
                className={inputClasses}
              />
            </Field>
            <Field label="Jugadores máximo" htmlFor="players-max">
              <input
                id="players-max"
                type="number"
                min={1}
                max={20}
                value={draft.playersMax}
                onChange={(e) => patch({ playersMax: Number(e.target.value) || 0 })}
                className={inputClasses}
              />
            </Field>
          </div>

          <Field label="Duración estimada (minutos)" htmlFor="duration">
            <input
              id="duration"
              type="number"
              min={5}
              max={600}
              value={draft.durationMin}
              onChange={(e) => patch({ durationMin: Number(e.target.value) || 0 })}
              className={inputClasses}
            />
          </Field>

          <div className="space-y-2">
            <p className="text-sm font-bold">Dificultad para novatos</p>
            <div className="flex flex-wrap gap-2">
              {DIFFICULTY_OPTIONS.map((d) => (
                <Chip
                  key={d}
                  active={draft.difficulty === d}
                  onClick={() => patch({ difficulty: d })}
                >
                  {DIFFICULTY_LABELS[d]}
                </Chip>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-bold">Categorías / etiquetas</p>
            <p className="text-xs text-muted">Aparecen en la ficha y sirven para filtrar tu ludoteca.</p>
            <div className="flex flex-wrap gap-2">
              {GAME_TAG_KEYS.map((tag) => {
                const active = (draft.tags ?? []).includes(tag)
                return (
                  <Chip
                    key={tag}
                    active={active}
                    onClick={() =>
                      patch({
                        tags: active
                          ? (draft.tags ?? []).filter((t) => t !== tag)
                          : [...(draft.tags ?? []), tag],
                      })
                    }
                  >
                    {GAME_TAGS[tag].label}
                  </Chip>
                )
              })}
            </div>
          </div>

          <StringListEditor
            label="Preparación (checklist)"
            hint="Lo que hay que montar antes de empezar: se convierte en una checklist interactiva."
            items={draft.setup}
            onChange={(setup) => patch({ setup })}
            placeholder="Ej.: Baraja las cartas y reparte 5 a cada jugador"
            addLabel="Añadir paso"
          />

          <StringListEditor
            label="Estructura del turno"
            hint="Pasos numerados de lo que hace un jugador en su turno."
            items={draft.turn}
            onChange={(turn) => patch({ turn })}
            placeholder="Ej.: Tira los dados y cobra recursos"
            addLabel="Añadir paso"
          />

          <Field label="Condición de fin de partida" htmlFor="end-condition">
            <textarea
              id="end-condition"
              value={draft.endCondition}
              onChange={(e) => patch({ endCondition: e.target.value })}
              placeholder="Ej.: La partida termina cuando alguien alcanza 10 puntos de victoria."
              rows={2}
              className={textareaClasses}
            />
          </Field>

          <Field
            label="Habilidades fuera del turno (opcional)"
            htmlFor="anytime"
            hint="Se muestra como aviso en la ficha y durante la partida: poderes que actúan en cualquier momento, reacciones, bloqueos…"
          >
            <textarea
              id="anytime"
              value={draft.anytime ?? ''}
              onChange={(e) => patch({ anytime: e.target.value })}
              placeholder="Ej.: Las cartas de personaje pueden usarse en cualquier momento, incluso fuera de tu turno."
              rows={2}
              className={textareaClasses}
            />
          </Field>

          <StringListEditor
            label="Cómo se suman los puntos"
            items={draft.scoring}
            onChange={(scoring) => patch({ scoring })}
            placeholder="Ej.: Cada pueblo vale 1 punto de victoria"
            addLabel="Añadir regla de puntuación"
          />

          <ForgottenListEditor items={draft.forgotten} onChange={(forgotten) => patch({ forgotten })} />

          <ExpansionListEditor
            items={draft.expansions ?? []}
            onChange={(expansions) => patch({ expansions })}
          />

          {errors.length > 0 && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-sm text-rose-600 dark:text-rose-400">
              <p className="font-bold">Revisa estos detalles:</p>
              <ul className="mt-1 list-inside list-disc space-y-0.5">
                {errors.map((e, i) => (
                  <li key={i}>{e}</li>
                ))}
              </ul>
            </div>
          )}
          {saveError && <p className="text-sm text-rose-500">{saveError}</p>}

          <div className="flex flex-wrap gap-2">
            <Button type="submit" variant="primary" size="lg" disabled={saving} className="flex-1">
              {saving ? 'Guardando…' : editing ? 'Guardar cambios' : 'Guardar juego'}
            </Button>
            <Link to={editing ? `/juego/${editing.id}` : '/'}>
              <Button size="lg">Cancelar</Button>
            </Link>
          </div>
        </form>
      )}
        </>
      )}

      <ConfirmDialog
        open={confirmRefresh}
        title="¿Restaurar la ficha del catálogo?"
        description="Se reemplazarán los datos actuales por la versión más reciente del catálogo. Tus cambios manuales en las reglas se perderán, pero podrás revisarlos antes de guardar."
        confirmLabel="Restaurar"
        onConfirm={() => {
          if (catalogSource) {
            setDraft(catalogToDraft(catalogSource))
            setTab('manual')
          }
          setConfirmRefresh(false)
        }}
        onClose={() => setConfirmRefresh(false)}
      />
    </div>
  )
}
