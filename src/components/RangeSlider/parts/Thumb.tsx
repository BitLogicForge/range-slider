import type { KeyboardEvent, ReactNode, Ref } from 'react'
import { classNames, cssVars } from '../utils/dom'

interface ThumbProps {
  ref: Ref<HTMLDivElement>
  value: number
  percent: number
  /** The bounds this knob can currently reach. */
  min: number
  max: number
  active: boolean
  disabled: boolean
  /** Tooltip content; omit for no tooltip. */
  tooltip?: ReactNode
  /** Human-readable value for screen readers. */
  valueText?: string
  label?: string
  labelledBy?: string
  onKeyDown: (e: KeyboardEvent) => void
  onFocus: () => void
}

export function Thumb({
  ref,
  value,
  percent,
  min,
  max,
  active,
  disabled,
  tooltip,
  valueText,
  label,
  labelledBy,
  onKeyDown,
  onFocus,
}: ThumbProps) {
  return (
    <div
      ref={ref}
      className={classNames('rs__thumb', active && 'rs__thumb--active')}
      style={cssVars({ '--rs-pos': `${percent}%` })}
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-disabled={disabled || undefined}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={valueText}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
    >
      {tooltip != null && (
        <span className="rs__tooltip" aria-hidden="true">
          {tooltip}
        </span>
      )}
    </div>
  )
}
