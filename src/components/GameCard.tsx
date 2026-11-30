import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Game } from '../types'
import { DIFFICULTY_CLASSES, DIFFICULTY_LABELS, GAME_TAGS } from '../types'
import { cn, coverGradient, formatDuration, formatPlayersShort, initials } from '../lib/utils'
import { IconClock, IconUsers } from './icons'

/** Tarjeta de juego con la portada como protagonista. */
export function GameCard({ game }: { game: Game }) {
  const [imageFailed, setImageFailed] = useState(false)
  const showImage = Boolean(game.image) && !imageFailed

  return (
    <Link
      to={`/juego/${game.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-lg active:scale-[0.98]"
    >
      <div className={cn('relative aspect-[3/4] w-full overflow-hidden', !showImage && coverGradient(game.title))}>
        {showImage ? (
          <img
            src={game.image}
            alt={`Portada de ${game.title}`}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-5xl font-extrabold tracking-wider text-white/90 drop-shadow-md">
              {initials(game.title)}
            </span>
          </div>
        )}

        {/* Degradado para que el texto respire sobre la portada */}
        <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent" aria-hidden="true" />

        <span
          className={cn(
            'absolute right-2 top-2 rounded-full border px-2 py-0.5 text-[10px] font-bold backdrop-blur',
            DIFFICULTY_CLASSES[game.difficulty],
          )}
        >
          {DIFFICULTY_LABELS[game.difficulty]}
        </span>

        <div className="absolute inset-x-0 bottom-0 space-y-1.5 p-3">
          <h3 className="line-clamp-2 text-sm font-extrabold leading-tight text-white drop-shadow">
            {game.title}
          </h3>
          <div className="flex items-center gap-3 text-[11px] font-semibold text-white/85">
            <span className="inline-flex items-center gap-1">
              <IconUsers className="h-3.5 w-3.5" />
              {formatPlayersShort(game)}
            </span>
            <span className="inline-flex items-center gap-1">
              <IconClock className="h-3.5 w-3.5" />
              {formatDuration(game.durationMin)}
            </span>
          </div>
        </div>
      </div>

      {game.tags && game.tags.length > 0 && (
        <div className="flex flex-wrap gap-1 px-3 py-2">
          {game.tags.slice(0, 2).map((tag) => (
            <span
              key={tag}
              className={cn('rounded-full border px-1.5 py-0.5 text-[10px] font-bold', GAME_TAGS[tag].classes)}
            >
              {GAME_TAGS[tag].label}
            </span>
          ))}
        </div>
      )}
    </Link>
  )
}
