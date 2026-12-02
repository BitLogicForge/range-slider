import { useRef, useState } from 'react'
import type { PointerEvent } from 'react'
import type { Scale } from '../types'
import { pointerRatio } from '../utils/dom'
import { fromRatio, snap, toPercent } from '../utils/scale'

interface Options {
  scale: Scale
  values: number[]
  vertical: boolean
  disabled: boolean
  move: (base: number[], index: number, raw: number) => number[]
  commit: (values: number[]) => void
  /** Called when a knob is picked up. */
  onGrab: (index: number) => void
}

interface Drag {
  /** `null` until the first move decides which of two stacked knobs to take. */
  index: number | null
  /** Where inside the knob it was grabbed, so it doesn't jump to the pointer. */
  offset: number
  start: number[]
  last: number[]
}

/** Which knob a press at `pointerValue` should pick up. */
function pickThumb(values: number[], pointerValue: number, onThumb: boolean) {
  if (values.length === 1) return 0
  const [lo, hi] = values
  if (lo === hi) {
    // Stacked knobs: on a direct grab let the drag direction choose,
    // otherwise a pair parked at either end could never be separated.
    if (onThumb || pointerValue === lo) return null
    return pointerValue < lo ? 0 : 1
  }
  return Math.abs(pointerValue - lo) <= Math.abs(pointerValue - hi) ? 0 : 1
}

/** Pointer interaction: click on the track, drag a knob. */
export function useSliderDrag(options: Options) {
  const { scale, values, vertical, disabled, move, commit, onGrab } = options
  const railRef = useRef<HTMLDivElement>(null)
  const dragRef = useRef<Drag | null>(null)
  const [dragging, setDragging] = useState(false)

  const ratioAt = (e: PointerEvent) =>
    railRef.current ? pointerRatio(railRef.current, e, vertical) : 0

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (disabled || e.button !== 0 || dragRef.current) return
    e.preventDefault() // no text selection, no native drag
    e.currentTarget.setPointerCapture(e.pointerId)

    const ratio = ratioAt(e)
    const pointerValue = fromRatio(scale, ratio)
    const onThumb = (e.target as Element).closest('.rs__thumb') !== null
    const index = pickThumb(values, pointerValue, onThumb)

    const drag: Drag = { index, offset: 0, start: values, last: values }
    if (index !== null) {
      onGrab(index)
      if (onThumb) drag.offset = ratio - toPercent(scale, values[index]) / 100
      else drag.last = move(values, index, pointerValue)
    }
    dragRef.current = drag
    setDragging(true)
  }

  const onPointerMove = (e: PointerEvent) => {
    const drag = dragRef.current
    if (!drag) return
    const pointerValue = fromRatio(scale, ratioAt(e) - drag.offset)
    if (drag.index === null) {
      const stacked = drag.last[0]
      if (snap(scale, pointerValue) === stacked) return
      drag.index = pointerValue < stacked ? 0 : 1
      onGrab(drag.index)
    }
    drag.last = move(drag.last, drag.index, pointerValue)
  }

  const endDrag = () => {
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null
    setDragging(false)
    if (drag.last !== drag.start) commit(drag.last)
  }

  return {
    railRef,
    dragging,
    pointerHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onLostPointerCapture: endDrag,
    },
  }
}
