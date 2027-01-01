import {createAssistant} from './catalogue.mjs';
// Local nearest-neighbour assistant. No visitor questions leave the browser.
(()=>{
  const root=document.createElement('div')
  root.id='semco-help'
  root.innerHTML=`
    <button class="help-toggle" aria-label="Ask SEMCO" aria-expanded="false" aria-controls="help-panel">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true"><path d="M4 16a9.5 9.5 0 1 1 4 4L2 22Z"/><path d="M7.5 10h9m-9 4h6"/></svg>
    </button>
    <section hidden id="help-panel" role="dialog" aria-labelledby="help-title">
      <header><div><strong id="help-title">Ask SEMCO</strong><p>Catalogue assistant</p></div><button aria-label="Close assistant">×</button></header>
      <div class="help-log" role="log" aria-live="polite" aria-label="Conversation">
        <p>What are you looking for? I can find equipment, answer product questions or help you request a quote.</p>
        <div class="help-prompts"><button>Find equipment</button><button>Vacuum pumps</button><button>PEB projects</button><button>Get a quote</button></div>
      </div>
      <form><input aria-label="Ask a question" autocomplete="off" required maxlength="320" placeholder="Ask about a plant or product…"><button aria-label="Send question">↑</button></form>
    </section>`
  document.body.append(root)
  const $=s=>root.querySelector(s)
  const toggle=$('.help-toggle'),panel=$('section'),log=$('.help-log'),input=$('input')
  const {load,reply,reset}=createAssistant(async()=>{
    const response=await fetch('answers.json')
    if(!response.ok)throw Error('Catalogue unavailable')
    return response.json()
  },location.pathname)
  const engineer=['WhatsApp an engineer','https://wa.me/919684011611']
  function message(text,links=[]){
    const bubble=document.createElement('div')
    bubble.textContent=text
    bubble.className=links.length?'help-answer':'help-question'
    for(const [title,url] of links){
      const a=document.createElement('a')
      a.href=url
      a.textContent=title+' ↗'
      if(url.startsWith('https:')){a.target='_blank';a.rel='noopener noreferrer'}
      else a.onclick=()=>show(false)
      bubble.append(a)
    }
    log.append(bubble)
    log.scrollTop=log.scrollHeight
    return bubble
  }
  let generation=0
  let busy=false
  async function ask(q){
    if(!q.trim() || busy)return
    busy=true
    const current=generation
    input.value=''
    message(q)
    const pending=message('Searching…')
    pending.className='help-answer'
    const [answer,...links]=await reply(q.trim()).catch(()=>['Please try again or ask an engineer.',engineer])
    busy=false
    pending.remove()
    if(current!==generation){reset();return}
    if(log.childElementCount>42){log.children[2].remove();log.children[2].remove()}
    if(!links.some(([,url])=>url.startsWith('https://wa.me/')))links.push(engineer)
    message(answer,links)
  }
  function show(open){
    panel.hidden=!open
    toggle.setAttribute('aria-expanded',String(open))
    if(open){load();input.focus({preventScroll:true})}
    else toggle.focus({preventScroll:true})
  }
  toggle.onclick=()=>show(panel.hidden)
  $('header button').onclick=()=>show(false)
  root.onkeydown=e=>{if(e.key==='Escape')show(false)}
  window.addEventListener('hashchange',()=>{generation++;reset();if(!panel.hidden)show(false)})
  $('.help-prompts').onclick=e=>{if(e.target.matches('button'))ask(e.target.textContent)}
  $('form').onsubmit=e=>{e.preventDefault();ask(input.value)}
})()
