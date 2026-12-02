import type { Scale, SliderMark } from '../types'
import { classNames, cssVars } from '../utils/dom'
import { toPercent } from '../utils/scale'

interface MarksProps {
  marks: SliderMark[]
  scale: Scale
  /** Selected interval; marks inside it are drawn as active. */
  from: number
  to: number
}

export function Marks({ marks, scale, from, to }: MarksProps) {
  return marks.map((mark) => {
    const active = mark.value >= from && mark.value <= to
    const style = cssVars({ '--rs-pos': `${toPercent(scale, mark.value)}%` })
    return (
      <span key={mark.value} aria-hidden="true">
        <span
          className={classNames('rs__mark', active && 'rs__mark--active')}
          style={style}
        />
        {mark.label != null && (
          <span
            className={classNames('rs__label', active && 'rs__label--active')}
            style={style}
          >
            <span>{mark.label}</span>
          </span>
        )}
      </span>
    )
  })
}
