import type { GameDraft, GameTag } from '../../types'
import type { CatalogGame } from './types'
import { CLASICOS } from './clasicos'
import { NUEVOS } from './nuevos'
import { BGG_IMAGES } from './images'

export type { CatalogEntry, CatalogGame } from './types'

/**
 * Etiquetas / categorías de cada juego del catálogo.
 * Al añadir un juego nuevo a clasicos.ts o nuevos.ts, añade también sus etiquetas aquí.
 */
const TAGS: Record<string, GameTag[]> = {
  // Clásicos
  catan: ['euro', 'estrategia', 'familiar'],
  carcassonne: ['euro', 'familiar'],
  'aventureros-europa': ['familiar', 'euro'],
  azul: ['abstracto', 'familiar', 'euro'],
  splendor: ['euro', 'familiar'],
  'small-world': ['estrategia', 'tematico', 'familiar'],
  decrypto: ['party'],
  codenames: ['party'],
  dixit: ['party', 'familiar'],
  'siete-maravillas': ['euro', 'estrategia'],
  'love-letter': ['filler', 'familiar'],
  kingdomino: ['familiar', 'filler', 'abstracto'],
  'sushi-go': ['filler', 'party', 'familiar'],
  coup: ['party', 'filler'],
  wingspan: ['euro', 'estrategia'],
  root: ['estrategia', 'tematico'],
  jaipur: ['duelos', 'euro'],
  hanabi: ['cooperativo', 'filler'],
  'the-mind': ['cooperativo', 'party', 'filler'],
  'toma-6': ['filler', 'party'],
  dobble: ['party', 'filler', 'familiar'],
  'exploding-kittens': ['party', 'filler'],
  // Ampliación v1.1.0
  'castillos-toscana': ['euro', 'estrategia'],
  'castillos-borgona': ['euro'],
  ankh: ['estrategia', 'tematico'],
  rattus: ['euro', 'estrategia'],
  cascadia: ['familiar', 'abstracto', 'euro'],
  zombicide: ['cooperativo', 'tematico'],
  'marvel-zombies': ['cooperativo', 'tematico'],
  fallout: ['tematico', 'estrategia'],
  'gloomhaven-garras': ['cooperativo', 'campana', 'tematico'],
  'dilema-del-rey': ['campana', 'tematico', 'estrategia'],
  'little-secret': ['party', 'filler'],
  cubitos: ['familiar', 'party'],
  furnace: ['euro', 'estrategia'],
  'terraforming-mars': ['euro', 'estrategia'],
  'one-round': ['party', 'cooperativo', 'filler'],
  'feed-the-kraken': ['party', 'tematico'],
  'chao-pescao': ['party', 'filler'],
  'wonders-duel-7': ['duelos', 'euro'],
  quest: ['party'],
  heroquest: ['tematico', 'familiar'],
  'brass-lancashire': ['euro', 'estrategia'],
}

/** Catálogo completo (43 juegos), con etiquetas y portadas de BGG. */
export const CATALOG: CatalogGame[] = [...CLASICOS, ...NUEVOS].map((entry) => {
  const images = BGG_IMAGES[entry.id]
  return {
    ...entry,
    tags: TAGS[entry.id] ?? [],
    image: entry.image ?? images?.image,
    imageWide: entry.imageWide ?? images?.imageWide,
  }
})

/** Ids de los juegos de ejemplo del Modo Invitado Local. */
export const DEMO_CATALOG_IDS = ['catan', 'small-world', 'decrypto'] as const

/** Convierte una ficha del catálogo en un borrador editable (copias, sin referencias compartidas). */
export function catalogToDraft(c: CatalogGame): GameDraft {
  return {
    title: c.title,
    image: c.image,
    imageWide: c.imageWide,
    playersMin: c.playersMin,
    playersMax: c.playersMax,
    durationMin: c.durationMin,
    difficulty: c.difficulty,
    tags: [...c.tags],
    expansions: c.expansions?.map((e) => ({
      ...e,
      setup: e.setup ? [...e.setup] : undefined,
      turn: e.turn ? [...e.turn] : undefined,
      scoring: e.scoring ? [...e.scoring] : undefined,
      forgotten: e.forgotten ? e.forgotten.map((f) => ({ ...f })) : undefined,
    })),
    setup: [...c.setup],
    turn: [...c.turn],
    endCondition: c.endCondition,
    anytime: c.anytime,
    scoring: [...c.scoring],
    forgotten: c.forgotten.map((f) => ({ ...f })),
  }
}

/** Busca un juego del catálogo por su id. */
export function findCatalogGame(id: string): CatalogGame | undefined {
  return CATALOG.find((c) => c.id === id)
}
