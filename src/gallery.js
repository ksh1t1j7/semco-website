(()=>{
  const gallery=document.querySelector('.project-gallery')
  const slides=[...gallery.querySelectorAll('img')]
  const caption=gallery.querySelector('figcaption')
  const toggle=gallery.querySelector('[data-play]')
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let index=0, paused=motion.matches, visible=false, timer
  function sync(){
    clearInterval(timer)
    toggle.setAttribute('aria-label',paused?'Play slideshow':'Pause slideshow')
    toggle.textContent=paused?'▶':'Ⅱ'
    if(visible&&!paused&&!document.hidden)timer=setInterval(()=>show(1),5200)
  }
  function show(step){
    index=(index+step+slides.length)%slides.length
    slides.forEach((img,i)=>img.classList.toggle('current',i===index))
    caption.textContent=slides[index].alt
    gallery.querySelector('output').textContent=(index+1)+' / '+slides.length
  }
  gallery.querySelectorAll('[data-step]').forEach(button=>button.onclick=()=>{
    paused=true
    show(Number(button.dataset.step))
    sync()
  })
  toggle.onclick=()=>{paused=!paused;sync()}
  document.addEventListener('visibilitychange',sync)
  motion.addEventListener('change',()=>{paused=motion.matches;sync()})
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(gallery)
  show(0)
  sync()
})()
