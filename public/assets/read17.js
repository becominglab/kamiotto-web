(()=>{
const query=s=>document.querySelector(s),input=query('#filter17')
if(input){
 input.oninput=()=>{
 if(query('.read17 .hubs'))query('.read17 .hubs').hidden=!!input.value.trim();let count=0
 for(const s of document.querySelectorAll('.index17')){
 let any=false
 for(const a of s.querySelectorAll('.shelf a')){
 const str=(a.textContent+s.querySelector('h2').textContent).normalize('NFKC').replaceAll('旦那','夫')
 a.hidden=!input.value.normalize('NFKC').replaceAll('旦那','夫').trim().split(/\s+/).every(x=>str.includes(x))
 if(!a.hidden){count++;any=true}
 }
 s.hidden=!any
 }
 query('#found17').textContent=count?count+'本の読み物':'見つかりませんでした。「夫」「会話」など短い言葉で探せます。'
 }
 input.oninput()
}
const sel=query('#area15'),box=query('#mirror17')
if(box){
 const prompts=['話したかったことを、まず一行だけ。','ほっとする場所や時間を、一つ守るとしたら。','気づいてもらえたらうれしいことは、何ですか。','今日はどこから先を誰かに任せたかったですか。','安心してお金を使えた日のことを思い出せますか。','自分のために、どの時間を空けておきたいですか。','引き受ける前に、相談したいことはありますか。','来年の夕暮れ、どんなふうに過ごしたいですか。']
 function reflect(){
 const i=axes14.findIndex(x=>x[0]===sel.value)
 box.hidden=i<0
 if(i<0)return
 let pair=[0,1].map(x=>Number(document.querySelector('#r'+x)?.value))
 box.textContent=''
 const quote=document.createElement('blockquote');quote.textContent=prompts[i];box.append(quote)
 const more=document.createElement('a');more.href='/notes/'+['silence','repair','thanks','anger','values','stress','listen','harmony'][i];more.textContent='この気持ちに近い読み物を開く';more.target='_blank';more.rel='noopener';box.append(more)
 }
 sel.addEventListener('change',reflect)
 query('#reset15').addEventListener('click',reflect)
}
})();
(()=>{
const el=id=>document.getElementById(id)
document.querySelectorAll('[data-example]').forEach(btn=>btn.onclick=()=>{
 document.querySelectorAll('[data-example]').forEach(b=>{b.setAttribute('aria-pressed',b===btn);el('demo'+b.dataset.example).hidden=b!==btn})
})
if(el('week18')){
 const list=[...document.querySelectorAll('#week18 textarea')],status=t=>el('status18').textContent=t
 el('save18').onclick=()=>{
 const data=list.map(i=>i.value)
 if(!data.some(v=>v.trim()))return status('一日だけでも、残しておきたい言葉を記入してください。')
 const url=URL.createObjectURL(new Blob([data.map((v,i)=>'【'+(i+1)+'日目】\n'+v.replace(/^【([1-7])日目】$/gm,'［$1日目］')).join('\n\n')],{type:'text/plain;charset=utf-8'}))
 const a=document.createElement('a');a.download='私への手紙.txt';a.href=url;a.click();setTimeout(()=>URL.revokeObjectURL(url),20000);status('端末のダウンロード先をご確認ください。')
 }
 el('load18').onclick=()=>el('file18').click()
 el('file18').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value=''
 const vals=f.size<40000?(await f.text()).replace(/\r/g,'').split(/^(?=【[1-7]日目】\n)/m):[]
 if(vals.length!==7||vals.some((v,i)=>!v.startsWith('【'+(i+1)+'日目】\n')))return status('このページで保存した手紙のテキストファイルを選んでください。')
 if(list.some(i=>i.value)&&!confirm('今の記入を読み込んだ内容で置き換えますか？'))return
 list.forEach((t,i)=>{t.value=vals[i].slice(6).trim().slice(0,650);t.closest('details').open=!!t.value});status('手紙を読み込みました。')
 }
 el('wipe18').onclick=()=>{if(confirm('画面の言葉を消しますか？ 端末のファイルは残ります。')){list.forEach(t=>t.value='');status('この画面の言葉を消しました。')}}
}
})();
if(document.querySelector('#copyWork'))document.querySelector('#copyWork').onclick=async()=>{
 const data=[...document.querySelectorAll('.work18 label')].map(e=>e.firstChild.textContent+'\n'+e.querySelector('textarea').value).join('\n\n')
 const hint=document.getElementById('noticeWork')
 try{await navigator.clipboard.writeText(data);hint.textContent='メモをコピーしました。'}catch{let box=document.createElement('textarea');box.readOnly=true;box.value=data;hint.textContent='下の文章を選択してコピーできます。';hint.append(box);box.select()}
}
