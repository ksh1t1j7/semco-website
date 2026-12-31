import {actions,contactLinks} from './enquiry.mjs'
import {createElement as h} from 'react'
import {renderToStaticMarkup as render} from 'react-dom/server'
import {Stack} from '@astryxdesign/core/Stack'
import {Text} from '@astryxdesign/core/Text'
import {Heading} from '@astryxdesign/core/Heading'
import {Button} from '@astryxdesign/core/Button'
import {Theme} from '@astryxdesign/core/theme'
import {neutralTheme} from '@astryxdesign/theme-neutral'

const plain=s=>s.replace(/<[^>]+>/g,'').replaceAll('&amp;','&').replaceAll('&#39;',"'").replaceAll('&quot;','"')
const num=i=>String(i+1).padStart(2,'0')
const splitFact=/^([A-Z][A-Za-z /&.-]{1,28}?[a-z])(?=[A-Z0-9≥≤±])(.+)$/
function clean(html){
  return html.replace(/<p>Website<\/p>/g,'')
    .replace(/<li>\d+(?=[A-Z])/g,'<li>')
    .replace(/<p>([^<>]*\?)<\/p>\s*<p>((?:(?!<\/p>)[\s\S])+)<\/p>/g,'<details><summary>$1</summary><p>$2</p></details>')
    .replace(/<p>(How it works|Consider|Heat transfer|Best for|Suitable for)([A-Z][^<]+)<\/p>/g,'<p><strong>$1</strong> · $2</p>')
    .replace(/<p>([^<>]+?)(\d+ min read)SEMCO Process Engineering TeamReviewed by /g,'<p>$1 · $2 · SEMCO Process Engineering Team · Reviewed by ')
    .replace(/<p>[^<>]{2,170}1234(?:5|56)?<\/p>/g,'')
    .replace(/<ul>\s*<li><\/li>\s*<\/ul>/g,'<p>+</p>')
    .replace(/(<(?:li|p)>)([^<>]+)(?=<\/(?:li|p)>)/g,(_,tag,text)=>tag+text.replace(/([a-z])([A-Z][a-z])/g,'$1 · $2'))
    .replace(/<p>(<img [^>]+>)<\/p>\s*<p>([^<>]+)<\/p>\s*((?:<p><strong>[^<]+<\/strong> · [^<]+<\/p>\s*)+)/g,(_,image,name,rows)=>{
      const specs=rows.replace(/<p><strong>([^<]+)<\/strong> · ([^<]+)<\/p>/g,'<dt>$1</dt><dd>$2</dd>')
      return '<figure class="technical-option">'+image+'<figcaption><h3>'+name+'</h3><dl>'+specs+'</dl></figcaption></figure>'
    })
    .replace(/<table>/g,'<figure class="table-scroll" tabindex="0"><table>').replaceAll('</table>','</table></figure>')
}
export function renderDetail(p,html,action){
  const vacuum=p.path==='/vacuum', projects=p.path==='/projects'
  const product=['Equipment' ,'Technologies'].includes(p.category)
  const title=html.match(/<h1>(.*?)<\/h1>/)?.[1]
  html=html.replace(/<h1>.*?<\/h1>/,'').replace(/<ol>\s*<li><a href="home.html">Home<\/a><\/li>[\s\S]*?<\/ol>/,'')
    .replace(/<p>(?:<a href="[^"]+#[^"]+">[^<]+<\/a>\s*){3,}<\/p>/g,'')
    .replace(/<p>(?:Name|Email|Work email)<\/p>\s*<p>(?:Email|Phone or WhatsApp)[\s\S]*?<p>By downloading,[^\n]+<\/p>/g,'<p><a href="downloads.html">Access downloads ↗</a></p>')
  let lead='',photo='',facts=[]
  if(vacuum||projects){
    html=html.replace(/<p>(<img [^>]+>)<\/p>/,(_,image)=>{
      photo=image.replace('loading="lazy"','fetchpriority="high"')
      return ''
    }).replace(/<p>(?:SEMCO Vacuum Systems Division|SEMCO Projects Pvt. Ltd.|Why PEB\?|Our Products|Vacuum Division|Vacuum Pump|01\s*\/\s*03|Or get the full system)<\/p>/g,'')
    if(vacuum){
      html=html.replace(/<p><img [^>]+><\/p>/g,(tag,index)=>index<html.indexOf('<h2>')?'':tag)
        .replace(/<p><a [^>]+>Explore Products<\/a>.*?<\/p>/,'')
        .replaceAll('<p>View Details</p>','<p><a href="#section-9">Get a technical quote</a></p>')
        .replace(/hr(Ultimate|Differential)/g,'hr · $1')
        .replace(/<li>✓<\/li>/g,'')
    }else{
      html=html.replace('<p>AllIndustrialCommercialInfrastructure</p>',
        '<nav class="project-filter" aria-label="Project category">'+['All','Industrial','Commercial','Infrastructure'].map(t=>'<button type="button" aria-pressed="'+(t==='All')+'">'+t+'</button>').join('')+'</nav>')
        .replace(/<p>(<img [^>]+>)<\/p>\s*<p>(Industrial|Commercial|Infrastructure)<\/p>\s*<h3>(.+?)<\/h3>/g,'<figure data-sector="$2">$1<figcaption><small>$2</small><h3>$3</h3></figcaption></figure>')
    }
  }
  if(product){
    const image=html.match(/<p>(<img [^>]+>)<\/p>/)
    if(image){photo=image[1].replace('loading="lazy"','fetchpriority="high"');html=html.replace(image[0],'')}
    html=html.replace(/<p>(?:Process technology|3D view|SEMCO 3D concept model)<\/p>/g,'')
      .replace(/<p><a href="[^"]+#quote">([^<]+)<\/a>(.*?)<\/p>/,(_,label,rest)=>{
        return rest?'<p>'+(rest.includes('<a')?rest:'<a href="downloads.html">'+rest+'</a>')+'</p>':''
      })
  }
  const intro=html.match(/<p>([^<>]{40,650})<\/p>/)
  if(intro && !intro[1].startsWith("Specifications, sizes") && html.indexOf(intro[0])<950){lead=plain(intro[1]);html=html.replace(intro[0],'')}
  if(product){
    html=html.replace(/<p>([^<\n]{3,78})<\/p>/g,(line,value,idx)=>{
      const pair=value.match(splitFact)
      if(!pair||idx>1050||facts.length>=4||html.slice(0,idx).includes('<h2>')&&!/leaflet|sheet/i.test(html.slice(0,idx)))return line
      facts.push('<dt>'+pair[1]+'</dt><dd>'+pair[2]+'</dd>')
      return ''
    })
  }
  const journal=p.category==='Articles'||p.category==='Article categories'
  const tool=['Calculators','Questionnaires'].includes(p.category)
  if(journal){
    html=html.replace(/<p>\s*<a href="blog.html">Back to all articles<\/a><\/p>/,'')
  }
  const category=({Equipment:'Process equipment',Technologies:'Process technologies',Articles:'Engineering articles'})[p.category]||p.category
  const hero=render(h(Theme,{theme:neutralTheme,mode:'light'},h(Stack,{gap:5,align:'start'},
    h(Heading,{level:1},plain(title||p.title)),
    lead?h(Text,{as:'p',type:'large'},lead):null,
    vacuum||projects?h(Button,{label:vacuum?'Explore vacuum pumps ↓':'View completed projects ↓',href:'#section-5',size:'lg'}):product?actions(p):journal?h(Button,{label:'Start reading ↓',href:'#reading',size:'lg'}):
    action?h(Button,{variant:'primary',size:'lg',label:action+' ↗',href:p.url}):actions(p))))
  const parts=html.split(/<h2>(.*?)<\/h2>/)
  const links=[],sections=[]
  for(let i=1;i<parts.length;i+=2){
    const name=parts[i],id='section-'+i
    links.push('<a href="#'+id+'">'+name+'</a>')
    sections.push('<section id="'+id+'"><small>'+num(links.length-1)+'</small>'+render(h(Heading,{level:2},plain(name)))+clean(parts[i+1])+'</section>')
  }
  const sourceLink='<a class="collection" href="directory.html#'+p.category.replaceAll(' ','-')+'">← '+(p.category==='Company'?'Company directory':'All '+category.toLowerCase())+'</a>'
  let visual=photo?'<figure>'+photo+'</figure>':''
  if(vacuum||projects)visual='<figure class="feature-photo">'+photo+'</figure>'
  if(journal&&links.length)visual='<aside class="chapter-list"><strong>In this guide</strong>'+links.slice(0,4).join('')+'</aside>'
  if(!visual){
    const asset=tool?'stainless-shell-and-tube-heat-exchanger':/project|star/.test(p.path)?'airport-roof-structural-steel-navi-mumbai':journal?'chemical-process-plant-structure':'about-facility'
    visual='<figure class="feature-photo"><img src="media/'+asset+'.webp" alt=""></figure>'
  }
  return '<header class="intro"><section>'+sourceLink+hero+'</section>'+visual+'</header>'+
    (facts.length?'<aside class="facts">'+facts.map(pair=>'<dl>'+pair+'</dl>').join('')+'</aside>':'')+
    '<section class="reading" id="reading"><aside><nav aria-label="Page sections"><small>'+(links.length?'On this page':'Explore')+'</small>'+links.join('')+'<a href="directory.html#'+p.category.replaceAll(' ','-')+'">All '+category.toLowerCase()+' ↗</a></nav></aside>'+
    '<article>'+contactLinks(clean(parts[0])+sections.join(''),p)+'<a class="source" href="'+p.url+'">Original page ↗</a></article></section>'
}
