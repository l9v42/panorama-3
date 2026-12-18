'use strict'
for (const figure of document.querySelectorAll('[data-switch]')) {
  const tabs=[...figure.querySelectorAll('button')]
  const slides=[...figure.querySelectorAll('img')]
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => {
      tabs.forEach((b,i) => {b.setAttribute('aria-pressed',String(i===index));slides[i].hidden=i!==index})
    })
    tab.addEventListener('keydown', e => {
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return
      e.preventDefault()
      const next=tabs[(index+tabs.length+(e.key==='ArrowRight'?1:-1))%tabs.length]
      next.focus()
      next.click()
    })
  }
}
const videos=[...document.querySelectorAll('video')]
videos.forEach(v=>v.addEventListener('play',()=>videos.forEach(other=>{if(other!==v)other.pause()})))
for(const play of document.querySelectorAll('[data-play]')){
  play.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
    e.preventDefault()
    const v=document.getElementById(play.dataset.play)
    v.focus({preventScroll:true})
    v.scrollIntoView({block:'center'})
    v.play().catch(()=>{})
  })
}