const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const reduced = matchMedia('(prefers-reduced-motion: reduce)')
let pointer = 0,
  current = 0,
  elapsed = 0,
  last = 0,
  id = 0,
  visible = false
function draw(now) {
  id = 0
  if (last && !reduced.matches) elapsed += Math.min(now - last, 50)
  last = now
  current += (pointer - current) * 0.12
  ctx.setTransform(2, 0, 0, 2, 0, 0)
  ctx.clearRect(0, 0, 660, 540)
  const phase = !reduced.matches && elapsed >= 1350 && elapsed < 3550 ? 'Rust' : 'Python'
  paintArt(ctx, elapsed / 1000, phase, current)
  if (
    visible &&
    !document.hidden &&
    !reduced.matches &&
    (elapsed < 4400 || Math.abs(pointer - current) > 0.003)
  )
    id = requestAnimationFrame(draw)
}
function refresh() {
  if (id) cancelAnimationFrame(id)
  last = 0
  id = requestAnimationFrame(draw)
}
canvas.addEventListener('pointermove', (event) => {
  if (!reduced.matches && event.pointerType === 'mouse') {
    pointer = (event.offsetX / canvas.clientWidth) * 2 - 1
    if (!id) refresh()
  }
})
canvas.addEventListener('pointerleave', () => {
  pointer = 0
  if (!id) refresh()
})
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting
  refresh()
}).observe(canvas)
document.addEventListener('visibilitychange', refresh)
reduced.addEventListener('change', () => {
  pointer = current = 0
  refresh()
})
document.fonts.ready.then(refresh)
Promise.all([document.fonts.load('700 26px Display'), document.fonts.load('500 18px Plex')]).then(
  refresh,
)
