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
function track(stage){
 loveTag('event','love_'+stage+'_'+source,{send_to:gaId,page_location:locationOnly,transport_type:'beacon'})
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
document.addEventListener('click',e=>{
 const host=e.target.closest('a')?.hostname
 if(['becominglab.life','dairyuc.jp'].includes(host))loveTag('event','partner_click',{destination:host,page_location:locationOnly,send_to:gaId})
})
