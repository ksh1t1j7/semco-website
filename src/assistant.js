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
  let data,context
  const engineer=['WhatsApp an engineer','https://wa.me/919684011611']
  const contact=['Contact SEMCO','index.html#/contact']
  const quote=['Get a quote','https://semcogroups.com/contact?subject=Get%20a%20Quote']
  const equipment=['Browse equipment','index.html#/equipment']
  const resources=['Browse resources','directory.html']
  const stop=new Set('a an about and are at be can could do does for from give hello help hi how i in is it know like me my of on or please semco show tell the their there this to want what where which with would you your find looking need take us open page go more have get navigate'.split(' '))
  const tokens=text=>[...new Set((text.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(t=>!stop.has(t)).map(t=>t.replace(/([^s])s$/,'$1')))]
  // Fit inverse document frequencies to actual page titles and buyer questions.
  function index(pages){
    const rows=[],df=new Map()
    function add(page,label,answer,faq){
      const words=tokens(label)
      for(const w of words) df.set(w,(df.get(w)||0)+1)
      rows.push({page,words,answer,faq})
    }
    for(const p of pages){
      add(p,p.title,p.answer,false)
      for(const [q,a] of p.faq) add(p,q,a,true)
    }
    const weight=w=>1+Math.log((rows.length+1)/(1+(df.get(w)||0)))
    const norm=words=>Math.sqrt(words.reduce((s,w)=>s+weight(w)**2,0))
    for(const row of rows) row.norm=norm(row.words)
    context=pages.find(p=>location.pathname.endsWith('/'+p.href))
    return text=>{
      const query=tokens(text),length=norm(query)
      const specQuery=/\b(specs?|specifications?|size|capacity|volume|materials?|pressure|heating|temperature)\b/i.test(text)
      if(specQuery){
        // A property such as "pressure" is not a change of product to "pressure vessels".
        const subject=query.filter(w=>!['spec','specification','size','capacity','volume','material','pressure','heating','temperature','rating','working','maximum','max','handle','its','their','range','those','that','they','them','these'].includes(w))
        const products=pages.filter(p=>p.specs.length)
        const mentioned=products.filter(p=>tokens(p.title).some(w=>subject.includes(w)))
        const topic=mentioned.find(p=>tokens(p.title).every(w=>query.includes(w))) ||
          (mentioned.length===1 ? mentioned[0] : null) ||
          (context?.specs.length && (!subject.length || mentioned.includes(context)) ? context : null)
        if(topic){
          context=topic
          return [topic.specs.map(([name,value])=>name+' · '+value).join('\n'),[topic.title,topic.href],engineer]
        }
        if(!subject.length || mentioned.length>1)
          return ['Which equipment do you mean? Please include the product name so I can check its specifications.',equipment,engineer]
      }
      let best,score=0
      for(const row of rows){
        const matched=query.filter(w=>row.words.includes(w))
        if(!matched.length || row.faq && matched.length<2 && row.page!==context)continue
        const similarity=norm(matched)**2/(length*row.norm)
        const product=['Equipment','Technologies'].includes(row.page.category)
        const rank=similarity*(row.page===context?1.18:1)*(product?1.15:1)
        if(rank>score){best=row;score=rank}
      }
      if(!best || score<.36)return
      context=best.page
      return [best.answer||'You can find details on this page.',[best.page.title,best.page.href],engineer]
    }
  }
  function load(){
    return data??=fetch('answers.json').then(r=>r.json()).then(index).catch(()=>{data=null;return null})
  }
  async function reply(q){
    if(/\b(cost|price|pricing|quote|quotation|budget|estimate|buy|purchase)\b/i.test(q))
      return ['For a project quote, share the product, required capacity and site location with the engineering team.',quote,engineer]
    if(/\b(contact|phone|call|whatsapp|e-?mail|speak|talk|reach|human)\b/i.test(q))
      return ['Call +91 96840 11611 or email enquiry@semcogroups.com. You can also message the team directly.',contact,engineer]
    if(/\b(factory|factories|located|locations?|address|based|offices?)\b/i.test(q))
      return ['SEMCO has four factories in Pune and Solapur, Maharashtra.', ['View locations','locations.html'],contact]
    if(/\b(who|certifications?|iso|experience|founded)\b/i.test(q)||/^about( semco)?$/i.test(q))
      return ['SEMCO has delivered industrial engineering projects since 2008 and holds ISO 9001:2015 and ISO 45001:2018 certifications.',['About SEMCO','index.html#/about']]
    if(/^(resources?|articles?|tools?|downloads?|calculators?)\b/i.test(q))return ['Find technical articles, sizing tools, questionnaires and downloads in our resources directory.',resources]
    if(/^(home|homepage|main page)$/i.test(q))return ['Return to the SEMCO homepage.', ['Home','index.html#/']]
    if(/\b(3d|diagram|platform|walkthrough)\b/i.test(q))
      return ['Explore the process line or inspect the interactive sample plant.', ['Process platform','index.html#/platform'],['Sample plant','process-diagram.html'],['3D plant','plant.html']]
    if(/^(process )?(industries|technologies)$/i.test(q))return ['Explore SEMCO’s three divisions and process technologies.', ['Industries','index.html#/industries']]
    if(/^(hi|hello|hey|help)[!. ]*$/i.test(q))return ['Hello! Which process or equipment do you have in mind?',equipment,resources]
    if(/^(find |show (me )?|browse |what )?(process )?(equipment|products?|catalogue|catalog|services)( do you (offer|make|supply))?[?. ]*$/i.test(q))
      return ['Compare 37 equipment lines, including reactors, dryers, evaporators and heat exchangers.',equipment,['Process technologies','index.html#/industries']]
    if(/\bpeb\b|steel buildings?/i.test(q)&&tokens(q).length<=4)return ['SEMCO designs, fabricates and installs pre-engineered steel buildings. Explore completed projects by sector.',['PEB projects','projects.html'],engineer]
    if(/vacuum pumps?/i.test(q)&&tokens(q).length<=4)return ['SEMCO offers dry screw, rotary vane, twin lobe booster and liquid ring vacuum systems.',['Vacuum pumps','vacuum.html'],engineer]
    const match=await load()
    return match?.(q)||['I couldn’t confirm that from the catalogue. Try a product name or ask an engineer.',resources,engineer]
  }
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
  async function ask(q){
    if(!q.trim())return
    input.value=''
    message(q)
    const pending=message('Searching…')
    pending.className='help-answer'
    const [answer,...links]=await reply(q.trim())
    pending.remove()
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
  window.addEventListener('hashchange',()=>{context=null;if(!panel.hidden)show(false)})
  $('.help-prompts').onclick=e=>{if(e.target.matches('button'))ask(e.target.textContent)}
  $('form').onsubmit=e=>{e.preventDefault();ask(input.value)}
})()
