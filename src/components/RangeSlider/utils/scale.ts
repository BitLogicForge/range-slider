// Pure value maths: everything that turns numbers into valid slider values.

import type { RangeSliderProps, Scale, SliderValue } from '../types'

export const clamp = (n: number, lo: number, hi: number) =>
  Math.min(Math.max(n, lo), hi)

const decimals = (n: number) => {
  const [, fraction = '', exponent = '0'] =
    /^-?\d*\.?(\d*)(?:e([+-]?\d+))?$/.exec(String(n)) ?? []
  return Math.max(0, fraction.length - Number(exponent))
}

/** Sorted, de-duplicated values of the `data` prop, or `null` without data. */
function toStops(data: RangeSliderProps['data']) {
  const values = (data ?? [])
    .map((item) => item.value)
    .filter(Number.isFinite)
    .sort((a, b) => a - b)
  const stops = values.filter((v, i) => v !== values[i - 1])
  return stops.length > 0 ? stops : null
}

/** The stop closest to `raw`; the lower one on a tie. */
const nearestStop = (stops: number[], raw: number) =>
  stops.reduce((best, stop) =>
    Math.abs(stop - raw) < Math.abs(best - raw) ? stop : best,
  )

export function createScale(props: RangeSliderProps): Scale {
  const stops = toStops(props.data)
  const min = stops ? stops[0] : (props.min ?? 0)
  const max = stops ? stops[stops.length - 1] : Math.max(props.max ?? 100, min)
  const step = props.step && props.step > 0 ? props.step : 1
  const span = max - min
  const range = props.range === true
  return {
    min,
    max,
    step,
    span,
    range,
    stops,
    precision: Math.min(Math.max(decimals(step), decimals(min)), 20),
    gap: range ? clamp(props.minDistance ?? 0, 0, span) : 0,
  }
}

/** Position of a value along the rail, 0–100. */
export const toPercent = ({ min, span }: Scale, value: number) =>
  span === 0 ? 0 : ((value - min) / span) * 100

/** Value at a position along the rail, where 0 is min and 1 is max. */
export const fromRatio = ({ min, span }: Scale, ratio: number) =>
  min + ratio * span

/** Rounds to the nearest stop, or to the step grid, within [min, max]. */
export function snap({ min, max, step, precision, stops }: Scale, raw: number) {
  if (stops) return nearestStop(stops, raw)
  const stepped = min + Math.round((raw - min) / step) * step
  // The last partial step still reaches max when (max - min) % step !== 0.
  const nearest = Math.abs(raw - max) < Math.abs(raw - stepped) ? max : stepped
  return Number(clamp(nearest, min, max).toFixed(precision))
}

/** Snaps a knob's new value and keeps it on its side of the other knob. */
export function constrain(
  scale: Scale,
  values: number[],
  index: number,
  raw: number,
) {
  const next = snap(scale, raw)
  if (!scale.range) return next
  const { min, max, gap, stops } = scale
  const [lo, hi] =
    index === 0
      ? [min, Math.max(min, values[1] - gap)]
      : [Math.min(max, values[0] + gap), max]
  if (!stops) return clamp(next, lo, hi)
  // Only stops the other knob leaves room for; stay put if there are none.
  const reachable = stops.filter((stop) => stop >= lo && stop <= hi)
  return reachable.length > 0 ? nearestStop(reachable, raw) : values[index]
}

/** Turns any `value` / `defaultValue` prop into a sorted, in-bounds array. */
export function toInternal(scale: Scale, input: number | number[] | undefined) {
  const { min, max, range } = scale
  const safe = (v: number) => clamp(Number.isFinite(v) ? v : min, min, max)
  if (!range) {
    return [safe(typeof input === 'number' ? input : (input?.[0] ?? min))]
  }
  const pair = Array.isArray(input) ? input : [input ?? min, input ?? max]
  return pair
    .slice(0, 2)
    .map(safe)
    .sort((a, b) => a - b)
}

/** The shape callbacks receive: a number, or a pair in range mode. */
export const toExternal = (scale: Scale, values: number[]): SliderValue =>
  scale.range ? [values[0], values[1]] : values[0]

/** The interval the fill covers. */
export const selection = (scale: Scale, values: number[]) =>
  scale.range ? [values[0], values[1]] : [scale.min, values[0]]
