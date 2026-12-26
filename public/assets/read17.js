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
})();
(()=>{
const el=id=>document.getElementById(id)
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
