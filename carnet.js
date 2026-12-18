'use strict'
;(() => {
  const panel = document.querySelector('.planche')
  const strip = panel.querySelector('.shots')
  const cards = [...strip.querySelectorAll('a')]
  const dialog = document.querySelector('#vision')
  const picture = dialog.querySelector('.vue img')
  const loadStatus = dialog.querySelector('[role=status]')
  const previous = panel.querySelector('.pre')
  const next = panel.querySelector('.suiv')
  const player = document.getElementById('panorama')
  const en = document.documentElement.lang === 'en'
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const slide = () => cards[1].offsetLeft - cards[0].offsetLeft
  const rotate = (index) => (index + cards.length) % cards.length
  const sync = () => {
    previous.disabled = strip.scrollLeft < 2
    next.disabled = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2
  }
  const browse = (way) => strip.scrollBy({
    left: way * Math.max(1,Math.round(strip.clientWidth / slide())) * slide(),
    behavior: reduced.matches ? 'instant' : 'smooth'
  })
  previous.addEventListener('click', () => browse(-1))
  next.addEventListener('click', () => browse(1))
  panel.querySelector('.pagers').hidden = false
  strip.addEventListener('scroll',sync,{passive:true})
  window.addEventListener('resize', sync)
  sync()
  if (typeof dialog.showModal !== 'function') return
  let current = 0, generation = 0, original, finger, playingScene = false
  const fromLink = () => cards.find(card => '#'+card.id===location.hash)
  const show = (index) => {
    current = rotate(index)
    const source = cards[current]
    const version = ++generation
    dialog.querySelector('#titre-photo').textContent = source.querySelector('span span').textContent
    dialog.querySelector('#desc-photo').textContent = source.dataset.caption
    dialog.querySelector('#nombre').textContent = 'ITALY   /   '+String(current+1).padStart(2,'0')+'   —   '+cards.length
    picture.alt = source.querySelector('img').alt
    picture.src = source.querySelector('img').src
    loadStatus.textContent = ''
    const img = new Image()
    img.src = source.href
    img.decode().then(() => {
      if (version === generation) picture.src = img.src
    }).catch(() => {
      if (version === generation) loadStatus.textContent = en ? 'Preview only' : 'Aperçu uniquement'
    })
  }
  cards.forEach((card, index) => {
    card.setAttribute('aria-haspopup','dialog')
    card.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0) return
      e.preventDefault()
      original = card
      playingScene = false
      for (const film of document.querySelectorAll('video')) film.pause()
      show(index)
      dialog.showModal()
      dialog.querySelector('.fermer').focus({preventScroll:true})
    })
  })
  strip.addEventListener('keydown', (e) => {
    const index = cards.indexOf(e.target)
    if(index < 0 || !['ArrowRight','ArrowLeft','Home','End'].includes(e.key)) return
    e.preventDefault()
    const n = e.key==='Home'?0:e.key==='End'?cards.length-1:rotate(index+(e.key==='ArrowRight'?1:-1))
    cards[n].focus({preventScroll:true})
    cards[n].scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'})
  })
  dialog.querySelector('.pre').onclick = () => show(current-1)
  dialog.querySelector('.suiv').onclick = () => show(current+1)
  dialog.querySelector('.fermer').onclick = () => dialog.close()
  dialog.addEventListener('close', () => {
    ++generation
    if(!playingScene && document.activeElement===document.body) original?.focus({preventScroll:true})
    if (!dialog.open) {
      picture.removeAttribute('src')
      if (fromLink()) history.replaceState(null,'',playingScene?'#film':'#galerie')
    }
  })
  dialog.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return
    e.preventDefault()
    show(e.key==='Home'?0:e.key==='End'?cards.length-1:current+(e.key==='ArrowRight'?1:-1))
  })
  picture.addEventListener('touchstart', e => {
    finger = e.touches.length===1 ? e.touches[0] : null
  }, {passive:true})
  picture.addEventListener('touchend', e => {
    const end = e.changedTouches[0]
    if(finger && e.touches.length===0 && Math.abs(end.clientX-finger.clientX)>55 && Math.abs(end.clientY-finger.clientY)<35)
      show(current+(end.clientX<finger.clientX?1:-1))
    finger = null
  }, {passive:true})
  dialog.querySelector('.revoir').addEventListener('click', () => {
    const second = Number(cards[current].dataset.seconde)
    playingScene = true
    dialog.close()
    player.focus({preventScroll:true})
    player.scrollIntoView({block:'center'})
    player.currentTime = second
    player.play().catch(()=>{})
  })
  const openScene = () => {
    const linked = fromLink()
    if (linked && !dialog.open) {
      linked.scrollIntoView({block:'center',inline:'center',behavior:'instant'})
      linked.focus({preventScroll:true})
      linked.click()
    }
  }
  window.addEventListener('hashchange', openScene)
  if (document.readyState === 'complete') openScene()
  else window.addEventListener('load', openScene, {once:true})
})()
