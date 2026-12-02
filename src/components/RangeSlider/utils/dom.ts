import type { CSSProperties } from 'react'

export const isRtl = (el: Element | null) =>
  el !== null && getComputedStyle(el).direction === 'rtl'

/** Pointer position along the rail: 0 at min, 1 at max (unclamped). */
export function pointerRatio(
  rail: Element,
  point: { clientX: number; clientY: number },
  vertical: boolean,
) {
  const rect = rail.getBoundingClientRect()
  if (vertical) {
    return rect.height ? (rect.bottom - point.clientY) / rect.height : 0
  }
  const ratio = rect.width ? (point.clientX - rect.left) / rect.width : 0
  return isRtl(rail) ? 1 - ratio : ratio
}

export const classNames = (...names: Array<string | false | undefined>) =>
  names.filter(Boolean).join(' ')

/** Inline custom properties, e.g. `cssVars({ '--rs-pos': '40%' })`. */
export const cssVars = (vars: Record<`--${string}`, string>) =>
  vars as CSSProperties
