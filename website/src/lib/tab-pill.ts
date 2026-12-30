/** Direction of a tab pill move. Forward means the later item in reading order. */
export function glideDirection(fromIndex: number, toIndex: number): 'forward' | 'back' | 'none' {
  if (fromIndex === toIndex) return 'none'
  return toIndex > fromIndex ? 'forward' : 'back'
}

export type PillBox = {
  left: number
  top: number
  right: number
  bottom: number
  width: number
  height: number
}

/** Place the pill on the selected control, relative to the track. */
export function pillBoxFromRects(
  track: { left: number; top: number; width: number; height: number },
  item: { left: number; top: number; width: number; height: number },
): PillBox {
  const left = item.left - track.left
  const top = item.top - track.top
  return {
    left,
    top,
    right: track.width - left - item.width,
    bottom: track.height - top - item.height,
    width: item.width,
    height: item.height,
  }
}
