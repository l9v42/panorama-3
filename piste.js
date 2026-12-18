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

const feature=document.getElementById('panorama')
const chapters=[...document.querySelectorAll('.chapter')]
for(const c of chapters)c.addEventListener('click',()=>{
  const seconds=Number(c.dataset.at)
  const jump=()=>{ feature.currentTime=seconds;feature.play().catch(()=>{}) }
  feature.scrollIntoView({block:'center'})
  if(feature.readyState>0)jump()
  else{feature.addEventListener('loadedmetadata',jump,{once:true});feature.play().catch(()=>{})}
})
feature.addEventListener('timeupdate',()=>{
  const current=chapters.findLast(c=>Number(c.dataset.at)<=feature.currentTime+.012)
  for(const c of chapters){
    if(c===current)c.setAttribute('aria-current','true')
    else c.removeAttribute('aria-current')
  }
})
const panel=document.querySelector('[data-rain]')
const rear=[...panel.querySelectorAll('[data-wheel]')]
const samples=[...panel.querySelectorAll('[data-time]')]
const fr=document.documentElement.lang==='fr'
let next=0
async function selectSample(btn){
 const id=++next
 const time=Number(btn.dataset.time)
 const urls=rear.map(i=>new URL('pluie-'+time+'-'+i.dataset.wheel+'.webp?edition=87-2',i.src).href)
 const readout=panel.querySelector('#direction')
 panel.setAttribute('aria-busy','true')
 try{
  const pictures=urls.map(url=>{let i=new Image();i.src=url;return i})
  await Promise.all(pictures.map(i=>i.decode()))
  if(id!==next)return
  rear.forEach((pic,k)=>{
    pic.src=urls[k]
    const n=Number(k===0?btn.dataset.left:btn.dataset.right)
    const f=pic.closest('figure')
    f.querySelector('meter').value=n
    f.querySelector('output').textContent=fr?n.toFixed(1).replace('.',',')+' %':n.toFixed(1)+'%'
  })
  for(const b of samples)b.setAttribute('aria-pressed',String(b===btn))
  const direction=fr?['Avant la pluie','Vent de A vers B','Vent de B vers A']:['Before rain','Wind from A to B','Wind from B to A']
  readout.textContent=time+' s · '+direction[time===0?0:time>75?2:1]
 }catch{if(id===next)readout.textContent=fr?'Images indisponibles. Réessaie.':'Could not load frames. Retry.'}
 finally{if(id===next)panel.removeAttribute('aria-busy')}
}
samples.forEach((b,i)=>{
 b.addEventListener('click',()=>selectSample(b))
 b.addEventListener('keydown',e=>{
   if(!['Home','End','ArrowLeft','ArrowRight'].includes(e.key))return
   e.preventDefault()
   let j=e.key==='Home'?0:e.key==='End'?samples.length-1:Math.max(0,Math.min(samples.length-1,i+(e.key==='ArrowRight'?1:-1)))
   samples[j].focus();samples[j].click()
 })
})
