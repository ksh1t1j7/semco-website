import {createElement as h} from 'react'
import {renderToStaticMarkup as render} from 'react-dom/server'
import {Button} from '@astryxdesign/core/Button'
import {Heading} from '@astryxdesign/core/Heading'
import {Theme} from '@astryxdesign/core/theme'
import {neutralTheme} from '@astryxdesign/theme-neutral'
import company from '../semco-data/company.json' with {type:'json'}

const icons={
  phone:'M6 3H3a1 1 0 0 0-1 1c0 10 8 18 18 18a1 1 0 0 0 1-1v-4l-5-2-2 2a16 16 0 0 1-7-7l2-2-2-5Z',
  chat:'M21 11.5a9 9 0 0 1-13.3 7.9L3 21l1.5-4.8A9 9 0 1 1 21 11.5Z',
  arrow:'M4 12h16m-7-7 7 7-7 7',
  check:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM8 12l3 3 5-6'
}
const icon=name=>h('svg',{viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:icons[name]}))
export function actions(page){
  const product=['Equipment','Technologies'].includes(page?.category)
  const topic=page?.title||'a turnkey project or equipment'
  const quote=product?page.url+'#quote':'https://semcogroups.com/contact?subject=Get%20a%20Quote'
  const chat=company.whatsapp+'?text='+encodeURIComponent('Hello SEMCO, I have an enquiry about '+topic+'.')
  const link=(label,href,symbol)=>h(Button,{label,href,icon:icon(symbol),size:'lg',target:'_blank',rel:'noopener noreferrer'})
  return h('nav',{className:'engineer-actions','aria-label':'Project enquiries'},
    link('Get a Quote',quote,'arrow'),link('WhatsApp an engineer',chat,'chat'))
}
export const actionMarkup=page=>render(h(Theme,{theme:neutralTheme,mode:'light'},actions(page)))
export function invitation(page){
  return render(h(Theme,{theme:neutralTheme,mode:'light'},
    h('section',{className:'engineer-invite','aria-label':'Talk to SEMCO'},
      h('header',null,h(Heading,{level:2},'Talk to an engineer'),
        h('ul',null,...['Design, fabrication, erection and commissioning','Four factories in Pune and Solapur','ISO 9001 and ISO 45001 certified'].map(text=>h('li',{key:text},icon('check'),text)))),
      actions(page))))
}

// Imported Markdown contains contact links both in rows and in running text.
export function contactLinks(html,page){
  const quote=['Equipment','Technologies'].includes(page.category)
    ? page.url+'#quote' : 'https://semcogroups.com/contact?subject=Get%20a%20Quote'
  return html.replace(/<p>Get a quote (?=<a href="https:\/\/wa\.me)/gi,'<p><a href="'+quote+'">Get a quote</a> ')
    .replace(/<a href="([^"]+)">([^<]+)<\/a>/g,(original,url,text)=>{
      const href=url.replaceAll('&amp;','&')
      const kind=href.startsWith('tel:')?'phone':href.startsWith('https://wa.me/')?'chat':
        /^(?:get (?:a |a technical )?quote|request a quote|ask an engineer|talk to .+|contact (?:us|our .+|semco .+)|enquire now|get in touch|discuss your project|request callback|send your requirement)$/i.test(text)?'arrow':null
      if(!kind)return original
      const label=text.replace(/^Or WhatsApp/,'WhatsApp').replace(/^Get a quote$/i,'Get a Quote')
      const link=h(Button,{label,href,icon:icon(kind),size:'lg',target:kind==='chat'?'_blank':undefined,rel:kind==='chat'?'noopener noreferrer':undefined})
      return '<span class="contact-action '+kind+'">'+render(link)+'</span>'
    })
    .replace(/<p>(<span class="contact-action [^\n]*?)<\/p>/g,'<p class="contact-row">$1</p>')
}
