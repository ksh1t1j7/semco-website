import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
import {createAssistant} from './src/catalogue.mjs'
const db=JSON.parse(readFileSync('dist/answers.json'))
const bot=createAssistant(async()=>db)
const examples=[
  ['What is SEMCO?',/turnkey process plants/i],
  ['Where are you located?',/Ravet/],
  ['When are you open?',/09:00/],
  ['Chemical reactors',/Stirred reactors/],
  ['What pressure and volume?',/0.5–30 KL/],
  ['How full can a reactor be?',/70–80%/],
  ['MVR',/compressor/],
  ['What happens in a power cut?',/stops boiling/],
  ['Compare MEE vs MVR',/Multi-effect[\s\S]*MVR evaporator/],
  ['MEE capacity',/500 KLD/],
  ['How many effects?',/2 to 7/],
  ['Vacuum pumps',/liquid ring/],
  ['What capacity?',/Which equipment/],
  ['Where is my shortlist?',/equipment catalogue/],
  ['Do you sell bicycles?',/couldn’t confirm/],
  ['I need a quotation',/engineering team/]
]
for(const [q,expected] of examples){
  const [answer,...links]=await bot.reply(q)
  assert.match(answer,expected,q+' → '+answer)
  for(const [,url] of links)if(!url.startsWith('https:'))assert.ok(existsSync('dist/'+url.split(/[?#]/)[0]),url)
}
for(const file of readdirSync('dist').filter(f=>f.endsWith('.html'))){
  const html=readFileSync('dist/'+file,'utf8')
  assert.ok(html.includes('rel="canonical"'),file)
  assert.ok(!/src="https:\/\/semcogroups\.com\//.test(html),file)
  JSON.parse(html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1])
  if(html.includes('id="siteHeader"')){
    assert.ok(html.includes('data-astryx-theme="neutral"'),file)
    assert.ok(html.includes('href="privacy.html"') && html.includes('href="terms.html"'),file)
  }
  assert.ok(!html.match(/<header id="siteHeader"[\s\S]*?<\/header>/)?.[0].includes('openShortlistBtn'),file)
}
console.log('Assistant conversations and shared headers passed')
