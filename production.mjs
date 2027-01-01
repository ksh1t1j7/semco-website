import {readFileSync,existsSync} from 'node:fs'
const base='https://ksh1t1j7.github.io/semco-website/'
const images=existsSync('src/images.json')?JSON.parse(readFileSync('src/images.json')):{}
const sitemap=[]
const encode=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
export function decorate(file,html,pages){
  const page=pages.find(p=>p.href===file)
  const home=file==='index.html'
  const url=base+(home?'':file)
  const title=page?.seoTitle||page?.title||html.match(/<title>(.*?)<\/title>/)?.[1]?.replaceAll('&amp;','&')||'SEMCO'
  const description=page?.description|| (home?'SEMCO designs, fabricates and commissions turnkey process plants, vacuum systems and industrial equipment in Pune and Solapur.':title)
  const schema={
    '@context':'https://schema.org',
    '@type':home?'Organization':page?.category==='Articles'?'Article':'WebPage',
    name:home?'SEMCO':title,url,description,
    ...(home?{logo:base+'media/semco-logo.png',telephone:'+919684011611',email:'enquiry@semcogroups.com'}:{}),
    ...(page && ['Equipment','Technologies'].includes(page.category)?
      {mainEntity:{'@type':page.category==='Equipment'?'Product':'Service',name:page.title,description}}:{})
  }
  if((page && page.path!=='/')||home||['directory.html','terms.html'].includes(file))sitemap.push(url)
  const meta=`
  <script defer src="events.js"></script>
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${url}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${encode(title)}">
  <meta property="og:description" content="${encode(description)}">
  <meta property="og:image" content="${base}media/plant-poster.webp">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`
  return html.replace(/<meta name="description" content="[^"]*">/,'')
    .replace('</head>',()=>meta+'<meta name="description" content="'+encode(description)+'"></head>')
    .replace(/(src="|"photo":")(https:\/\/semcogroups\.com\/[^"]+)"/g,(_,prefix,src)=>prefix+(images[src]||src)+'"')
    .replace('src="drafts.js"', 'src="drafts.js?v='+(process.env.GITHUB_SHA?.slice(0,12)||'local')+'"')
    .replace(/(<form id="(?:projectEnquiry|inlineContactForm|quoteForm)"[^>]*>)/g,
      '$1<p class="draft-notice">Your details stay in this browser until you open a draft. <a href="privacy.html">Privacy notice</a></p>')
}
export function finish(write){
  write('robots.txt','User-agent: *\nAllow: /\n')
  write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+sitemap.map(url=>'<url><loc>'+encode(url)+'</loc></url>').join('\n')+'</urlset>')
  write('404.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><base href="${base}"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page not found | SEMCO</title><link rel="stylesheet" href="fonts.css"><link rel="stylesheet" href="type.css"><link rel="stylesheet" href="content.css"></head><body><main class="directory"><img width="160" src="media/semco-logo.png" alt="SEMCO"><h1>Page not found</h1><p>The page may have moved.</p><a href="index.html">Return home →</a><a href="directory.html">Search the catalogue →</a></main></body></html>`)
}
