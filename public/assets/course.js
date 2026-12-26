const answers=['少し座って休みたい。「今夜はお皿を洗ってもらえる？」','一緒にいる時間がほしい。「片づけが終わったら、少し隣で話してもいい？」','段取りまで一人で考えるのがつらい。「明日は献立からお願いできる？」','今は、答えを急がなくて大丈夫。夕食のあと、体のどこに力が入っていたか、そっと思い出してみてください。']
const picks=document.querySelectorAll('.picks13 button')
picks.forEach((btn,i)=>{btn.type='button';btn.setAttribute('aria-pressed','false');btn.onclick=()=>{
 picks.forEach(n=>n.setAttribute('aria-pressed',String(n===btn)))
 document.querySelector('.answer13').textContent=answers[i]
}})
const copy=document.querySelector('#copy12')
if(copy)copy.onclick=async()=>{const t=document.querySelector('#copytext');t.select();try{await navigator.clipboard.writeText(t.value);document.querySelector('#copied12').textContent='コピーしました。'}catch{document.querySelector('#copied12').textContent='選択した文をコピーしてください。'}}
function expand(){if(location.hash==='#ask12') document.querySelector('#ask12').open=true}
expand();addEventListener('hashchange',expand)
