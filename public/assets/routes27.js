/* GA4 events: only allowlisted host names and fixed labels. No form fields. */
(function () {
  const sites = ['becominglab.life','kamiotto.jp','dairyuc.jp','nishikichorunningclub.becominglab.life']
  const host = location.hostname.replace(/^www\./,'')
  if (!sites.includes(host) || window.siteRoutes27) return
  window.siteRoutes27 = true
  const ai = {
    'chatgpt.com':['chatgpt','chat.openai.com','openai','chatgpt.com'],
    'gemini.google.com':['gemini','gemini.google.com','bard.google.com'],
    'perplexity.ai':['perplexity','perplexity.ai'],
    'claude.ai':['claude','claude.ai'],
    'copilot.microsoft.com':['copilot','copilot.microsoft.com','copilot.com']
  }
  function event(name, route, extra) {
    const data = Object.assign({traffic_route:route,transport_type:'beacon',page_location:location.origin+location.pathname},extra)
    window.dataLayer = window.dataLayer || []
    function send(){window.dataLayer.push(arguments)}
    send('event',name,data)
  }
  const utm=(new URLSearchParams(location.search).get('utm_source')||'').trim().toLowerCase().replace(/^www\./,'')
  let ref=''
  try {ref=new URL(document.referrer).hostname.replace(/^www\./,'')}catch{}
  const incoming=utm||ref
  const nav=performance.getEntriesByType('navigation')[0]
  const fresh=!nav||nav.type==='navigate'
  const partner=sites.find(d=>d!==host && (incoming===d || (utm && incoming===d.split('.')[0])))
  const platform=Object.keys(ai).find(key=>ai[key].some(v=>incoming===v||(!utm&&v.includes('.')&&incoming.endsWith('.'+v))))
  if (fresh && partner) event('partner_landing',partner+' > '+host,{partner_source:partner,method:utm?'utm':'referral'})
  if (fresh && platform) event('ai_landing',platform+' > '+host,{ai_source:platform,method:utm?'utm':'referral'})
  function click(e) {
    if(e.type==='auxclick' && e.button!==1)return
    const a=e.target.closest && e.target.closest('a[href]')
    if(!a || !['https:','http:'].includes(a.protocol))return
    const target=a.hostname.replace(/^www\./,'')
    if(sites.includes(target)&&target!==host)event('partner_click',host+' > '+target,{destination:target})
    if(a.pathname.replace(/\/$/,'')==='/contact' && sites.includes(target)){
      const handoff=host==='dairyuc.jp' && target==='becominglab.life'
      event(handoff?'company_form_click':'contact_click',host+' > '+target+' / contact')
    }
  }
  document.addEventListener('click',click,true)
  document.addEventListener('auxclick',click,true)
  if(host==='becominglab.life'){
    const via=location.pathname.replace(/\/$/,'')==='/contact'&&partner==='dairyuc.jp'
    window.addEventListener('bl:contact-success',()=>{
      const company=via && location.pathname.replace(/\/$/,'')==='/contact'
      event('generate_lead',company?'dairyuc.jp > becominglab.life / contact':'becominglab.life / contact')
    })
  }
})()
