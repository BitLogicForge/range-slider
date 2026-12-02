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
  if (scale.stops) return stopTarget(scale.stops, input)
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

/** Same keys on a list of stops: arrows walk item by item. */
function stopTarget(stops: number[], input: KeyInput): number | null {
  const { key, shiftKey, current, rtl } = input
  const last = stops.length - 1
  const big = Math.max(1, Math.round(input.largeStep ?? last / 5))
  const delta = shiftKey ? big : 1
  // Position of the closest stop, in case the current value isn't one.
  const at = stops.reduce(
    (best, stop, i) =>
      Math.abs(stop - current) < Math.abs(stops[best] - current) ? i : best,
    0,
  )
  const go = (offset: number) => stops[Math.min(Math.max(at + offset, 0), last)]

  switch (key) {
    case 'ArrowUp':
      return go(delta)
    case 'ArrowDown':
      return go(-delta)
    case 'ArrowRight':
      return go(rtl ? -delta : delta)
    case 'ArrowLeft':
      return go(rtl ? delta : -delta)
    case 'PageUp':
      return go(big)
    case 'PageDown':
      return go(-big)
    case 'Home':
      return stops[0]
    case 'End':
      return stops[last]
    default:
      return null
  }
}
