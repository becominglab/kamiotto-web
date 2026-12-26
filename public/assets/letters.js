const form27=document.querySelector('#sample27')
if(form27){
 const agree=form27.querySelector('input'),box=form27.querySelector('fieldset'),out=form27.querySelector('output')
 function hide27(){box.disabled=true;box.hidden=true;out.textContent='';for(const el of box.querySelectorAll('select'))el.selectedIndex=0}
 agree.onchange=()=>{if(agree.checked){box.disabled=false;box.hidden=false}else hide27()}
 form27.onreset=hide27
 form27.oninput=()=>out.textContent=''
 form27.onsubmit=e=>{e.preventDefault();if(!agree.checked)return;const [age,axis,a,b,c,d]=[...box.querySelectorAll('select')].map(x=>x.value)
 out.textContent='回答の見本　／　'+age+'\n'+axis+'　今 '+a+'　希望 '+b+'　差 '+(b-a)+'\n会話の時間 '+c+' ／ 自分の時間 '+d+'\nこの画面のみの表示です。回答は送信されません。'}
 window.addEventListener('pagehide',()=>form27.reset())
}
