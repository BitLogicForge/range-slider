import { useState } from 'react'
import type { RangeSliderProps, Scale, SliderValue } from '../types'
import { constrain, toExternal, toInternal } from '../utils/scale'

type Emit = ((value: SliderValue) => void) | undefined

/** Controlled / uncontrolled value state and the callbacks that report it. */
export function useSliderValue(props: RangeSliderProps, scale: Scale) {
  const [internal, setInternal] = useState(() =>
    toInternal(scale, props.defaultValue),
  )
  const controlled = props.value !== undefined
  const values = toInternal(scale, controlled ? props.value : internal)

  /**
   * Moves one knob and fires `onChange`. Returns the new values, or `base`
   * itself when nothing changed.
   */
  const move = (base: number[], index: number, raw: number) => {
    const next = constrain(scale, base, index, raw)
    if (next === base[index]) return base
    const result = [...base]
    result[index] = next
    if (!controlled) setInternal(result)
    ;(props.onChange as Emit)?.(toExternal(scale, result))
    return result
  }

  /** Fires `onChangeEnd`. */
  const commit = (result: number[]) => {
    ;(props.onChangeEnd as Emit)?.(toExternal(scale, result))
  }

  return { values, move, commit }
}
