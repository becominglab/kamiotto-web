/* Counts only. Never read chart controls, fragments or notes. */
window.dataLayer=window.dataLayer||[]
function loveTag(){window.dataLayer.push(arguments)}
const gaId='G-MMKX77VX7Z', route=location.pathname.replace(/\/$/,'')
const sources=['dislike','anger','stress','silence','thanks','listen','values','support','harmony','repair']
let source='direct'
if (sources.includes(route.split('/')[2])) source=route.split('/')[2]
else if(document.referrer.startsWith('https://becominglab.life/'))source='lab'
else if(document.referrer.startsWith(location.origin+'/')){
 try{const s=sessionStorage.getItem('love_origin');if([...sources,'lab'].includes(s))source=s}catch{}
}
try{sessionStorage.setItem('love_origin',source)}catch{}
const locationOnly=location.origin+route
loveTag('js',new Date())
loveTag('config',gaId,{send_page_view:false,page_location:locationOnly,allow_google_signals:false,allow_ad_personalization_signals:false})
if(route==='/compass'||route==='/week'){
 const script=document.createElement('script')
 script.src='https://www.googletagmanager.com/gtag/js?id='+gaId
 document.head.append(script)
 if(route==='/compass')loveTag('event','page_view',{page_location:locationOnly,send_to:gaId})
}
const via=route==='/first'&&(document.referrer.split(/[?#]/)[0]===location.origin+'/compass'||new URLSearchParams(location.search).get('from')==='compass')
const articles36=["10nen-tsuzuku-shukan", "after-apology", "after-children", "after-yes", "aite-ga-dou-suruka", "always-agree", "anger", "anniversary-gap", "asking-for-rest", "birthday-wish", "cancelled-plans", "caring-parents", "chugaku-juken-de-kizuita", "different-shifts", "dislike", "dislike-and-stay", "docchi-ga-tadashii", "empty-chair", "family-visit", "fifties-two", "forties-weekend", "friendship-envy", "future-home", "gaman-wa-bitoku-dewa-nai", "hajimete-no-kouza-zenya", "happa-dewa-naku-nekko", "harmony", "hobby-calendar", "homecoming-tension", "in-law-invitation", "itta-noni-yatte-kurenai", "jibun-mo-shiawase-ni", "jibun-wo-semenai-furikaeri", "jikan-dorobo", "jinsei-no-sekkeizu", "jiritsu-no-goal", "kako-no-sentaku", "kamiotto-toha", "listen", "long-message", "money-table", "morning-after", "my-own-life", "my-spending", "new-names", "night-shift", "note-hajimemashita", "one-word-reply", "only-children", "otto-wo-kaenakutemo", "otto-wo-tayoru", "phone-at-table", "quiet-meal", "repair", "retirement-lunch", "saigo-kara-gyakusan", "same-fight", "separate-rooms", "shiawase-na-katei-mo-nido", "shiawase-wa-katei-kara", "shocho-jikoshokai", "shukan-no-iryoku", "silence", "silent-days", "stress", "support", "taisetsu-na-mono-wo-saki-ni", "tarinai-tokoro-bakari", "thanks", "tiny-irritations", "too-tired-to-talk", "unfinished-sentence", "values", "wagamama-onna-toha", "watashi-bakkari", "watashi-mo-tanoshinde-ii", "watashi-wa-koushitai", "weekend-rest", "win-win-ga-kurushii", "work-again", "work-at-home", "yuretemo-modoreru-jiku"]
const key36=route.startsWith('/notes/')?route.split('/')[2]:route==='/first'?new URLSearchParams(location.search).get('from'):''
const code36=articles36.indexOf(key36)
function track(stage){
 loveTag('event','love_'+stage+'_'+source,{article_id:code36>=0?"note_"+(code36+1):"other",send_to:gaId,page_location:locationOnly,transport_type:'beacon'})
}
if(route.startsWith('/notes/'))track('note')
if(route==='/compass')track('view')
if(route==='/first')track(via?'freecheck':'freeother')
if(route==='/families')track('families')
if(route==='/koza')track('course')
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||!a.closest('main'))return
 const step=a.dataset.intent
 if(['reserve','fallback','terms','after','interest'].includes(step))track(step)
 else if(a.origin===location.origin&&a.pathname==='/first')track(route==='/first'?'jump':'tofree')
 if(['lin.ee','line.me'].includes(a.hostname))track(route==='/first'?(via?'linecheck':'lineother'):'inquiry')
})
;/* GA4 events: only allowlisted host names and fixed labels. No form fields. */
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
