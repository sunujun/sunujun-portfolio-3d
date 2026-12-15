// Keep the projection in the same coordinate system as the responsive text.
export const mobileLayout = (width: number, height: number) => width <= 760 && (height >= 500 || width < 520)

export const onTouch = (width: number, coarse: boolean) => width <= 760 || coarse

export function drawingArea(width: number, height: number, dpr: number) {
  const portrait = mobileLayout(width, height)
  // The top of a portrait shot only contains HTML. Keep this crop fixed during
  // animation so the browser doesn't have to allocate a different buffer per shot.
  const top = portrait ? Math.floor(height * 0.22) : 0
  const area = width * (height - top)
  const limit = portrait ? Math.min(1.5, Math.sqrt(690000 / area)) : 2
  const ratio = Math.min(dpr, limit, 2260 / Math.max(width, height))
  return { width, height: height - top, top, ratio }
}

// Interpolate only the artwork. Native scrolling, inertia, links and history
// remain browser-controlled. Snap on jumps, long interruptions and at rest.
export function followScroll(previous: number, position: number, elapsed: number) {
  const gap = previous - position
  if (elapsed > 85 || Math.abs(gap) > 0.1) return position
  const tail = gap * Math.exp(-elapsed / 21)
  return Math.abs(tail) < 0.00006 ? position : position + tail
}
