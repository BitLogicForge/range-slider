import { useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useSliderDrag } from './hooks/useSliderDrag'
import { useSliderValue } from './hooks/useSliderValue'
import { Marks } from './parts/Marks'
import { Thumb } from './parts/Thumb'
import type { RangeSliderProps } from './types'
import { classNames, cssVars, isRtl } from './utils/dom'
import { displayValue } from './utils/format'
import { keyTarget } from './utils/keyboard'
import { buildMarks } from './utils/marks'
import { createScale, selection, toPercent } from './utils/scale'
import './styles/index.less'

export function RangeSlider(props: RangeSliderProps) {
  const {
    disabled = false,
    size = 'md',
    tooltip = 'auto',
    thumbLabels = ['Minimum', 'Maximum'],
    color,
    name,
  } = props
  const scale = createScale(props)
  const { range, min, max, gap } = scale

  const { values, move, commit } = useSliderValue(props, scale)

  // The knob touched last: it sits on top and receives focus.
  const [active, setActive] = useState(0)
  const thumbRefs = useRef<Array<HTMLDivElement | null>>([])
  const grab = (index: number) => {
    setActive(index)
    thumbRefs.current[index]?.focus({ preventScroll: true })
  }

  const { railRef, dragging, pointerHandlers } = useSliderDrag({
    scale,
    values,
    disabled,
    move,
    commit,
    onGrab: grab,
  })

  const handleKeyDown = (index: number) => (e: KeyboardEvent) => {
    if (disabled || dragging) return
    const target = keyTarget(scale, {
      key: e.key,
      shiftKey: e.shiftKey,
      current: values[index],
      largeStep: props.largeStep,
      rtl: isRtl(e.currentTarget),
    })
    if (target === null) return
    e.preventDefault()
    const next = move(values, index, target)
    if (next !== values) commit(next)
  }

  const [from, to] = selection(scale, values)
  // Data items double as marks unless `marks` is set explicitly.
  const marks = buildMarks(props.marks ?? props.data, scale)

  return (
    <div
      id={props.id}
      className={classNames(
        'rs',
        range ? 'rs--range' : 'rs--single',
        `rs--${size}`,
        `rs--tooltip-${tooltip}`,
        color && `rs--${color}`,
        marks.some((mark) => mark.label != null) && 'rs--labelled',
        dragging && 'rs--dragging',
        disabled && 'rs--disabled',
        props.className,
      )}
      style={{
        ...cssVars({
          '--rs-start': `${toPercent(scale, from)}%`,
          '--rs-end': `${toPercent(scale, to)}%`,
        }),
        ...props.style,
      }}
      role={range ? 'group' : undefined}
      aria-label={range ? props['aria-label'] : undefined}
      aria-labelledby={range ? props['aria-labelledby'] : undefined}
      {...pointerHandlers}
    >
      <div className="rs__rail" />
      <div ref={railRef} className="rs__inner">
        <div className="rs__fill" />
        <Marks marks={marks} scale={scale} from={from} to={to} />
        {values.map((value, i) => {
          const display = displayValue(value, props)
          return (
            <Thumb
              key={i}
              ref={(el) => {
                thumbRefs.current[i] = el
              }}
              value={value}
              percent={toPercent(scale, value)}
              min={range && i === 1 ? Math.min(max, values[0] + gap) : min}
              max={range && i === 0 ? Math.max(min, values[1] - gap) : max}
              active={active === i}
              disabled={disabled}
              tooltip={tooltip === 'never' ? undefined : display.content}
              valueText={display.text}
              label={range ? thumbLabels[i] : props['aria-label']}
              labelledBy={range ? undefined : props['aria-labelledby']}
              onKeyDown={handleKeyDown(i)}
              onFocus={() => setActive(i)}
            />
          )
        })}
      </div>

      {name &&
        values.map((value, i) => (
          <input
            key={i}
            type="hidden"
            name={name}
            value={value}
            disabled={disabled}
          />
        ))}
    </div>
  )
}
