/* Stationery in three planes: iridescent sleeve, paper and translucent pocket. */
function paintArt(c, t, word, tilt = 0) {
  const { sin, cos, PI } = Math
  const blue = '#154dde',
    ink = '#111e39'
  function rr(x, y, w, h, r) {
    c.beginPath()
    c.roundRect(x, y, w, h, r)
  }
  function text(s, x, y, size, col, font = 'Display', weight = 750) {
    c.fillStyle = col
    c.font = weight + ' ' + size + 'px ' + font + ',sans-serif'
    c.fillText(s, x, y)
  }
  function grad(x, y, u, v, colors) {
    const g = c.createLinearGradient(x, y, u, v)
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color))
    return g
  }
  function shadow(blur = 0, y = 0, color = 'transparent') {
    c.shadowColor = color
    c.shadowBlur = blur
    c.shadowOffsetY = y
  }
  function sleeve(front) {
    const z = front ? 316 : 117
    c.beginPath()
    c.moveTo(77, z + 31)
    c.arcTo(77, z, 110, z, 30)
    c.lineTo(212, z)
    c.bezierCurveTo(246, z, 237, z + 31, 272, z + 31)
    c.lineTo(540, z + 31)
    c.arcTo(577, z + 31, 577, z + 65, 30)
    c.lineTo(577, 445)
    c.arcTo(577, 484, 537, 484, 37)
    c.lineTo(115, 484)
    c.arcTo(77, 484, 77, 446, 37)
    c.closePath()
  }
  c.save()
  c.translate(327, 285)
  c.transform(1, 0.025 + tilt * 0.05, -0.038 + tilt * 0.02, 1, 0, 0)
  c.translate(-327, -285 + sin(t) * 5)
  sleeve(false)
  shadow(52, 38, '#17348159')
  c.fillStyle = blue
  c.fill()
  shadow()
  c.save()
  c.clip()
  c.fillStyle = grad(60, 80, 560, 325, ['#052ecb', '#27a3ff', '#0b23a7', '#9497ff', '#0a42ec'])
  c.fillRect(70, 90, 530, 410)
  for (let j = 0; j < 180; j++) {
    const z = j / 180
    c.beginPath()
    c.moveTo(62, 120 + z * 280)
    c.bezierCurveTo(127, 50 + 300 * z, 338, 470 * z - 70 + sin(t) * 9, 618, 160 + z * 60)
    c.strokeStyle = 'rgba(248,254,255,' + (0.02 + 0.45 * Math.pow(sin(z * 8 + sin(t) * 0.4), 12)) + ')'
    c.lineWidth = 1.85
    c.stroke()
  }
  c.restore()
  const rise = 12 * cos(t * 0.92) + (word === 'Rust' ? -11 : 0)
  function place(x, y, angle, color) {
    c.save()
    c.translate(x, y)
    c.rotate(angle)
    rr(-195, -114, 390, 282, 22)
    shadow(19, 8, '#09206a3a')
    c.fillStyle = color
    c.fill()
    shadow()
    c.strokeStyle = '#ffffffdb'
    c.lineWidth = 2
    c.stroke()
  }
  place(319, 206 + rise, -0.15 + tilt * 0.04, '#cddfff')
  c.restore()
  place(
    350,
    186 + rise,
    0.122 - tilt * 0.06,
    grad(10, -110, 120, 220, ['#186dff', '#0e30cf', '#04055e']),
  )
  c.save()
  c.clip()
  for (let j = 0; j < 160; j++) {
    let z = j / 160
    c.beginPath()
    c.moveTo(-202, 99 - z * 196)
    c.bezierCurveTo(-20, -290 + z * 320, 95, z * 190 - 195, 204, z * 68 - 83)
    c.strokeStyle = 'rgba(222,253,255,' + (0.06 + 0.47 * Math.pow(sin(z * 6.9 + t * 0.23), 6)) + ')'
    c.lineWidth = 2
    c.stroke()
  }
  c.restore()
  c.restore()
  place(323 + tilt * 8, 235 + rise * 0.7, -0.04 + sin(t) * 0.027 - tilt * 0.038, '#ffffff')
  text('YOURPROMPTS', -166, -73, 16, '#64728d', 'Plex', 500)
  for (let k = 0; k < 3; k++) {
    c.beginPath()
    c.arc(135 + k * 12, -78, 2.7, 0, PI * 2)
    c.fillStyle = '#8393b0'
    c.fill()
  }
  c.fillStyle = '#e1e7f2'
  c.fillRect(-165, -54, 330, 1.5)
  text('Review this', -166, -6, 26, ink)
  let display = word || 'Python'
  function highlight(x, y) {
    c.font = '750 26px Display,sans-serif'
    const w = c.measureText(display).width
    rr(x - 5, y - 27, w + 11, 36, 8)
    c.fillStyle = '#d8eaff'
    c.fill()
    text(display, x, y, 26, blue)
    return x + w + 7
  }
  let u = highlight(-2, -6)
  text('code.', u + 3, -6, 26, ink)
  text('Show the fix in', -166, 44, 26, ink)
  let v = highlight(33, 44)
  text('.', v - 2, 44, 26, ink)
  rr(-166, 77, 241, 9, 4)
  c.fillStyle = '#e6eaf0'
  c.fill()
  rr(-166, 100, 173, 9, 4)
  c.fill()
  c.restore()
  sleeve(true)
  shadow(24, 4, '#071e6827')
  c.fillStyle = grad(320, 312, 332, 486, ['#ffffffca', '#f7fbfff5', '#ebf3ff', '#d8e5ff'])
  c.fill()
  shadow()
  c.strokeStyle = '#ffffff'
  c.lineWidth = 2.6
  c.stroke()
  c.save()
  c.clip()
  c.fillStyle = grad(77, 0, 577, 0, ['#a8c5ff88', '#ffffff10', '#ffffff50', '#ffffff80', '#a5c2ff79'])
  c.fillRect(75, 315, 505, 172)
  c.restore()
  text('Code review', 111, 416, 30, ink)
  text('1 field   /   2 matches', 112, 449, 18, '#344a6e', 'Plex', 500)
  rr(475, 379, 66, 66, 20)
  c.fillStyle = grad(475, 379, 525, 450, ['#4fa3ff', '#1848ff', '#0a29bd'])
  shadow(14, 8, '#1241df55')
  c.fill()
  shadow()
  c.lineWidth = 2.7
  c.strokeStyle = 'white'
  rr(498, 403, 19, 23, 4)
  c.stroke()
  c.beginPath()
  c.moveTo(504, 398)
  c.lineTo(518, 398)
  c.arcTo(523, 398, 523, 403, 5)
  c.lineTo(523, 417)
  c.stroke()
  c.restore()
}
