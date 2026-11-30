import type { ForgottenRule, Game, GameExpansion } from '../types'

const KEY_PREFIX = 'sl:expansions:'

/** Expansiones activadas en este dispositivo para un juego. */
export function loadActiveExpansionIds(gameId: string): string[] {
  try {
    const raw = localStorage.getItem(KEY_PREFIX + gameId)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : []
  } catch {
    return []
  }
}

export function saveActiveExpansionIds(gameId: string, ids: string[]): void {
  try {
    localStorage.setItem(KEY_PREFIX + gameId, JSON.stringify(ids))
  } catch {
    /* sin almacenamiento */
  }
}

/** Expansiones de un juego que están activas, en el orden del catálogo. */
export function findActiveExpansions(game: Game, activeIds: string[]): GameExpansion[] {
  return (game.expansions ?? []).filter((expansion) => activeIds.includes(expansion.id))
}

export interface ResolvedGame {
  playersMin: number
  playersMax: number
  durationMin: number
  setup: string[]
  turn: string[]
  endCondition: string
  scoring: string[]
  forgotten: ForgottenRule[]
  active: GameExpansion[]
}

/** Ficha "resuelta": base + expansiones activas mezcladas para mostrar y jugar. */
export function resolveGame(game: Game, activeIds: string[]): ResolvedGame {
  const active = findActiveExpansions(game, activeIds)

  const playersMin = Math.min(game.playersMin, ...active.map((e) => e.playersMin ?? game.playersMin))
  const playersMax = Math.max(game.playersMax, ...active.map((e) => e.playersMax ?? game.playersMax))
  const durationMin =
    game.durationMin + active.reduce((sum, e) => sum + Math.max(0, e.durationDeltaMin ?? 0), 0)

  const setup = [...game.setup, ...active.flatMap((e) => e.setup ?? [])]
  const turn = [...game.turn, ...active.flatMap((e) => e.turn ?? [])]
  const scoring = [...game.scoring, ...active.flatMap((e) => e.scoring ?? [])]
  const forgotten = [...game.forgotten, ...active.flatMap((e) => e.forgotten ?? [])]

  // La última expansión que defina fin de partida manda; si no, la base.
  const endOverride = [...active].reverse().find((e) => e.endCondition && e.endCondition.trim().length > 0)
  const endCondition = endOverride?.endCondition ?? game.endCondition

  return {
    playersMin,
    playersMax,
    durationMin,
    setup,
    turn,
    endCondition,
    scoring,
    forgotten,
    active,
  }
}

/** Clave del checklist que aísla el estado por combinación de expansiones. */
export function checklistStorageKey(gameId: string, activeIds: string[]): string {
  const suffix = [...activeIds].sort().join('+') || 'base'
  return `sl:check:${gameId}:${suffix}`
}
