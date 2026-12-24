// the home page of Kira Music: the player drawn in the page, the little demos, the looks and the languages (words.js).
// It asks nobody for anything and keeps nothing.
{
  const $ = (s) => document.querySelector(s)
  const root = document.documentElement
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
  const seen = new WeakMap()
  // a demo moves only while it is on screen and the tab is in front
  const watch = (el) => {
    seen.set(el, false)
    if (!('IntersectionObserver' in window)) return seen.set(el, true)
    new IntersectionObserver((es) => es.forEach((e) => seen.set(el, e.isIntersecting))).observe(el)
  }
  const live = (el) => !document.hidden && seen.get(el) !== false

  /* ---- the top bar gets a line once the page scrolls ---- */
  const top = $('.top')
  const onScroll = () => top.classList.toggle('scrolled', scrollY > 8)
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  /* ---- on an Android phone the big button is the one of Android; on an iPhone the page says where Kira runs and copies its own link ---- */
  const phone = $('#phone')
  if (/Android/i.test(navigator.userAgent)) {
    for (const a of document.querySelectorAll('.hero .get, .last .get')) {
      a.href = 'https://app.kiramusic.workers.dev/download/android'
      const s = a.querySelector('span')
      s.dataset.t = 'droidGet'
      s.textContent = 'Download for Android'
    }
  } else if (navigator.userAgentData?.mobile || /iPhone|iPad|iPod/i.test(navigator.userAgent)) phone.hidden = false
  $('#copy').addEventListener('click', async (e) => {
    const b = e.currentTarget
    try {
      await navigator.clipboard.writeText('https://app.kiramusic.workers.dev/')
      b.textContent = (window.KIRA_WORDS.T[root.lang] ?? {}).copied ?? 'Copied'
    } catch {
      /* the browser did not let the page copy: the address is in the bar */
    }
  })

  /* ---- the links to «Install» open the folded steps ---- */
  const steps = $('#install details')
  const openSteps = () => { if (location.hash === '#install') steps.open = true }
  addEventListener('hashchange', openSteps)
  openSteps()
  for (const a of document.querySelectorAll('a[href="#install"]')) a.addEventListener('click', () => (steps.open = true))

  /* ---- people on the Discord server right now (written by the page's workflow; hidden when it could not ask) ---- */
  const online = $('#online')
  if (!/^\d+$/.test(online.dataset.n) || +online.dataset.n < 1) online.hidden = true

  /* ---- the lyrics of the player in the page (invented words) ---- */
  const LINES = ['Turn the city lights down low', 'Every song we never wrote', 'Plays tonight on the radio', 'Hold the moment, let it go', 'We are dancing in the glow', 'Midnight waves and something slow', 'Every word is in the flow', 'Turn the city lights down low']
  const lyr = $('#lyr')
  const rows = LINES.map((text) => {
    const p = document.createElement('p')
    const s = document.createElement('span')
    s.textContent = text
    p.append(s)
    lyr.append(p)
    return p
  })
  watch(lyr)
  let at = 0
  let lineStart = performance.now()
  const LINE_MS = 2600
  const place = () => {
    const h = lyr.clientHeight || 400
    const step = Math.max(44, (rows[0].offsetHeight || 36) + 18)
    rows.forEach((p, i) => {
      const d = i - at
      p.classList.toggle('on', d === 0)
      p.dataset.d = String(Math.min(3, Math.abs(d)))
      // the lit line at a third of the height; each line moves a little after the one above
      p.style.translate = `0 ${Math.round(h / 3 - step / 2 + d * step)}px`
      p.style.transitionDelay = `${Math.max(0, Math.min(6, d + 2)) * 28}ms`
    })
  }
  place()
  addEventListener('resize', place)

  const frame = (now) => {
    requestAnimationFrame(frame)
    if (calm) return
    if (live(lyr)) {
      const t = now - lineStart
      if (t > LINE_MS) {
        at = (at + 1) % (LINES.length - 1)
        lineStart = now
        place()
      }
      const on = rows[at]
      on.style.setProperty('--kp', `${Math.min(100, (t / (LINE_MS * 0.82)) * 100).toFixed(1)}%`)
    }
  }
  requestAnimationFrame(frame)

  /* ---- card: a playlist brought from a link ---- */
  const linkN = $('#linkN')
  const linkBar = $('.demo-link .prog i')
  // the covers land one by one while the songs are found
  const pile = [...Array(7)].map((_, i) => {
    const c = document.createElement('i')
    c.className = `art art-${(i % 4) + 1}`
    $('#pile').append(c)
    return c
  })
  const stack = (part) => pile.forEach((c, i) => c.classList.toggle('in', part >= (i + 0.5) / pile.length))
  watch(linkN)
  let got = 0
  const TOTAL = 128
  setInterval(() => {
    if (calm || !live(linkN)) return
    got = got >= TOTAL ? 0 : Math.min(TOTAL, got + 7 + Math.round(Math.random() * 9))
    linkN.textContent = `${got} / ${TOTAL}`
    linkBar.style.width = `${(got / TOTAL) * 100}%`
    stack(got / TOTAL)
  }, 380)
  if (calm) {
    linkN.textContent = `96 / ${TOTAL}`
    linkBar.style.width = '75%'
    stack(0.75)
  }

  /* ---- card: a room with friends (round pictures with initials, colour from the look) ---- */
  const room = $('#room')
  const PEOPLE = [['M', '#7c5cf0'], ['A', '#ff7ab8'], ['J', '#2aa79a'], ['L', '#f2a07b'], ['+3', '#3a3550']]
  const faces = PEOPLE.map(([n, c]) => {
    const d = document.createElement('span')
    d.className = 'who'
    d.textContent = n
    d.style.background = c
    room.append(d)
    return d
  })
  const tag = document.createElement('span')
  tag.className = 'tag'
  tag.append(document.createElement('i'), document.createElement('b'))
  room.append(tag)
  let talker = 0
  setInterval(() => {
    if (calm) return
    faces.forEach((f, i) => f.classList.toggle('talk', i === talker))
    talker = (talker + 1) % 4
  }, 1600)

  /* ---- card: the three ways of autoplay take turns ---- */
  const moods = [...document.querySelectorAll('#moods span')]
  let mood = 1
  const showMood = () => moods.forEach((m, i) => m.classList.toggle('on', i === mood))
  showMood()
  setInterval(() => {
    if (calm) return
    mood = (mood + 1) % moods.length
    showMood()
  }, 1900)

  /* ---- the looks: the page takes the colours of the one that is chosen ---- */
  // id, name, background, words, accent, words over the accent
  const LOOKS = [
    ['kira', 'Kira', '#09080f', '#f4f2ff', '#a78bfa', '#120b24'],
    ['liquid', 'Liquid Glass', '#1d0c28', '#fdf3ff', '#ff9ed1', '#2b0d2b'],
    ['gothic', 'Gothic', '#0b0508', '#f3e9ea', '#d0304d', '#ffffff'],
    ['sketch', 'Sketch', '#f4ecd8', '#1c2a66', '#1f3fbf', '#ffffff'],
    ['anime', 'Anime', '#fff0f5', '#3a1730', '#ff5c93', '#33091c'],
    ['swiss', 'Swiss', '#f2f0ea', '#14151a', '#d81f16', '#ffffff'],
    ['mono', 'Mono', '#f6f5f1', '#1b1b1b', '#c8102e', '#ffffff'],
    ['glass', 'Glass', '#1a0b17', '#fff0f8', '#ff7ab8', '#330a20']
  ]

  /* ---- Kiri, the same drawing as the logo (src/renderer/src/lib/logoArt.ts): she looks at the pointer, and nothing is put on her (owner, 2026-12-21) ---- */
  const HEAD = 'M184 276 Q184 164 276 212 L412 292 Q512 270 612 292 L748 212 Q840 164 840 276 L840 568 Q840 846 512 846 Q184 846 184 568 Z'
  const INK = '#14101f'
  const shape = (d, fill, line, width) => ({ d, fill: fill ?? 'none', ...(line ? { stroke: line, 'stroke-width': width, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' } : {}) })
  const box = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`
  const EYES = {
    open: [shape(box(369, 442, 86, 236, 43), INK), shape(box(569, 442, 86, 236, 43), INK)],
    // a press turns the pause sign of her eyes into play
    play: [shape('M428 438 L632 560 L428 682 Z', INK, INK, 44)],
    asleep: [shape('M356 574 Q412 622 468 574', null, INK, 46), shape('M556 574 Q612 622 668 574', null, INK, 46)]
  }
  const NS = 'http://www.w3.org/2000/svg'
  const make = (name, attrs) => {
    const e = document.createElementNS(NS, name)
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v)
    return e
  }
  const group = (name, shapes) => {
    const g = make('g', { class: name })
    g.append(...shapes.map((s) => make('path', s)))
    return g
  }
  const draw = (at, eyes) => {
    const svg = make('svg', { viewBox: '150 126 724 724' })
    svg.append(group('k-body', [shape(HEAD, '#ffc83d')]), group('k-eyes ' + eyes, EYES[eyes]))
    at.replaceChildren(svg)
  }
  const kiri = $('#kiri')
  let joy = 0
  draw(kiri, 'open')
  draw($('#kiri-end'), 'asleep')
  addEventListener('pointermove', (e) => {
    if (calm) return
    const r = kiri.getBoundingClientRect()
    const a = Math.atan2(e.clientY - r.y - r.height / 2, e.clientX - r.x - r.width / 2)
    kiri.style.setProperty('--ex', Math.round(Math.cos(a)))
    kiri.style.setProperty('--ey', Math.round(Math.sin(a) * 0.8))
  }, { passive: true })
  const cheer = () => {
    clearTimeout(joy)
    draw(kiri, 'play')
    kiri.classList.remove('hop')
    void kiri.offsetWidth
    kiri.classList.add('hop')
    joy = setTimeout(() => draw(kiri, 'open'), 1400)
  }
  kiri.addEventListener('click', cheer)

  const shot = $('#shot')
  let asked = 0
  const wear = ([id, name, bg, ink, accent, on]) => {
    for (const b of document.querySelectorAll('#looks button')) b.setAttribute('aria-pressed', String(b.dataset.id === id))
    for (const [k, v] of Object.entries({ bg, ink, accent, on })) root.style.setProperty('--' + k, v)
    root.style.colorScheme = /^#f/.test(bg) ? 'light' : 'dark'
    cheer()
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
    b.onclick = () => wear(look)
    $('#looks').append(b)
  }

  /* ---- the icons of «Also inside» (drawn here, one simple line each) ---- */
  const ICON = {
    radio: 'M4 9h16v11H4zM8 5l8 4M8 15h.01M13 13h4M13 16h4',
    podcast: 'M12 3a5 5 0 0 1 5 5v3a5 5 0 0 1-10 0V8a5 5 0 0 1 5-5ZM5 11a7 7 0 0 0 14 0M12 18v3',
    mini: 'M3 5h18v14H3zM12 12h7v5h-7z',
    stream: 'M4 6h16v10H4zM8 20h8M10 10l4 2-4 2z',
    stats: 'M5 20V10M12 20V4M19 20v-7',
    sync: 'M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2M20 4v5h-5M4 20v-5h5',
    skins: 'M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-2 0-3h3a4 4 0 0 0 4-4 9 9 0 0 0-9-9ZM7.5 11h.01M10 7h.01M15 7h.01',
    lang: 'M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18',
    cat: 'M5 4l3 4h8l3-4v9a7 7 0 0 1-14 0zM9.5 12h.01M14.5 12h.01'
  }
  const icon = (key) => {
    const svg = document.createElementNS(NS, 'svg')
    svg.setAttribute('viewBox', '0 0 24 24')
    svg.setAttribute('aria-hidden', 'true')
    const p = document.createElementNS(NS, 'path')
    p.setAttribute('d', ICON[key] ?? ICON.stats)
    for (const [k, v] of Object.entries({ fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) p.setAttribute(k, v)
    svg.append(p)
    return svg
  }

  /* ---- words ---- */
  const { T, BOX, FAQ, ROOM } = window.KIRA_WORDS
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
    for (const e of document.querySelectorAll('[data-t]')) e.textContent = (T[l][e.dataset.t] ?? T.en[e.dataset.t])
    if (!isNaN(day)) date.textContent = day.toLocaleDateString(l, { day: 'numeric', month: 'long', year: 'numeric' })
    tag.lastChild.textContent = ROOM[l] ?? ROOM.en
    $('#box').replaceChildren(...BOX[l].map(([key, name, text]) => {
      const li = document.createElement('li')
      li.append(icon(key), el('b', name), el('span', text))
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
