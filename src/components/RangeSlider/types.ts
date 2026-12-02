import type { CSSProperties, ReactNode } from 'react'

/** One stop on the slider. `label` is optional. */
export interface SliderItem {
  value: number
  label?: ReactNode
}

export type SliderMark = SliderItem

/** What the component hands to callbacks: a number, or a pair in range mode. */
export type SliderValue = number | [number, number]

interface BaseProps {
  /**
   * Stops supplied as data, e.g. from an API: `{ value, label }` or `{ value }`.
   * The knobs can only land on these values; `min`, `max` and `step` are
   * ignored, and the items are drawn as marks unless `marks` says otherwise.
   */
  data?: SliderItem[]
  min?: number
  max?: number
  step?: number
  /**
   * Jump for PageUp / PageDown / Shift+Arrow. Defaults to 10 steps. With
   * `data` it counts items and defaults to about a fifth of the list.
   */
  largeStep?: number
  /** Range only: the smallest gap the two knobs may have. */
  minDistance?: number
  disabled?: boolean
  /** `sm` | `md` | `lg`, or any name added with the `.rs-size()` Less mixin. */
  size?: string
  /** A key of `@rs-palette`, or any name added with `.rs-theme()`. */
  color?: string
  /** `true` = a tick on every step; or explicit values / `{ value, label }`. */
  marks?: boolean | Array<number | SliderItem>
  /** `auto` shows the value bubble on hover, focus and drag. */
  tooltip?: 'auto' | 'always' | 'never'
  /**
   * Text for the tooltip and `aria-valuetext`. Receives the matching `data`
   * item when there is one. Without a formatter the item's label is shown,
   * or the plain value.
   */
  formatValue?: (value: number, item?: SliderItem) => string
  /** Renders hidden input(s) so the value is submitted with a form. */
  name?: string
  id?: string
  className?: string
  /** Also the place for runtime overrides, e.g. `{ '--rs-accent': 'tomato' }`. */
  style?: CSSProperties
  'aria-label'?: string
  'aria-labelledby'?: string
  /** Range only: accessible names of the two knobs. */
  thumbLabels?: [string, string]
}

interface SingleProps extends BaseProps {
  range?: false
  value?: number
  defaultValue?: number
  /** Fires continuously while the value changes. */
  onChange?: (value: number) => void
  /** Fires once when a drag ends or a key changes the value. */
  onChangeEnd?: (value: number) => void
}

interface RangeProps extends BaseProps {
  /** Two knobs selecting an interval. */
  range: true
  value?: [number, number]
  defaultValue?: [number, number]
  onChange?: (value: [number, number]) => void
  onChangeEnd?: (value: [number, number]) => void
}

export type RangeSliderProps = SingleProps | RangeProps

/** The numeric rules of one slider, resolved from its props. */
export interface Scale {
  min: number
  max: number
  step: number
  /** max - min */
  span: number
  /** Decimal places values are rounded to. */
  precision: number
  range: boolean
  /** Smallest allowed distance between the two knobs (0 for a single knob). */
  gap: number
  /** Sorted values from `data`; `null` when the slider runs on min/max/step. */
  stops: number[] | null
}
