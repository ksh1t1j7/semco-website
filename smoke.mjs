import {chromium} from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
try{
  for(const width of [360,390,768,1440]){
    const context=await browser.newContext({viewport:{width,height:850},reducedMotion:'reduce'})
    const page=await context.newPage()
    const errors=[]
    page.on('pageerror',error=>errors.push(error.message))
    page.setDefaultTimeout(8000)
    for(const path of ['index.html#/','index.html#/equipment','vacuum.html','projects.html','privacy.html','terms.html','index.html#/contact']){
      await page.goto('http://127.0.0.1:8794/'+path,{waitUntil:'domcontentloaded'})
      await page.waitForSelector('.help-toggle')
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),width+' '+path)
    }
    await page.fill('#cName','Test')
    await page.fill('#cEmail','test@example.org')
    await page.fill('#cMsg','x'.repeat(2100))
    await page.click('#inlineContactForm button[type=submit]')
    await page.waitForSelector('.draft-status button')
    await page.click('.help-toggle')
    await page.fill('#semco-help input','Vacuum pumps')
    await page.keyboard.press('Enter')
    await page.waitForSelector('.help-answer a[href="vacuum.html"]')
    await page.keyboard.press('Escape')
    const {violations}=await new AxeBuilder({page}).analyze()
    console.log(width,violations.map(v=>v.id))
    assert.deepEqual(violations.filter(v=>v.impact==='critical').map(v=>v.id),[])
    assert.deepEqual(errors,[])
    await context.close()
  }
}finally{await browser.close()}
