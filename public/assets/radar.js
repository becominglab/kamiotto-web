const axes14=[["会話", "今日あったことを、気負わずに話せていますか。", "どんなときに、最後まで聴いてもらえたと感じますか。", "「今はアドバイスより、少し聴いてほしい」と伝えてみる。"], ["安心感", "気を張らずに、自分の気持ちでいられますか。", "どんな場所や時間なら、ほっとできますか。", "自分が落ち着ける時間を短くても一つ確保する。"], ["感謝", "互いの小さな心遣いに気づける余裕がありますか。", "本当は、何に気づいてほしかったですか。", "今日、自分がしてきたことを一つねぎらう。"], ["家事", "暮らしを支える負担を、納得のいく形で分けられていますか。", "準備から片づけまで、どこを一緒に担ってほしいですか。", "食事の支度のうち、一つだけ分けたい作業を書き出す。"], ["お金", "お金のことを、安心して話せていますか。", "どんなことに、安心してお金を使いたいですか。", "金額を決める前に、大切にしたい使い道を一つ考える。"], ["仕事", "お互いの仕事や挑戦を応援できていますか。", "家の中でも外でも、今の自分のどんな頑張りを知ってほしいですか。", "今週できたことを自分のために一行だけ残す。"], ["家族", "大切にしたい人と、望む時間を過ごせていますか。", "いつもの一週間に、どんな時間が増えたらうれしいですか。", "一緒に過ごしたい時間を手帳に鉛筆で書いてみる。"], ["未来", "二人のこれからについて、心を開いて話せますか。", "何年か先に振り返ったとき、どんな一日を思い出したいですか。", "一年後、二人で過ごしたい休日の朝を想像する。"]];
(()=>{
const $=id=>document.getElementById(id), axes=axes14, names=axes.map(a=>a[0]), empty=()=>names.map(()=>null)
let values=[empty(),empty()],at=Math.max(0,names.indexOf(decodeURIComponentSafe(location.hash.slice(1)))),focus=-1,started=false,finished=false
function decodeURIComponentSafe(s){try{return decodeURIComponent(s)}catch{return ''}}
const colors=['#a34e24','#176a70']
function chart(c,v,offset=0){
 c.save(); c.translate(360,offset+315)
 const point=(i,r)=>[r*Math.sin(i*Math.PI/4),-r*Math.cos(i*Math.PI/4)]
 function path(arr){c.beginPath();arr.forEach((r,i)=>c.lineTo(...point(i,r)));c.closePath();c.stroke()}
 c.lineWidth=1.6;c.strokeStyle='#d7c6b4'
 for(let r=210;r>0;r-=52.5)path(names.map(()=>r))
 c.textAlign='center'
 names.forEach((n,i)=>{
 c.beginPath();c.moveTo(0,0);c.lineTo(...point(i,210));c.stroke()
 const [x,y]=point(i,268);c.fillStyle='#47362c';c.font='25px sans-serif';c.fillText(n,x,y-4)
 c.font='22px sans-serif';v.forEach((a,j)=>{c.fillStyle=colors[j];c.fillText(a[i]??'—',x+(j?27:-27),y+26)})
 })
 v.forEach((a,j)=>{
 c.strokeStyle=colors[j];c.lineWidth=4;c.setLineDash(j?[10,7]:[])
 c.beginPath();a.forEach((r,i)=>{if(r==null)return;let next=a[(i+1)%8];c.moveTo(...point(i,r*2.1));if(next!=null)c.lineTo(...point(i+1,next*2.1))})
 if(!a.includes(null)){c.fillStyle=colors[j]+'19';c.fill()}c.stroke();c.setLineDash([])
 a.forEach((r,i)=>{if(r==null)return;const [x,y]=point(i,r*2.1);c.fillStyle=colors[j];c.beginPath();c.arc(x,y,j?6:12,0,7);c.fill()})
 })
 c.restore()
}
function paint(){
 const c=$('graph').getContext('2d');c.clearRect(0,0,720,630);chart(c,values)
 $('graph').setAttribute('aria-label',names.map((n,i)=>n+' 今の私 '+(values[0][i]??'未回答')+' 望む未来 '+(values[1][i]??'未回答')).join('、'))
 $('jump').replaceChildren();names.forEach((n,i)=>{const b=document.createElement('button');b.textContent=n+'　'+(values[0][i]??'—')+' / '+(values[1][i]??'—');b.onclick=()=>open(i);b.setAttribute('aria-current',String(at===i&&!$('inputbox').hidden));$('jump').append(b)})
 $('progress15').textContent=values[0].filter((v,i)=>v!==null&&values[1][i]!==null).length+' / 8 項目に二つの数字が入りました。'
 $('saved').hidden=true
 const again=$('again'),ctx=again.getContext('2d')
 ctx.clearRect(0,0,720,630);chart(ctx,values);again.setAttribute('aria-label',$('graph').getAttribute('aria-label'))
}
function open(i,move=true){
 at=i;$('inputbox').hidden=false;$('result').hidden=true
 $('q15').textContent=(i+1)+' / 8　'+names[i];$('ask15').textContent=axes[i][1]
 $('next15').textContent=i===7?'振り返る':'次の問いへ';$('back15').disabled=i===0
 values.forEach((a,j)=>{
 const r=$('r'+j),o=$('o'+j);r.value=a[i]??50;o.textContent=a[i]??'未回答';r.setAttribute('aria-valuetext',o.textContent);r.style.opacity=a[i]==null?.45:1
 function set(v){if(!started&&v!=null){started=true;track('begin')}a[i]=v;r.value=v??50;o.textContent=v??'未回答';r.setAttribute('aria-valuetext',o.textContent);r.style.opacity=v==null?.45:1;paint()}
 r.oninput=r.onclick=()=>set(+r.value);$('clear'+j).onclick=()=>set(null)
 });paint();if(move)$('inputbox').scrollIntoView({block:'start'})
}
function result(){
 $('inputbox').hidden=true;$('result').hidden=false;paint()
 if(!finished&&started&&values.some(a=>a.some(x=>x!=null))){track('finish');finished=true}
 $('result').scrollIntoView({block:'start'})
}
$('next15').onclick=()=>at===7?result():open(at+1)
$('skip16').onclick=()=>{if(at===7)result();else open(at+1)}
$('talk16').onclick=()=>track('resultcta')
$('back15').onclick=()=>open(at-1)
$('finish15').onclick=result
$('reset15').onclick=()=>{if(confirm('この画面の数字とメモをすべて消しますか？')){values=[empty(),empty()];focus=-1;for(const id of ['keep','leave','grow'])$(id).value='';$('area15').value='';$('wish').value=$('step').value='';$('hint15').textContent='';$('saved').removeAttribute('src');$('download').removeAttribute('href');open(0)}}
$('area15').onchange=e=>{focus=names.indexOf(e.target.value);$('hint15').textContent=focus<0?'':axes[focus][2]+'　小さな一歩の例：'+axes[focus][3];paint()}
for(const id of ['wish','step','keep','leave','grow'])$(id).oninput=()=>$('saved').hidden=true
$('save15').onclick=()=>{
 const canvas=document.createElement('canvas');canvas.width=1440;canvas.height=5300;const c=canvas.getContext('2d');c.scale(2,2)
 c.fillStyle='#fffaf3';c.fillRect(0,0,720,2650);c.fillStyle='#633e2d';c.font='40px serif';c.fillText('私のLOVEコンパス',48,83)
 c.font='22px sans-serif';c.fillText(new Date().toLocaleDateString('ja-JP'),510,80);c.fillStyle=colors[0];c.fillText('実線　今の私',145,146);c.fillStyle=colors[1];c.fillText('破線　望む未来',390,146);chart(c,values,160)
 let y=812
 function write(title,text){c.font='24px sans-serif';c.fillStyle=colors[0];c.fillText(title,48,y);y+=43;c.font='27px serif';c.fillStyle='#463732';let l='';for(const t of (text.trim()||'—').replace(/\s+/g,' ')){if(c.measureText(l+t).width>620){c.fillText(l,48,y);y+=38;l=''}l+=t}c.fillText(l,48,y);y+=69}
 write('大切にしたいこと',focus<0?'まだ、探しているところ':names[focus]+'　'+axes[focus][2]);write('本当は、どうしたかった？',$('wish').value);if($('keep').value.trim())write('今のまま、大切にしたいこと',$('keep').value);if($('leave').value.trim())write('そろそろ手放したいこと',$('leave').value);if($('grow').value.trim())write('これから育てたいこと',$('grow').value);write('私が選ぶ、小さな一歩',$('step').value)
 c.font='21px sans-serif';c.fillStyle=colors[1];c.fillText('神夫養成研究所　　kamiotto.jp/compass　　 — は未回答',48,y)
 const out=document.createElement('canvas');out.width=1440;out.height=(y+46)*2;out.getContext('2d').drawImage(canvas,0,0)
 $('saved').src=$('download').href=out.toDataURL();$('saved').hidden=false;track('card');$('saved').scrollIntoView({block:'start'})
}
open(at,false);$('tool15').hidden=false
})()
