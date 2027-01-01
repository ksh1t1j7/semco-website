import {readFileSync, readdirSync, mkdirSync, existsSync, writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {promisify} from 'node:util'
import {execFile} from 'node:child_process'
const run=promisify(execFile)
const urls=new Set(existsSync('src/images.json')?Object.keys(JSON.parse(readFileSync('src/images.json'))):[])
for(const file of readdirSync('dist').filter(f=>f.endsWith('.html'))){
  const html=readFileSync('dist/'+file,'utf8')
  for(const [,url] of html.matchAll(/(?:src="|"photo":")(https:\/\/semcogroups\.com\/[^"]+\.(?:webp|jpg|svg))"/g))urls.add(url)
}
mkdirSync('src/media/catalogue',{recursive:true})
const pending=[...urls]
const manifest={}
async function worker(){
  while(pending.length){
    const url=pending.pop()
    const path='media/catalogue/'+createHash('sha256').update(url).digest('hex').slice(0,20)+'.'+url.split('.').pop()
    if(!existsSync('src/'+path)){
      try{
        const {stdout}=await run('curl',['-fsS','--max-time','25','--retry','1',new URL(url).href],{encoding:'buffer',maxBuffer:8000000})
        if(!/^(RIFF|\xff\xd8|\s*<svg|<\?xml)/.test(stdout.toString('latin1',0,32)))throw Error('unexpected format')
        if(path.endsWith('.svg') && /<script|onload=|foreignObject/i.test(stdout.toString()))throw Error('active SVG')
        writeFileSync('src/'+path,stdout)
      }catch{console.warn('Unavailable:',url);continue}
    }
    manifest[url]=path
  }
}
await Promise.all(Array.from({length:6},worker))
writeFileSync('src/images.json',JSON.stringify(manifest,Object.keys(manifest).sort(),2))
console.log(Object.keys(manifest).length,'of',urls.size)
