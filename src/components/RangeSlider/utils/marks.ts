import type { RangeSliderProps, Scale, SliderMark } from '../types'

const MAX_AUTO_MARKS = 100

/** Resolves the `marks` prop into a list of in-bounds marks. */
export function buildMarks(
  marks: RangeSliderProps['marks'],
  { min, max, step, span, precision }: Scale,
): SliderMark[] {
  if (!marks) return []
  if (marks === true) {
    const count = Math.floor(span / step)
    if (count > MAX_AUTO_MARKS) return []
    return Array.from({ length: count + 1 }, (_, i) => ({
      value: Number((min + i * step).toFixed(precision)),
    }))
  }
  return marks
    .map((mark) => (typeof mark === 'number' ? { value: mark } : mark))
    .filter((mark) => mark.value >= min && mark.value <= max)
}
