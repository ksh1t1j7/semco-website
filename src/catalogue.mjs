// Each page is a class. Learn a sparse TF-IDF centroid from its labelled
// examples, then use cosine similarity as a prior when ranking buyer FAQs.
const stop=new Set('a an about and are at be can could do does for from give hello help hi how i in is it know like me my of on or please semco show tell the their there this to want what where which with would you your find looking need take us open page go more have get navigate provide manufacture make supply offer sell explain details information some available has its also'.split(' '))
export function terms(text){
  return [...new Set((text.toLowerCase().replaceAll('vapor','vapour').replaceAll('evapour','evapor')
    .replace(/\bmechanical vapour recompression\b/g,'mvr').replace(/\bmultiple effect/g,'multi effect')
    .replace(/\bcapacit(y|ies)\b/g,'capacity').replace(/\b(evaporater|evaprator)s?\b/g,'evaporator')
    .match(/[a-z0-9]+/g)||[]).filter(t=>!stop.has(t)).map(t=>t.length>3?t.replace(/([^s])s$/,'$1'):t))]
}
export function train(pages){
  const df=new Map()
  for(const p of pages){
    const counts=new Map()
    function learn(text,n){
      for(const t of terms(text)) counts.set(t,(counts.get(t)||0)+n)
    }
    learn(p.title,12)
    learn(p.answer||'',3)
    for(const [q,a] of p.faq){learn(q,3);learn(a,1)}
    for(const [k,v] of p.specs){learn(k,2);learn(v,1)}
    for(const t of counts.keys())df.set(t,(df.get(t)||0)+1)
    p.vector=counts
  }
  for(const p of pages){
    const weights=[...p.vector].map(([t,n])=>[t,Math.sqrt(n)*Math.log(1+pages.length/df.get(t))])
      .sort((a,b)=>b[1]-a[1]).slice(0,48)
    const norm=Math.hypot(...weights.map(([,v])=>v))
    p.vector=Object.fromEntries(weights.map(([t,v])=>[t,Math.round(1000*v/norm)]))
  }
}
export function predict(page,query){
  return query.reduce((sum,t)=>sum+(Object.hasOwn(page.vector,t)?page.vector[t]:0),0)/(1000*Math.sqrt(query.length||1))
}

export function createAssistant(fetchKnowledge,pathname=''){
  const tokens=terms
  let data,context
  const engineer=['WhatsApp an engineer','https://wa.me/919684011611']
  const contact=['Contact SEMCO','index.html#/contact']
  const quote=['Get a quote','https://semcogroups.com/contact?subject=Get%20a%20Quote']
  const equipment=['Browse equipment','index.html#/equipment']
  const resources=['Browse resources','directory.html']
  // Fit inverse document frequencies to actual page titles and buyer questions.
  function index({pages,company}){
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
    context=pages.find(p=>pathname.endsWith('/'+p.href))
    return text=>{
      const query=tokens(text),length=norm(query)
      const locationLink=['View locations','locations.html']
      if(/\b(hours|timings?|open today|working days|sunday|saturday|when.*open)\b/i.test(text))
        return [company.hours,contact]
      if(/\b(factory|factories|located|locations?|address|based|offices?|talawade|indapur|solapur|ravet)\b/i.test(text)){
        const sites=company.locations.filter(l=>query.some(t=>['talawade','indapur','solapur','ravet'].includes(t)&&l.address.toLowerCase().includes(t)))
        if(!sites.length && /office|address/i.test(text))sites.push(company.locations[0])
        return [sites.length?sites.map(l=>l.name+'\n'+l.address).join('\n\n'):'Our head office is in Ravet, Pune. We have four manufacturing units in Talawade, Indapur and Solapur.',locationLink,contact]
      }
      const products=pages.filter(p=>['Equipment','Technologies'].includes(p.category))
      const links=p=>[p.title,p.href]
      const named=products.filter(p=>(p.title==="Chemical reactors" && query.includes("reactor") && !query.some(t=>["esterification","ethoxylation","chlorination","quaternization"].includes(t))) || tokens(p.title).every(t=>query.includes(t)) ||
        tokens(p.title).some(t=>['mee','mvr','zld','atfd','atfe','rvpd','anfd','spdu','cip'].includes(t)&&query.includes(t)))
      if(named.length===2 && /\b(compare|vs|versus|difference|or|between)\b/i.test(text)){
        context=null
        return [named.map(p=>p.title+'\n'+p.answer).join('\n\n'),...named.map(links),engineer]
      }
      if(named.length===1)context=named[0]
      // A complete buyer question is more specific than a matching spec label.
      const exact=rows.filter(row=>row.faq && row.words.length===query.length && query.length>0 && query.every(t=>row.words.includes(t)))
      const hit=exact.find(row=>row.page===context) || (exact.length===1 && exact[0])
      if(hit){
        context=hit.page
        const extra=context.specs.filter(([key])=>tokens(key).every(w=>query.includes(w)))
        return [[hit.answer,...extra.map(([key,value])=>key+' · '+value)].join('\n'),links(context),engineer]
      }
      if(query.length===1 && ['dryer','evaporator','pump','column','panel','tank','exchanger'].includes(query[0])){
        const options=products.filter(p=>tokens(p.title).includes(query[0]))
        if(options.length>1)return ['Which type are you interested in?',...options.map(links)]
      }
      const specQuery=/\b(specs?|specifications?|size|capacity|volume|materials?|pressure|heating|temperature)\b/i.test(text)
      if(specQuery){
        // A property such as "pressure" is not a change of product to "pressure vessels".
        const subject=query.filter(w=>!['spec','specification','size','capacity','volume','material','pressure','heating','temperature','rating','working','maximum','max','handle','its','their','range','those','that','they','them','these'].includes(w))
        const products=pages.filter(p=>p.specs.length)
        const mentioned=products.filter(p=>tokens(p.title).some(w=>subject.includes(w)))
        const topic=(named.length===1 && named[0].specs.length ? named[0] : null) || mentioned.find(p=>tokens(p.title).every(w=>query.includes(w))) ||
          (mentioned.length===1 ? mentioned[0] : null) ||
          (context?.specs.length && (!subject.length || mentioned.includes(context)) ? context : null)
        if(topic){
          context=topic
          return [topic.title+'\n'+topic.specs.map(([name,value])=>name+' · '+value).join('\n'),[topic.title,topic.href],engineer]
        }
        if(!subject.length || mentioned.length>1)
          return ['Which equipment do you mean? Please include the product name so I can check its specifications.',equipment,engineer]
      }
      if(context && named.length===0 && query.length<=3 && /\b(steam|power|cooling|effects|recovery|rating|water recovered)\b/i.test(text)){
        const fields=context.specs.filter(([key])=>tokens(key).some(t=>query.includes(t)))
        if(fields.length)return [context.title+'\n'+fields.map(([key,v])=>key+' · '+v).join('\n'),links(context),engineer]
      }
      if(named.length===1 && query.every(w=>tokens(context.title).includes(w)))
        return [context.answer,links(context),engineer]
      const prior=new Map(pages.map(p=>[p,predict(p,query)]))
      let best,score=0
      for(const row of rows){
        const matched=query.filter(w=>row.words.includes(w))
        if(!matched.length || row.faq && matched.length<2 && row.page!==context)continue
        const similarity=norm(matched)**2/(length*row.norm)
        const product=['Equipment','Technologies'].includes(row.page.category)
        const rank=(similarity+.32*prior.get(row.page))*(row.page===context?1.18:1)*(product?1.15:1)
        if(rank>score){best=row;score=rank}
      }
      if(!best || score<.42)return
      if(best.faq && best.page!==context && query.length>2 && best.words.filter(t=>query.includes(t)).length<2)return
      context=best.page
      return [best.answer||'You can find details on this page.',[best.page.title,best.page.href],engineer]
    }
  }
  function load(){
    return data??=fetchKnowledge().then(index).catch(()=>{data=null;return null})
  }
  async function reply(q){
    if(/\b(cost|price|pricing|quote|quotation|budget|estimate|buy|purchase)\b/i.test(q))
      return ['For a project quote, share the product, required capacity and site location with the engineering team.',quote,engineer]
    if(/\b(contact|phone|call|whatsapp|e-?mail|speak|talk|reach|human)\b/i.test(q))
      return ['Call +91 96840 11611 or email enquiry@semcogroups.com. You can also message the team directly.',contact,engineer]
    if(/\b(shortlist|saved items)\b/i.test(q))return ['Open Shortlist beside the filters in the equipment catalogue to review saved items and request a quote.', ['Open shortlist','index.html?shortlist#/equipment']]
    if(/\b(what is semco|what do you offer|what does semco do|what do you do|what do you manufacture|what do you supply|what can you build)\b/i.test(q))
      return ['SEMCO designs, fabricates and commissions turnkey process plants. We also supply individual process equipment, vacuum systems and pre-engineered steel buildings.',equipment,['Vacuum pumps','vacuum.html'],['PEB projects','projects.html']]
    if(/\b(who are you|who is semco|certifications?|iso|experience|founded)\b/i.test(q)||/^about( semco)?$/i.test(q))
      return ['SEMCO has delivered industrial engineering projects since 2008 and holds ISO 9001:2015 and ISO 45001:2018 certifications.',['About SEMCO','index.html#/about']]
    if(/^(resources?|articles?|tools?|downloads?|calculators?)\b/i.test(q))return ['Find technical articles, sizing tools, questionnaires and downloads in our resources directory.',resources]
    if(/^(home|homepage|main page)$/i.test(q))return ['Return to the SEMCO homepage.', ['Home','index.html#/']]
    if(/\b(3d|diagram|platform|walkthrough)\b/i.test(q))
      return ['Explore the process line or inspect the interactive sample plant.', ['Process platform','index.html#/platform'],['Sample plant','process-diagram.html'],['3D plant','plant.html']]
    if(/^(process )?(industries|technologies)$/i.test(q))return ['Explore SEMCO’s three divisions and process technologies.', ['Industries','index.html#/industries']]
    if(/^(hi|hello|hey|help)[!. ]*$/i.test(q))return ['Hello! Which process or equipment do you have in mind?',equipment,resources]
    if(/^(find |show (me )?|browse |what )?(process )?(equipment|products?|catalogue|catalog|services)( do you (offer|make|supply))?[?. ]*$/i.test(q))
      return ['Compare 37 equipment lines, including reactors, dryers, evaporators and heat exchangers.',equipment,['Process technologies','index.html#/industries']]
    if(/\b(peb|vacuum pumps?)\b/i.test(q))context=null
    if(/\bpeb\b|steel buildings?/i.test(q)&&tokens(q).length<=4)return ['SEMCO designs, fabricates and installs pre-engineered steel buildings. Explore completed projects by sector.',['PEB projects','projects.html'],engineer]
    if(/vacuum pumps?/i.test(q)&&tokens(q).length<=4)return ['SEMCO offers dry screw, rotary vane, twin lobe booster and liquid ring vacuum systems.',['Vacuum pumps','vacuum.html'],engineer]
    const match=await load()
    if(!match)return ['I couldn’t load the catalogue. Check your connection or contact our team.',contact,engineer]
    return match?.(q)||['I couldn’t confirm that from the catalogue. Try a product name or ask an engineer.',resources,engineer]
  }
  return {reply,load,reset(){context=null}}
}
