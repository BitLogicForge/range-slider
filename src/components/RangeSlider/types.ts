import type { CSSProperties, ReactNode } from 'react'

export interface SliderMark {
  value: number
  label?: ReactNode
}

/** What the component hands to callbacks: a number, or a pair in range mode. */
export type SliderValue = number | [number, number]

interface BaseProps {
  min?: number
  max?: number
  step?: number
  /** Jump for PageUp / PageDown / Shift+Arrow. Defaults to 10 steps. */
  largeStep?: number
  /** Range only: the smallest gap the two knobs may have. */
  minDistance?: number
  disabled?: boolean
  orientation?: 'horizontal' | 'vertical'
  /** `sm` | `md` | `lg`, or any name added with the `.rs-size()` Less mixin. */
  size?: string
  /** A key of `@rs-palette`, or any name added with `.rs-theme()`. */
  color?: string
  /** `true` = a tick on every step; or explicit values / `{ value, label }`. */
  marks?: boolean | Array<number | SliderMark>
  /** `auto` shows the value bubble on hover, focus and drag. */
  tooltip?: 'auto' | 'always' | 'never'
  /** Used for the tooltip and for `aria-valuetext`. */
  formatValue?: (value: number) => string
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
}
