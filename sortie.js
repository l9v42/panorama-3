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