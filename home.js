// the home page of Kira Music: its looks, Kiri and the languages (words.js). It asks nobody for anything and keeps nothing.
{
  const $ = (s) => document.querySelector(s)
  const root = document.documentElement

  /* ---- Kiri, the pixel cat of the app (src/renderer/src/lib/pixelCat.ts) ---- */
  const CAT = ['..o..........o..', '.opo........opo.', '.oppo......oppo.', '.oyyooooooooyyo.', '.oyyyyyyyyyyyyo.', '.oyysyyyyyysyyo.', '.oyyyyyyyyyyyyo.', '.oyyyyyyyyyyyyo.', '.oppyyynnyyyppo.', '.oyyyywwwwyyyyo.', '..oyyyyyyyyyyo..', '...occcccccco...', '...oyywwwwyyo...', '...oyywwwwyyo...', '...oypyyyypyo...', '...oooooooooo...']
  const TAIL = [[14, 10, 'o'], [15, 10, 'o'], [13, 11, 'o'], [14, 11, 'y'], [15, 11, 'o'], [13, 12, 'o'], [14, 12, 'y'], [15, 12, 'o'], [13, 13, 'o'], [14, 13, 'y'], [15, 13, 'o'], [14, 14, 'o'], [15, 14, 'o']]
  const YELLOW = { y: '#ffc83d' }
  const NS = 'http://www.w3.org/2000/svg'
  const draw = (svg, { fur = YELLOW, scarf = 'var(--accent)', phones = false, shut = false } = {}) => {
    const ink = { o: '#4a2d00', w: '#fff3d1', n: '#ff5f8a', p: '#ff8fb1', c: scarf, ...fur }
    ink.s = ink.y // without the stripes over the eyes: this big they look like angry eyebrows
    const px = (x, y, c, w = 1, h = 1) => {
      const r = document.createElementNS(NS, 'rect')
      for (const [k, v] of Object.entries({ x: x + 1, y, width: w, height: h })) r.setAttribute(k, v)
      r.style.fill = c
      svg.append(r)
    }
    svg.replaceChildren()
    CAT.forEach((row, y) => [...row].forEach((c, x) => c !== '.' && px(x, y, ink[c])))
    for (const [x, y, c] of TAIL) px(x, y, ink[c])
    // listening: eyes like ^ ^
    if (phones) for (const x of [3, 10]) for (const [dx, y] of [[0, 7], [1, 6], [2, 7]]) px(x + dx, y, '#1a1020')
    else for (const x of [4, 10]) {
      if (shut) px(x, 7, '#1a1020', 2)
      else {
        px(x, 6, '#1a1020', 2, 2)
        px(x, 6, '#fff')
      }
    }
    if (phones) {
      px(3, 2, '#f4f2ff', 10)
      for (const x of [2, 13]) px(x, 3, '#f4f2ff', 1, 2)
      for (const x of [0, 14]) px(x, 5, '#f4f2ff', 2, 4)
    }
  }
  const kiri = $('#kiri')
  const hop = () => {
    kiri.classList.remove('hop')
    void kiri.getBoundingClientRect()
    kiri.classList.add('hop')
  }
  draw(kiri)
  draw($('#kiri2'))
  kiri.addEventListener('click', hop)
  setInterval(() => {
    draw(kiri, { shut: true })
    setTimeout(() => draw(kiri), 170)
  }, 4200)
  for (const look of [{ fur: { y: '#b9c2d6' }, scarf: '#ff6b9a' }, { scarf: '#7c5cf0' }, { fur: { y: '#f2a07b' }, scarf: '#2aa79a' }]) {
    const svg = document.createElementNS(NS, 'svg')
    svg.setAttribute('viewBox', '0 0 18 16')
    svg.setAttribute('class', 'kiri')
    draw(svg, { ...look, phones: true })
    $('#trio').append(svg)
  }

  /* ---- the looks: the page takes the colours of the one that is chosen ---- */
  // id, name, background, words, accent, words over the accent
  const LOOKS = [
    ['kira', 'Kira', '#0a0912', '#f4f2ff', '#a78bfa', '#120b24'],
    ['liquid', 'Liquid Glass', '#251032', '#fdf3ff', '#ff9ed1', '#2b0d2b'],
    ['gothic', 'Gothic', '#0b0508', '#f3e9ea', '#d0304d', '#ffffff'],
    ['sketch', 'Sketch', '#f4ecd8', '#1c2a66', '#1f3fbf', '#ffffff'],
    ['anime', 'Anime', '#fff0f5', '#3a1730', '#ff5c93', '#33091c'],
    ['swiss', 'Swiss', '#f2f0ea', '#14151a', '#d81f16', '#ffffff'],
    ['mono', 'Mono', '#f6f5f1', '#1b1b1b', '#c8102e', '#ffffff'],
    ['glass', 'Glass', '#1a0b17', '#fff0f8', '#ff7ab8', '#330a20']
  ]
  const shot = $('#shot')
  let asked = 0
  const wear = ([id, name, bg, ink, accent, on]) => {
    for (const b of document.querySelectorAll('#looks button')) b.setAttribute('aria-pressed', String(b.dataset.id === id))
    for (const [k, v] of Object.entries({ bg, ink, accent, on })) root.style.setProperty('--' + k, v)
    root.style.colorScheme = /^#f/.test(bg) ? 'light' : 'dark'
    const turn = ++asked
    const next = new Image()
    next.sizes = shot.sizes
    next.srcset = `img/${id}-s.webp 800w, img/${id}.webp 1600w`
    shot.classList.add('away')
    next.decode().catch(() => undefined).then(() => setTimeout(() => {
      if (turn !== asked) return
      shot.srcset = next.srcset
      shot.src = `img/${id}.webp`
      shot.alt = `Kira Music, ${name}`
      shot.classList.remove('away')
    }, 120))
  }
  for (const look of LOOKS) {
    const b = document.createElement('button')
    const dot = document.createElement('i')
    b.type = 'button'
    b.dataset.id = look[0]
    b.setAttribute('aria-pressed', String(look[0] === 'kira'))
    dot.style.background = `linear-gradient(135deg, ${look[2]} 50%, ${look[4]} 50%)`
    b.append(dot, look[1])
    b.onclick = () => {
      wear(look)
      hop()
    }
    $('#looks').append(b)
  }

  /* ---- words ---- */
  const { T, BOX, FAQ } = window.KIRA_WORDS
  T.en = Object.fromEntries([...document.querySelectorAll('[data-t]')].map((e) => [e.dataset.t, e.textContent]))
  const date = $('#date')
  const day = new Date(date.dateTime + 'T12:00')
  const el = (tag, text) => {
    const e = document.createElement(tag)
    e.textContent = text
    return e
  }
  const speak = (l) => {
    root.lang = l
    for (const e of document.querySelectorAll('[data-t]')) e.textContent = T[l][e.dataset.t] ?? T.en[e.dataset.t]
    if (!isNaN(day)) date.textContent = day.toLocaleDateString(l, { day: 'numeric', month: 'long', year: 'numeric' })
    $('#box').replaceChildren(...BOX[l].map(([name, text]) => {
      const li = document.createElement('li')
      li.append(el('b', name), text)
      return li
    }))
    $('#faq').replaceChildren(...FAQ[l].map(([q, a]) => {
      const d = document.createElement('details')
      d.append(el('summary', q), el('p', a))
      return d
    }))
    $('#lang').value = l
  }
  const wanted = [new URLSearchParams(location.search).get('l'), ...(navigator.languages ?? [])].map((x) => String(x ?? '').slice(0, 2))
  speak(wanted.find((x) => T[x]) ?? 'en')
  $('#lang').onchange = (e) => speak(e.target.value)
}
