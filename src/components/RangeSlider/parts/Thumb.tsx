import type { KeyboardEvent, Ref } from 'react'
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
  orientation: 'horizontal' | 'vertical'
  showTooltip: boolean
  formatValue?: (value: number) => string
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
  orientation,
  showTooltip,
  formatValue,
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
      aria-orientation={orientation}
      aria-disabled={disabled || undefined}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      aria-valuetext={formatValue?.(value)}
      onKeyDown={onKeyDown}
      onFocus={onFocus}
    >
      {showTooltip && (
        <span className="rs__tooltip" aria-hidden="true">
          {formatValue ? formatValue(value) : value}
        </span>
      )}
    </div>
  )
}
