const $ = (id) => document.getElementById(id)
const examples = [
  [
    'Review this {{code}} code. Show the fix in {{code}}.',
    { code: 'Python' },
    ['Python', 'Rust', 'JavaScript'],
  ],
  [
    'Rewrite these notes for {{audience}} in {{limit}} words. End with one action for {{audience}}.',
    { audience: 'customers', limit: '80' },
    ['customers', 'support staff'],
  ],
  [
    'Translate the announcement into {{language}}. Explain each idiom in {{language}}.',
    { language: 'French' },
    ['French', 'English', 'Russian'],
  ],
  [
    'Write a short introduction to {{topic}}. Give one practical example of {{topic}}.',
    { topic: 'typography' },
    [],
  ],
]
const drafts = new Map()
let index = 0,
  values,
  parts,
  names,
  rev = 0
function update() {
  rev++
  $('copied').textContent = ''
  const frag = document.createDocumentFragment()
  parts.forEach((part, i) => {
    if (i % 2 === 0) {
      frag.append(part)
      return
    }
    const node = document.createElement('mark')
    node.textContent = values.get(part) || '{{' + part + '}}'
    frag.append(node)
  })
  $('output').replaceChildren(frag)
  const matches = (parts.length - 1) / 2
  $('count').textContent =
    names.length +
    ' field' +
    (names.length === 1 ? '' : 's') +
    ' / ' +
    matches +
    (matches === 1 ? ' match' : ' matches')
  $('copy').disabled = !$('output').textContent.trim()
  $('choices')
    .querySelectorAll('button')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === values.get(names[0]))))
}
function build() {
  parts = $('source').value.split(/\{\{\s*([^{}\n]{1,48}?)\s*\}\}/g)
  names = [...new Set(parts.filter((_, i) => i % 2 === 1))]
  $('fields').replaceChildren()
  $('choices').replaceChildren()
  names.forEach((name) => {
    const label = document.createElement('label')
    label.className = 'field'
    label.textContent = name
    const input = document.createElement('input')
    input.type = 'text'
    input.autocomplete = 'off'
    input.spellcheck = false
    input.maxLength = 120
    input.value = values.get(name) ?? ''
    input.placeholder = 'Enter a value'
    input.addEventListener('input', () => {
      values.set(name, input.value)
      update()
    })
    label.append(input)
    $('fields').append(label)
  })
  if (names[0] === Object.keys(examples[index][1])[0]) {
    for (const v of examples[index][2]) {
      const b = document.createElement('button')
      b.textContent = v
      b.addEventListener('click', () => {
        values.set(names[0], v)
        $('fields').querySelector('input').value = v
        update()
      })
      $('choices').append(b)
    }
  }
  update()
}
function select(n, reset = false) {
  if (values) drafts.set(index, [$('source').value, values])
  if (reset) drafts.delete(n)
  index = n
  const [source, map] = drafts.get(n) || [examples[n][0], new Map(Object.entries(examples[n][1]))]
  $('source').value = source
  values = map
  document
    .querySelectorAll('[data-example]')
    .forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.example) === n)))
  build()
}
document
  .querySelectorAll('[data-example]')
  .forEach((b) => b.addEventListener('click', () => select(Number(b.dataset.example))))
$('reset').addEventListener('click', () => select(index, true))
$('source').addEventListener('input', build)
$('copy').addEventListener('click', async () => {
  const snapshot = rev
  try {
    await navigator.clipboard.writeText($('output').textContent)
    if (snapshot === rev) $('copied').textContent = 'Copied'
  } catch {
    if (snapshot !== rev) return
    const range = document.createRange()
    range.selectNodeContents($('output'))
    const sel = window.getSelection()
    sel.removeAllRanges()
    sel.addRange(range)
    $('copied').textContent = 'Text selected. Use Copy on your device.'
  }
})
select(0)
