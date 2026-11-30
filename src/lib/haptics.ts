/** Vibración corta en móviles compatibles (dados, jugador inicial, etc.). */
export function haptic(pattern: number | number[] = 12): void {
  try {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(pattern)
    }
  } catch {
    /* sin soporte */
  }
}
