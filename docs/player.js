const player = document.querySelector('video')
const buttons = document.querySelectorAll('[data-key]')
const films = {
  launch: ['Launch film', 'landscape', '20s · 1920 × 1080 · Music'],
  vertical: ['Vertical film', 'portrait', '15s · 1080 × 1920 · Music'],
  walkthrough: ['Browser walkthrough', 'walkthrough', '20s · 1280 × 800 · Silent'],
  loop: ['Silent loop', 'cover', '5s · 960 × 510 · Silent'],
}
function choose(key) {
  if (!Object.hasOwn(films, key)) key = 'launch'
  const [title, poster, detail] = films[key]
  for (const b of buttons) b.setAttribute('aria-pressed', String(b.dataset.key === key))
  player.pause()
  player.parentNode.dataset.format = key
  player.setAttribute('aria-label', title)
  player.src = 'media/' + key + '.mp4'
  player.poster = 'media/' + poster + '.jpg'
  player.loop = key === 'loop' && !matchMedia('(prefers-reduced-motion: reduce)').matches
  const track = document.createElement('track')
  track.kind = 'captions'
  track.srclang = 'en'
  track.label = 'English'
  track.src = 'media/' + key + '.vtt'
  player.replaceChildren(track)
  document.getElementById('description').textContent = detail
  for (const ext of ['mp4', 'vtt', 'srt']) {
    const link = document.getElementById(ext)
    link.href = 'media/' + key + '.' + ext
    link.download = 'AI-Workbench-' + key + '.' + ext
  }
  player.load()
}
for (const b of buttons)
  b.addEventListener('click', () => {
    history.replaceState(null, '', '#' + b.dataset.key)
    choose(b.dataset.key)
  })
window.addEventListener('hashchange', () => {
  if (Object.hasOwn(films, location.hash.slice(1))) choose(location.hash.slice(1))
})
choose(location.hash.slice(1))
