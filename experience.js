// The cuts follow seven recorded pauses. Do not estimate any value between them.
;(() => {
  const block = document.querySelector('[data-rain]')
  const movie = document.querySelector('#film-pluie')
  const film = movie.querySelector('video')
  const toggle = block.querySelector('.rain-choice')
  const see = toggle.querySelector('[data-see]')
  const inspect = toggle.querySelector('[data-inspect]')
  const photoPanel = block.querySelector('.pair')
  const reading = block.querySelector('.readout')
  const during = block.querySelector('.rain-clock')
  const jump = block.querySelector('[data-freeze]')
  const marker = during.querySelector('span')
  const points = Array.from(block.querySelectorAll('.scrub [data-time]'))
  const f = document.documentElement.lang === 'fr'
  const starts = [175,236,277,320,371,633,684]
  const current = () => Math.max(0,starts.findLastIndex(t => t <= film.currentTime * 24 + 0.0001))
  const compact = matchMedia('(max-width: 620px) and (orientation: portrait)')
  const source = film.querySelector('source')
  const updatePoster = () => {
    if (film.readyState || film.currentSrc) return
    const vertical = compact.matches
    film.poster = vertical ? film.dataset.small : film.dataset.large
    film.classList.toggle('portrait',vertical)
  }
  // Keep the sidewall and the numerical readouts visible under native captions.
  const setCaptionPosition = () => {
    if (!film.videoWidth) return
    const vertical = film.videoHeight > film.videoWidth
    for (const track of Array.from(film.textTracks)) {
      for (const cue of Array.from(track.cues || [])) {
        if (!cue.snapToLines && (cue.line === 58 || cue.line === 69)) cue.line = vertical ? 69 : 58
      }
    }
  }
  film.querySelectorAll('track').forEach(t => t.addEventListener('load',setCaptionPosition))
  film.addEventListener('loadedmetadata', () => {
    setCaptionPosition()
    film.classList.toggle('portrait',film.videoHeight > film.videoWidth)
  })
  let last = -3
  const tick = () => {
    if (movie.hidden) return
    const i = film.currentTime < starts[0]/24 ? -1 : current()
    if (i===last) return
    last = i
    points.forEach((b,k) => b.setAttribute('aria-pressed',String(i===k)))
    marker.textContent = i<0 ? (f?'Avant l’essai':'Before the test') :
      (f?'Temps du jeu · ':'In-game time · ') + points[i].dataset.time + ' s'
    jump.textContent = i<0 ? (f?'Voir les photos':'View photos') :
      (f?'Comparer à ':'Compare at ') + points[i].dataset.time + ' s'
  }
  const intoView = (el) => el.scrollIntoView({block:'center',behavior:'instant'})
  const mode = (video, user=false, play=false) => {
    if (video === !movie.hidden) return
    const i = current()
    if (!video) film.pause()
    movie.hidden = !video
    during.hidden = !video
    reading.hidden = video
    photoPanel.hidden = video
    see.setAttribute('aria-pressed',String(video))
    inspect.setAttribute('aria-pressed',String(!video))
    if (video) {
      // Cancel pending still decodes without starting an MP4 on anchor navigation.
      ++next
      block.removeAttribute('aria-busy')
      updatePoster()
      last = -3
      tick()
      if (play) film.play().catch(()=>{})
    } else {
      selectSample(points[i])
    }
    if (user) {
      history.replaceState(null,'',video?'#film-pluie':'#pluie')
      intoView(video ? movie : photoPanel)
    }
  }
  see.addEventListener('click',()=>mode(true,true,true))
  inspect.addEventListener('click',()=>mode(false,true))
  jump.addEventListener('click',()=>{
    const i = current()
    mode(false,true)
    points[i].focus({preventScroll:true})
  })
  points.forEach((btn,i)=>btn.addEventListener('click',event=>{
    if (movie.hidden) return
    event.stopImmediatePropagation()
    film.pause()
    const seek = () => {
      if(movie.hidden) return
      film.currentTime = (starts[i] + 1)/24
      tick()
    }
    if (film.readyState >= 1) seek()
    else {
      film.addEventListener('loadedmetadata',seek,{once:true})
      film.preload='metadata'
      film.load()
    }
  },true))
  for (const event of ['timeupdate','seeked','pause','play','ended']) film.addEventListener(event,tick)
  const route=()=>{
    if(location.hash==='#film-pluie'){
      mode(true)
      requestAnimationFrame(()=>intoView(movie))
    }else if (location.hash==='#pluie'){
      mode(false)
    }else{
      film.pause()
    }
  }
  movie.hidden = true
  toggle.hidden = false
  compact.addEventListener('change',()=>{if(!movie.hidden)updatePoster()})
  window.addEventListener('hashchange',route)
  window.addEventListener('pagehide',()=>film.pause())
  route()
})()
