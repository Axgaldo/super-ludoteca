import { doc, setDoc } from 'firebase/firestore'
import { getFirebase } from './firebase'
import { uid } from './utils'
import type { User } from 'firebase/auth'

export interface SessionPlayer {
  id: string
  name: string
  score: number
}

/** Partida en curso o terminada. Diseñada para ser la base del ranking ponderado. */
export interface GameSession {
  id: string
  gameId: string
  gameTitle: string
  startedAt: number
  endedAt?: number
  /** Nº de turnos jugados (para calcular rondas) */
  turns: number
  turnIndex: number
  players: SessionPlayer[]
  /** Expansiones/variantes activas al iniciar la partida */
  expansions?: string[]
  updatedAt: number
}

const ACTIVE_KEY = 'sl:session:v1'
const ARCHIVE_KEY = 'sl:sessions:v1'
const NAMES_KEY = 'sl:session:names'

const uidSafe = () => uid()

function sanitize<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

export function loadActiveSession(): GameSession | null {
  try {
    const raw = localStorage.getItem(ACTIVE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return null
    const session = parsed as GameSession
    if (!session.id || !session.gameId || !Array.isArray(session.players)) return null
    return session
  } catch {
    return null
  }
}

export function saveActiveSession(session: GameSession | null): void {
  try {
    if (session) localStorage.setItem(ACTIVE_KEY, JSON.stringify(session))
    else localStorage.removeItem(ACTIVE_KEY)
  } catch {
    /* sin almacenamiento */
  }
}

export function createSession(
  game: { id: string; title: string },
  playerNames: string[],
  expansions: string[] = [],
): GameSession {
  const now = Date.now()
  return {
    id: uidSafe(),
    gameId: game.id,
    gameTitle: game.title,
    startedAt: now,
    turns: 0,
    turnIndex: 0,
    players: playerNames.map((name) => ({ id: uidSafe(), name, score: 0 })),
    expansions: expansions.length > 0 ? expansions : undefined,
    updatedAt: now,
  }
}

export function loadSavedNames(): string[] {
  try {
    const raw = localStorage.getItem(NAMES_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed.filter((n): n is string => typeof n === 'string') : []
  } catch {
    return []
  }
}

export function savePlayerNames(names: string[]): void {
  try {
    localStorage.setItem(NAMES_KEY, JSON.stringify(names))
  } catch {
    /* sin almacenamiento */
  }
}

/**
 * Guarda la partida terminada: en Firestore si hay sesión de Google
 * (users/{uid}/sessions), y siempre en el historial local como respaldo.
 */
export async function archiveSession(session: GameSession, user: User | null): Promise<void> {
  const archived: GameSession = { ...session, endedAt: session.endedAt ?? Date.now(), updatedAt: Date.now() }

  if (user) {
    const services = getFirebase()
    if (services) {
      try {
        await setDoc(doc(services.db, 'users', user.uid, 'sessions', archived.id), sanitize(archived))
      } catch (err) {
        console.error('No se pudo guardar la partida en Firestore:', err)
      }
    }
  }

  try {
    const raw = localStorage.getItem(ARCHIVE_KEY)
    const list: GameSession[] = raw ? (JSON.parse(raw) as GameSession[]) : []
    list.unshift(archived)
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(list.slice(0, 200)))
  } catch {
    /* sin almacenamiento */
  }
}
