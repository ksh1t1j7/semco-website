// Local only. Never include URLs, contact details or conversation text.
function record(name){
  window.dispatchEvent(new CustomEvent('semco:event',{detail:{name}}))
}
window.addEventListener('error',()=>record('script_error'))
window.addEventListener('unhandledrejection',()=>record('async_error'))
document.addEventListener('click',event=>{
  const link=event.target.closest?.('a')
  if(link?.href.startsWith('https://wa.me/'))record('whatsapp_click')
  if(link?.protocol==='tel:')record('phone_click')
  if(link?.textContent.match(/get a quote/i))record('quote_click')
  if(event.target.closest?.('.help-toggle[aria-expanded="false"]'))record('chat_open')
},true)
document.addEventListener('submit',event=>{
  if(event.target.closest('#semco-help'))record('chat_question')
  if(event.target.matches('#projectEnquiry,#inlineContactForm,#quoteForm'))record('draft_requested')
})
document.addEventListener('change',event=>{
  if(event.target.matches('input[type="search"]'))record('catalogue_search')
})
