'use strict'
;(() => {
  const fr = document.documentElement.lang === 'fr'
  const lang = document.querySelector('.lang')
  const langPath = lang.getAttribute('href')
  const syncLanguage = () => {
    const section = document.getElementById(location.hash.slice(1))
    lang.href = langPath + (section ? '#' + section.id : '')
    if (section?.tagName === 'DETAILS') section.open = true
  }
  addEventListener('hashchange', syncLanguage)
  syncLanguage()
  for (const group of document.querySelectorAll('.choices')) {
    const buttons = Array.from(group.querySelectorAll('button'))
    for (const [index, button] of buttons.entries()) {
      button.addEventListener('click', () => {
        for (const b of buttons) {
          b.setAttribute('aria-pressed', String(b === button))
          document.getElementById(b.getAttribute('aria-controls')).hidden = b !== button
        }
      })
      button.addEventListener('keydown', e => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return
        e.preventDefault()
        const i = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length-1 :
          (index + (e.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length
        buttons[i].focus()
        buttons[i].click()
      })
    }
  }
  const viewer = document.querySelector('.reader')
  const samples = viewer.dataset.samples.split(';').map(r => r.split(',').map(Number))
  const video = document.getElementById('water')
  const range = document.getElementById('step')
  const controls = document.getElementById('controls')
  const cards = [...viewer.querySelectorAll('[data-frame]')]
  const back = document.getElementById('minus')
  const forward = document.getElementById('plus')
  const message = document.getElementById('readerror')
  const read = [...viewer.querySelectorAll('output')]
  const format = (n,k) => n.toFixed(k).replace('.',fr ? ',' : '.')
  let position = 1, failed = false, started = false, queued = false
  function fail() {
    failed = true
    controls.hidden = true
    viewer.removeAttribute('aria-busy')
    message.textContent = fr ? 'Le lecteur est indisponible. Ouvre les six captures ci-dessus.' : 'The player is unavailable. Use the six stills above.'
    render(1)
    video.hidden = true
    viewer.querySelector('.telemetry').hidden = true
  }
  function render(i) {
    const [millis, kmh] = samples[i-1]
    const no = String(i).padStart(3,'0') + ' / ' + samples.length
    const time = format(millis/1000,3) + ' s'
    const speed = format(kmh,1) + ' km/h'
    for (const [j, value] of [no,time,speed].entries()) read[j].value = value
    range.setAttribute('aria-valuetext', [no,time,speed].join(', '))
    back.disabled = i === 1
    forward.disabled = i === samples.length
    for (const card of cards) {
      if (!failed && Number(card.dataset.frame) === i) card.setAttribute('aria-current','true')
      else card.removeAttribute('aria-current')
    }
  }
  function seek() {
    queued = false
    if (failed || video.readyState < 1) return
    video.currentTime = (position - 0.5) / 24
  }
  function move(i) {
    if (failed) return
    position = Math.min(samples.length, Math.max(1,i))
    range.value = position
    render(position)
    viewer.setAttribute('aria-busy','true')
    if (!started) {
      started = true
      video.load()
    } else if (!queued) {
      queued = true
      requestAnimationFrame(seek)
    }
  }
  video.addEventListener('error', fail)
  if (video.error || !video.canPlayType('video/mp4') || samples.length!==124) {
    fail()
    return
  }
  video.addEventListener('loadedmetadata', seek)
  video.addEventListener('seeked', () => {
    if (Math.floor(video.currentTime * 24) === position-1) viewer.removeAttribute('aria-busy')
  })
  controls.hidden = false
  range.addEventListener('input', () => move(Number(range.value)))
  back.addEventListener('click', () => move(position-1))
  forward.addEventListener('click', () => move(position+1))
  for (const card of cards) {
    card.addEventListener('click', event => {
      if (failed || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.button) return
      event.preventDefault()
      move(Number(card.dataset.frame))
    })
  }
  render(1)
})()