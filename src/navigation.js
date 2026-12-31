(()=>{
  const header=document.querySelector('#siteHeader')
  const mobile=header.querySelector('#mobileMenu')
  const toggle=header.querySelector('#mobileMenuBtn')
  let current, timer, pinned=false
  const panel=btn=>header.querySelector('#mega-'+btn.dataset.mega)
  function close(){
    clearTimeout(timer)
    if(current){
      current.classList.remove('menu-open')
      current.setAttribute('aria-expanded','false')
      panel(current).classList.remove('open')
    }
    current=null
    pinned=false
    mobile.classList.add('hidden')
    toggle.setAttribute('aria-expanded','false')
  }
  function open(btn){
    close()
    current=btn
    panel(btn).classList.add('open')
    btn.classList.add('menu-open')
    btn.setAttribute('aria-expanded','true')
  }
  toggle.onclick=()=>{
    const show=mobile.classList.contains('hidden')
    close()
    if(show){mobile.classList.remove('hidden');toggle.setAttribute('aria-expanded','true')}
  }
  header.querySelectorAll('[data-mega]').forEach(btn=>{
    btn.setAttribute('aria-controls',panel(btn).id)
    btn.onpointerenter=e=>{if(e.pointerType==='mouse'&&current!==btn)open(btn)}
    btn.onclick=()=>{if(current===btn&&pinned)close();else{open(btn);pinned=true}}
    btn.onkeydown=e=>{
      if(e.key==='ArrowDown'||(current===btn&&e.key==='Tab'&&!e.shiftKey)){
        e.preventDefault();open(btn);pinned=true;panel(btn).querySelector('a').focus()
      }
    }
  })
  header.querySelectorAll('nav a,header>div:first-child>a').forEach(a=>a.onmouseenter=close)
  header.onpointerleave=e=>{if(!pinned&&e.pointerType==='mouse')timer=setTimeout(close,220)}
  header.onpointerenter=()=>clearTimeout(timer)
  document.addEventListener('click',e=>{if(!header.contains(e.target)||e.target.closest('a'))close()})
  document.addEventListener('focusin',e=>{if(e.target!==document.body&&!header.contains(e.target))close()})
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){(current||(!mobile.classList.contains('hidden')&&toggle))?.focus?.();close()}})
  window.addEventListener('hashchange',close)
  matchMedia('(max-width:72rem)').addEventListener('change',close)
  if(!document.querySelector('#page-home')){
    document.querySelector('#openShortlistBtn').onclick=()=>location.assign('index.html?shortlist#/equipment')
    try{document.querySelector('#shortlistCount').textContent=JSON.parse(localStorage.getItem('semco_shortlist')||'[]').length}catch{}
  }
  window.lucide?.createIcons()
  close()
})()

const projectFilter = document.querySelector('.project-filter')
if(projectFilter){
  projectFilter.addEventListener('click',event=>{
    const selected=event.target.closest('button')
    if(!selected)return
    for(const button of projectFilter.children)button.setAttribute('aria-pressed',button===selected)
    for(const photo of document.querySelectorAll('[data-sector]')){
      photo.hidden=selected.textContent!=='All' && photo.dataset.sector!==selected.textContent
    }
  })
}

// Track the section visible below the floating header.
{
  const entries = Array.from(document.querySelectorAll('.reading aside nav a[href^="#section-"]'),
    link => ({link, section: document.getElementById(link.hash.slice(1))})).filter(entry => entry.section)
  if (entries.length) {
    let current
    function updateSection() {
      const active = entries.findLast(entry => entry.section.getBoundingClientRect().top <= 155) || entries[0]
      if (active === current) return
      current?.link.removeAttribute('aria-current')
      active.link.setAttribute('aria-current','location')
      current = active
    }
    addEventListener('scroll', updateSection, {passive:true})
    addEventListener('resize', updateSection)
    updateSection()
  }
}
