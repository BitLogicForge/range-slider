import type { ReactNode } from 'react'
import type { RangeSliderProps } from '../types'

interface Display {
  /** What the tooltip shows. */
  content: ReactNode
  /** Plain-text version for `aria-valuetext`, when there is one. */
  text: string | undefined
}

/**
 * How a value is presented: the formatter wins, then the label of the
 * matching `data` item, then the number itself.
 */
export function displayValue(
  value: number,
  { data, formatValue }: Pick<RangeSliderProps, 'data' | 'formatValue'>,
): Display {
  const item = data?.find((entry) => entry.value === value)
  if (formatValue) {
    const text = formatValue(value, item)
    return { content: text, text }
  }
  const label = item?.label
  if (label == null) return { content: value, text: undefined }
  const plain = typeof label === 'string' || typeof label === 'number'
  return { content: label, text: plain ? String(label) : undefined }
}
