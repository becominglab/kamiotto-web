const copy=document.querySelector('#copy12')
if(copy)copy.onclick=async()=>{const t=document.querySelector('#copytext');t.select();try{await navigator.clipboard.writeText(t.value);document.querySelector('#copied12').textContent='コピーしました。'}catch{document.querySelector('#copied12').textContent='選択した文をコピーしてください。'}}
function expand(){if(location.hash==='#ask12') document.querySelector('#ask12').open=true}
expand();addEventListener('hashchange',expand)
