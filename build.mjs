import {dirname,join} from 'node:path'
import {readFileSync,writeFileSync,cpSync,mkdirSync,existsSync,readdirSync} from 'node:fs'
import {createRequire} from 'node:module'
import {Script} from 'node:vm'
import {decorate,finish} from './production.mjs'
import {marked} from 'marked'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {Heading} from '@astryxdesign/core/Heading'

const read = file => readFileSync(file,'utf8')
const icon = '<link rel="icon" type="image/png" sizes="192x192" href="media/semco-icon.png">'
// Keep the chat module, catalogue and shared UI on the same release.
const release=process.env.GITHUB_SHA?.slice(0,12) || 'local'
const versionAssets=html=>html.replace(/((?:src|href)="(?:assistant\.js|navigation\.js|gallery\.js|type\.css|utilities\.css|content\.css))"/g,'$1?v='+release+'"')
const write = (file,data) => writeFileSync('dist/'+file,
  file.endsWith('.html') ? decorate(file,versionAssets(data).replace('</head>',icon+'</head>'),pages) : data)
const escape = text => String(text??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const heading = (text,level=1) => renderToStaticMarkup(createElement(Heading,{level},text))
const pages = JSON.parse(read('semco-data/catalog.json'))
for(const page of pages) page.href=page.file.slice(6,-3)+'.html'
const routes = new Map(pages.map(p=>[p.path,p.href]))
if(routes.size!==277 || new Set(routes.values()).size!==277) throw Error('Incomplete catalogue')
mkdirSync('dist',{recursive:true})
cpSync('SEMCO-clean.mp4','dist/media/SEMCO-clean.mp4')
cpSync('src/media','dist/media',{recursive:true,filter:file=>!/hero-(wide|small)\.(mp4|webp)$/.test(file)&&!['dade30f5f69d.mp4','96fc28a43750.mp4','SEMCO-closing.mp4'].some(name=>file.endsWith('/'+name))})
import {invitation,actionMarkup} from './src/enquiry.mjs'
import postcss from 'postcss'
import tailwindcss from 'tailwindcss'
import config from './tailwind.config.cjs'
const utilities = await postcss([tailwindcss(config)]).process(
  '@tailwind base; @tailwind components; @tailwind utilities;', {from:undefined})
write('utilities.css',utilities.css)
cpSync('node_modules/lucide/dist/umd/lucide.min.js','dist/lucide.min.js')
cpSync('node_modules/three/build/three.min.js','dist/three.min.js')
cpSync('node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2','dist/fonts/manrope.woff2')
const sample=read('semco_smart_p_id_process_engineering_digital_twin_isa_5_1_iso_10628.html')
write('process-diagram.html',sample
  .replace(/<link [^>]*fonts\.g(?:oogleapis|static)\.com[^>]*>/g,'')
  .replaceAll('JetBrains Mono, monospace','Figtree, sans-serif')
  .replace("'JetBrains Mono', ui-monospace, monospace","Figtree, system-ui, sans-serif")
  .replace("'Inter', -apple-system, BlinkMacSystemFont, sans-serif","Figtree, system-ui, sans-serif")
  .replace('<script src="https://cdn.tailwindcss.com/3.4.17"></script>','<link rel="stylesheet" href="utilities.css">')
  .replace('if (running) updateTrend(false);','if (running && !document.hidden && diagramVisible) updateTrend(false);')
  .replace('    setInterval(() => {',`    let diagramVisible=false;
    new IntersectionObserver(([entry])=>{ diagramVisible=entry.isIntersecting }).observe(document.body);
    setInterval(() => {`)
  .replace('</head>',`
  <link rel="stylesheet" href="fonts.css">
  <style>
    html,body{height:auto;min-height:0}
    body.min-h-screen{background:white;font-family:Figtree,system-ui,sans-serif}
    body>header,main>aside{filter:grayscale(1)}
    body :is(h1,h2,h3){font:600 1.125rem/1.25 Manrope,Figtree,sans-serif;letter-spacing:-.03em;text-wrap:balance}
    body .font-mono,#smartPid text{font-variant-numeric:tabular-nums;letter-spacing:0}
    body :is(header,aside) .uppercase{letter-spacing:.01em;text-transform:none;font-size:.75rem;font-weight:600}
    body :is(header,aside) button,body aside .font-mono .font-semibold{font-size:.8125rem;line-height:1.35}
    body aside :is(p,#insDesc){font-size:.9rem;line-height:1.5}
    body aside .grid>*{min-width:0;overflow-wrap:anywhere}
    main,main>*{min-width:0}
    #pidViewport:has(#smartPid)>:has(>#smartPid){overflow-x:auto;justify-content:flex-start}
    #smartPid{min-width:52rem;flex-shrink:0;height:auto}
    @media(max-width:54rem){
      #pidViewport>:has(>#smartPid){min-height:0}
      #pidViewport:before{content:"Swipe across the diagram to explore equipment →";font-size:.8rem;padding:.7rem 1rem}
    }
  </style></head>`).replace('</body>',`
  <script>
    if(window.frameElement){
      const resize=()=>window.frameElement.style.height=Math.ceil(document.body.getBoundingClientRect().height)+'px'
      new ResizeObserver(resize).observe(document.body)
      resize()
    }
  </script></body>`))
write('plant.html',read('src/plant.html').replace('<!-- MODEL_ACTIONS -->',()=>actionMarkup({title:'the 3D process plant'})))
const require=createRequire(import.meta.url)
const fonts=require.resolve('@astryxdesign/theme-neutral/fonts.css')
write('fonts.css',read(fonts)+'\n@font-face{font-family:Manrope;font-weight:200 800;font-display:swap;src:url("fonts/manrope.woff2") format("woff2")}')
cpSync(join(dirname(fonts),'fonts'),'dist/fonts',{recursive:true})
write('type.css',read('src/astryx.css').replace(/@import '([^']+)';/g,(_,name)=>
  read(name.startsWith('.')?join('src',name):require.resolve(name))))
write('content.css',read('src/content.css'))

import {renderDetail} from './src/detail.mjs'
write('assistant.js',read('src/assistant.js')
  .replace('./catalogue.mjs','./catalogue.mjs?v='+release)
  .replace('answers.json','answers.json?v='+release))
import {train} from './src/catalogue.mjs'
cpSync('src/catalogue.mjs','dist/catalogue.mjs')
const knowledge=[]
function addAnswers({title,description,category,href,file,path},content){
  const md=read('semco-data/'+file)
  const paragraphs=md.split(/\n\s*\n/).map(x=>x.trim())
  const faq=[]
  for(let i=0;i<paragraphs.length-1;i++){
    const q=paragraphs[i], a=paragraphs[i+1]
    if(q.endsWith('?') && q.length<130 && a.length>20 && a.length<600 && !/[#<>|[\]\n]/.test(q+a) && !a.endsWith('?')) faq.push([q,a])
  }
  const intro=paragraphs.find(x=>x.length>70 && x.length<460 && !/[#<>|[\]\n]/.test(x) && /[.!]$/.test(x))
  const strip=html=>html.replace(/<[^>]+>/g,'').replaceAll('&amp;','&').replaceAll('&#39;',"'")
  const facts=content.match(/<aside class="facts">(.*?)<\/aside>/s)?.[1]||''
  const specs=Array.from(facts.matchAll(/<dt>(.*?)<\/dt><dd>(.*?)<\/dd>/g),([,key,value])=>[strip(key),strip(value)])
  knowledge.push({title,category,href:path==='/'?'index.html#/':href,answer:intro||description,faq,specs})
}
cpSync('src/gallery.js','dist/gallery.js')
cpSync('src/navigation.js','dist/navigation.js')
const home=read('src/home.html')
const sharedHead=home.slice(home.indexOf('<link rel="stylesheet"'),home.indexOf('</head>'))
const sharedPart=tag=>home.slice(home.indexOf('<'+tag+' '),home.indexOf('</'+tag+'>')+tag.length+3).replaceAll('href="#/','href="index.html#/')
const header=sharedPart('header').replace('nav-pill active','nav-pill')
const footer=page=>sharedPart('footer').replace('<!-- ENGINEER_INVITE -->',()=>invitation(page))
function layout(title,content,description='',page){
  const category=page?.category
  const division=['/vacuum','/projects'].includes(page?.path)
  const current=({Equipment:'equip',Technologies:'tech',Company:''})[category]??'resources'
  const pageHeader=division?header.replaceAll('href="'+page.href+'"','aria-current="page" href="'+page.href+'"'):header.replace('data-mega="'+current+'"','aria-current="page" data-mega="'+current+'"')
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${escape(title)}</title><meta name="description" content="${escape(description)}">
  ${sharedHead}<link rel="stylesheet" href="content.css"></head><body>
  ${pageHeader}
  <main data-division="${division?page.path.slice(1):''}" data-family="${({Company:'company',Articles:'journal','Article categories':'journal',Equipment:'equipment',Technologies:'technology',Questionnaires:'tools',Calculators:'tools'})[category]||'library'}" class="${category?'detail':'directory'}">${content}</main>${footer(page||{title:'SEMCO resources'})}
  <script defer src="navigation.js"></script></body></html>`
}

// Preserve query-dependent actions on the live site. Route ordinary page links locally.
marked.use({renderer:{html(token){return escape(token.text)}}})
for(const p of pages){
  let md=read('semco-data/'+p.file)
  const source=md.lastIndexOf('[Original page]')
  if(source!==-1) md=md.slice(0,source)
  md=md.replace(/^(\|[^\n]+\|)\n(?=\|[^-: ]|\| (?![: -]))/gm,(line,first,offset,str)=>{
    if(str.slice(0,offset).endsWith('|\n'))return line
    return line+'|'+ ' --- |'.repeat(first.split('|').length-2)+'\n'
  })
  let body=marked.parse(md).replace(/href="https:\/\/semcogroups\.com([^"]*)"/g,(match,path)=>{
    if(path.includes('?')||path.includes('#'))return match
    const target=routes.get(path||'/')
    return target?'href="'+target+'"':match
  }).replaceAll('<img ','<img loading="lazy" ')
  if(/(?:href|src)="(?:javascript|data):/i.test(body))throw Error(p.file)
  const action=({Calculators:'Use live calculator',Questionnaires:'Fill in questionnaire'})[p.category] ||
    ({'/downloads':'Access downloads','/contact':'Send an enquiry','/career':'Apply online'})[p.path]
  const content=renderDetail(p,body,action)
  addAnswers(p,content)
  write(p.href,layout(p.seoTitle||p.title,content,p.description,p))
}
train(knowledge)
const {hours,locations}=JSON.parse(read('semco-data/company.json'))
write('answers.json',JSON.stringify({pages:knowledge,company:{hours,locations}}))

const groups=Object.groupBy(pages,p=>p.category)
const shortcuts=Object.keys(groups).map(key=>'<a href="#'+key.replaceAll(' ','-')+'">'+key+'</a>').join('')
const directory=Object.entries(groups).map(([category,items])=>
  '<section id="'+category.replaceAll(' ','-')+'">'+heading(category,2)+items.map(p=>
    '<a href="'+p.href+'">'+escape(p.title)+'</a>').join('')+'</section>').join('')
write('directory.html',layout('SEMCO | Resources',heading('SEMCO resources')+
  '<input type="search" aria-label="Search all pages" placeholder="Search equipment, processes, articles and tools"><p>'+shortcuts+'</p>'+directory+`
  <script>document.querySelector('input').oninput=function(){
    for(const group of document.querySelectorAll('.directory section')){
      for(const a of group.querySelectorAll('a'))a.hidden=!a.textContent.toLowerCase().includes(this.value.trim().toLowerCase())
      group.hidden=!group.querySelector('a:not([hidden])')
    }
  }</script>`))

const equipment=groups.Equipment.map(p=>{
  const id=p.path.split('/').pop()
  const category=/evaporator|atfe|crystalliser/.test(id)?'evaporation':
    /dryer|atfd|anfd|rvpd|column|distillation|filter|separator|scrubber|dehumidifier/.test(id)?'drying':
    /reactor|agitator|exchanger|reboiler|condenser|vessel|tank/.test(id)?'reaction':'other'
  const photo=read('semco-data/'+p.file).match(/!\[[^\]]*\]\((https:\/\/semcogroups\.com\/images\/[^\s)"]+)/)?.[1]
  return {id,category,photo,href:p.href,name:escape(p.title),desc:escape(p.description),
    tag:id.toUpperCase().replaceAll('-',' '),divisionId:{evaporation:'evap',drying:'dry',reaction:'rxn'}[category]||'other'}
})
import {Button} from '@astryxdesign/core/Button'
import {Stack} from '@astryxdesign/core/Stack'
import {Text} from '@astryxdesign/core/Text'
import {Theme,neutralTheme} from './src/theme.mjs'
const h=createElement
const company=JSON.parse(read('semco-data/company.json'))
const hero=renderToStaticMarkup(h(Theme,{theme:neutralTheme,mode:'dark'},
  h(Stack,{gap:5,align:'center'},
    h(Heading,{level:1,weight:'semibold'},'Turnkey engineering',h('br'),'for process plants'),
    h(Text,{as:'p',type:'large'},'From 3D design to commissioning, with fabrication at our four factories in Pune and Solapur.'))))
const metrics=[['experience','Years of experience'],['projectsPerYear','Projects per year'],['team','Team members'],['clients','Clients served']]
const companySection=renderToStaticMarkup(h(Theme,{theme:neutralTheme,mode:'light'},
  h('section',{className:'company-stats','aria-label':'SEMCO in numbers'},
    ...metrics.map(([key,label])=>h(Stack,{key,gap:2},
      h(Text,{type:'display-1',weight:'semibold'},company[key].replace('+',''),h('sup',null,'+')),
      h(Text,{type:'body',color:'secondary'},label)))),
  h('section',{className:'client-list'},h(Heading,{level:2},'Our clients'),
    h('ul',null,...Object.entries(company.clientLogos).map(([name,url])=>
      h('li',{key:name},h('img',{src:url,loading:'lazy',alt:name,decoding:'async'})))))))
const enquiry=renderToStaticMarkup(h(Theme,{theme:neutralTheme,mode:'light'},
  h('section',{className:'enquiry','aria-label':'Contact us'},
    h(Stack,{gap:6,hAlign:'start'},
      h(Heading,{level:2},'Contact us'),
      h(Text,{as:'p',type:'large',color:'secondary'},'Tell us what you’re building or where your process slows down. Our engineers can help you plan the next step.'),
      h('address',null,
        h('a',{href:'mailto:enquiry@semcogroups.com'},h('i',{'data-lucide':'mail'}),'enquiry@semcogroups.com'),
        h('a',{href:'tel:+919684011611'},h('i',{'data-lucide':'phone'}),'+91 96840 11611'))),
    h('form',{id:'projectEnquiry'},
      h('label',null,'Name',h('input',{name:'name',autoComplete:'name',required:true,placeholder:'Your name'})),
      h('label',null,'Email',h('input',{name:'email',type:'email',autoComplete:'email',required:true,placeholder:'you@company.com'})),
      h('label',null,'Phone (optional)',h('input',{name:'phone',type:'tel',autoComplete:'tel',placeholder:'Include country code'})),
      h('label',null,'Project details',h('textarea',{name:'message',rows:3,placeholder:'Process, capacity or equipment requirements'})),
      h('footer',null,h(Text,{as:'p',color:'secondary'},'Review and send in your email app.'),
        h(Button,{type:'submit',variant:'primary',size:'lg',label:'Create email draft ↗'}))))))
write('index.html',home.replace('/*CATALOG*/ []',()=>JSON.stringify(equipment))
  .replace('<!-- HERO_ACTIONS -->',()=>actionMarkup())
  .replace('<!-- ENGINEER_INVITE -->',()=>invitation())
  .replace('<!-- PROJECT_ENQUIRY -->',()=>enquiry)
  .replace('<!-- HERO_COPY -->',()=>hero).replace('<!-- COMPANY_METRICS -->',()=>companySection))
for(const script of ['drafts.js','events.js'])write(script,read('src/'+script))
write('terms.html',layout('Website terms | SEMCO',heading('Website terms')+
  '<section><h2>Engineering information</h2><p>Equipment specifications, diagrams and calculations are illustrative. Confirm suitability, operating limits and safety requirements with a qualified engineer before making design or purchasing decisions.</p></section><section><h2>Enquiries</h2><p>An email draft must be sent from your email app. A request does not place an order. Prices, scope and delivery dates require written confirmation from SEMCO.</p></section><section><h2>External services</h2><p>Links to WhatsApp and the main SEMCO site open separate services. Review our <a href="privacy.html">privacy notice</a> before sharing project information.</p></section>',
  'How to use SEMCO engineering information and submit project enquiries.'))
finish(write)
for(const f of readdirSync('dist').filter(f=>f.endsWith('.html'))){
  const html=read('dist/'+f)
  for(const [,js] of html.matchAll(/<script>([\s\S]*?)<\/script>/g))new Script(js,{filename:f})
  for(const [,target] of html.matchAll(/(?:src|href)="([^"#?]+)[^"]*"/g)){
    if(!target.includes(':')&&!target.includes('$')&&!existsSync('dist/'+target))throw Error(f+' → '+target)
  }
}
console.log('Verified',pages.length,'content pages and',equipment.length,'equipment entries')
