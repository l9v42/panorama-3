'use strict'
;(() => {
  const section = document.getElementById('discord')
  if (!section) return
  const fr = document.documentElement.lang === 'fr'
  const note = section.querySelector('.notice')
  let pending = 0
  for (const btn of section.querySelectorAll('[data-copy]')) {
    const target = document.getElementById(btn.dataset.copy)
    if (!target) continue
    const handle = target.id === 'handle'
    btn.hidden = false
    btn.addEventListener('click', async () => {
      const version = ++pending
      for (const el of section.querySelectorAll('.copied')) el.classList.remove('copied')
      try {
        await navigator.clipboard.writeText(target.textContent.trim())
        if (version !== pending) return
        btn.classList.add('copied')
        note.textContent = handle ? (fr ? 'l9v4 copié. Colle ce pseudo dans Discord.' : 'l9v4 copied. Paste this username in Discord.') :
          (fr ? 'Message copié. Tu peux le personnaliser dans Discord.' : 'Message copied. You can edit it in Discord.')
      } catch {
        if (version !== pending) return
        const range = document.createRange()
        range.selectNodeContents(target)
        const selection = window.getSelection()
        selection.removeAllRanges()
        selection.addRange(range)
        note.textContent = fr ? 'Texte sélectionné. Utilise la commande Copier de ton appareil.' : 'Text selected. Use Copy on your device.'
      }
      const initial = btn.textContent
      if (btn.classList.contains('copied')) {
        btn.textContent = fr ? 'Copié ✓' : 'Copied ✓'
        btn.dataset.initial ??= initial
        clearTimeout(btn.timer)
        btn.timer = setTimeout(() => {
          btn.textContent = btn.dataset.initial
          btn.classList.remove('copied')
        }, 2200)
      }
    })
  }
  // Old bookmarks should still land at the right section.
  const follow = () => {
    if (location.hash === '#licence') {
      history.replaceState(null, '', '#discord')
      section.scrollIntoView()
    }
  }
  addEventListener('hashchange', follow)
  follow()
})()
;(() => {
  const box = document.querySelector('#projection')
  if (!box || typeof box.showModal !== 'function') return
  const screen = box.querySelector('video')
  const films = Array.from(document.querySelectorAll('[data-short]'))
  const fr = document.documentElement.lang === 'fr'
  const next = box.querySelector('#advance')
  let current = 0, returnTo = null, version = 0
  function select(index, play) {
    const item = films[current = (index + films.length) % films.length]
    const epoch = ++version
    document.querySelectorAll('video').forEach(player => player.pause())
    screen.removeAttribute('src')
    screen.replaceChildren()
    const rel = item.dataset.short
    const base = (fr ? '' : '../') + 'films/' + rel
    screen.poster = item.querySelector('img').src
    const source = document.createElement('source')
    source.src = base + '.mp4'
    source.type = 'video/mp4'
    screen.append(source)
    for (const lang of ['fr','en']) {
      const track = document.createElement('track')
      track.kind = 'captions'
      track.src = base + '.' + lang + '.vtt'
      track.srclang = lang
      track.default = lang === document.documentElement.lang
      track.label = lang === 'fr' ? 'Français' : 'English'
      screen.append(track)
    }
    const label = item.querySelector('b').textContent
    box.querySelector('#ep-title').textContent = '0' + (current + 1) + '  /  ' + label
    box.querySelector('#ep-info').textContent = item.closest('.episode').querySelector('.epnote').textContent
    box.querySelector('#ep-field').href = 'guide.html#' + rel
    next.textContent = current === films.length-1 ? (fr ? 'Premier épisode ↻' : 'First film ↻') : (fr ? 'Épisode suivant →' : 'Next film →')
    if (!box.open) box.showModal()
    screen.load()
    if (play) screen.play().catch(() => {
      if (version === epoch && box.open) screen.focus({preventScroll:true})
    })
  }
  films.forEach((card, i) => {
    card.setAttribute('aria-haspopup','dialog')
    card.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return
      event.preventDefault()
      returnTo = card
      history.replaceState(null,'','#'+card.id)
      select(i,true)
    })
  })
  next.addEventListener('click', () => {
    select(current+1,true)
    history.replaceState(null,'','#'+films[current].id)
  })
  box.querySelector('.fermer').addEventListener('click', () => box.close())
  box.addEventListener('click', e => {
    if (e.target !== box) return
    const r = box.getBoundingClientRect()
    if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) box.close()
  })
  box.addEventListener('close', () => {
    ++version
    screen.pause()
    screen.removeAttribute('src')
    screen.replaceChildren()
    screen.load()
    if (films.some(f => '#' + f.id === location.hash)) history.replaceState(null,'','#serie')
    returnTo?.focus({preventScroll:true})
  })
  const followHash = () => {
    const i = films.findIndex(f => '#' + f.id === location.hash)
    if (i !== -1) {
      returnTo = films[i]
      document.querySelector('#serie').scrollIntoView({block:'center',behavior:'instant'})
      select(i,false)
    } else if (box.open) box.close()
  }
  window.addEventListener('hashchange',followHash)
  window.addEventListener('pagehide',()=>screen.pause())
  followHash()
})()
