for (const [id, fields] of Object.entries({
  projectEnquiry: ['name','email','phone','message'],
  inlineContactForm: ['cName','cEmail','cPhone','cMsg'],
  quoteForm: ['qName','qEmail',null,'qNotes','qTopic']
})) {
  const form = document.getElementById(id)
  const status = document.createElement('p')
  status.setAttribute('role','status')
  status.className = 'draft-status'
  form.append(status)
  form.addEventListener('input', () => status.replaceChildren())
  form.addEventListener('submit', event => {
    event.preventDefault()
    const [name,email,phone,message,topic] = fields.map(key =>
      key ? form.elements.namedItem(key).value.trim() : '')
    if (!name) {
      status.textContent = 'Please enter your name.'
      form.elements.namedItem(fields[0]).focus()
      return
    }
    const subject = topic ? 'Quote request — '+topic : 'Project enquiry'
    const body = [subject,'Name: '+name,'Email: '+email,phone && 'Phone: '+phone,message].filter(Boolean).join('\r\n')
    const address = 'enquiry@semcogroups.com'
    const url = 'mailto:'+address+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
    const copy = document.createElement('button')
    copy.type = 'button'
    copy.textContent = 'Copy enquiry'
    copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(body)
        copy.textContent = 'Copied'
      } catch {
        const box = document.createElement('textarea')
        box.readOnly = true
        box.value = body
        box.setAttribute('aria-label','Copy enquiry text')
        copy.replaceWith(box)
        box.select()
      }
    }
    status.replaceChildren(url.length > 1900 ? 'Long enquiry. Copy and email it to ' :
      'Send the draft in your email app. If it didn’t open, copy and email your enquiry to ',address+'. ',copy)
    if (url.length <= 1900) location.href = url
  })
}
