import type { Scale } from '../types'

interface KeyInput {
  key: string
  shiftKey: boolean
  current: number
  largeStep?: number
  rtl: boolean
}

/** The value a key press asks for, or `null` if the key isn't a slider key. */
export function keyTarget(scale: Scale, input: KeyInput): number | null {
  const { key, shiftKey, current, rtl } = input
  const big = input.largeStep ?? scale.step * 10
  const delta = shiftKey ? big : scale.step

  switch (key) {
    case 'ArrowUp':
      return current + delta
    case 'ArrowDown':
      return current - delta
    case 'ArrowRight':
      return current + (rtl ? -delta : delta)
    case 'ArrowLeft':
      return current + (rtl ? delta : -delta)
    case 'PageUp':
      return current + big
    case 'PageDown':
      return current - big
    case 'Home':
      return scale.min
    case 'End':
      return scale.max
    default:
      return null
  }
}
