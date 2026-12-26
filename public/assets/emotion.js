
const menu16=document.querySelector('#open16'),links16=document.querySelector('#mainlinks')
function toggle16(open){menu16.setAttribute('aria-expanded',open);links16.classList.toggle('on16',open)}
menu16.onclick=()=>toggle16(menu16.getAttribute('aria-expanded')==='false')
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links16.classList.contains('on16')){toggle16(false);menu16.focus()}})
document.addEventListener('click',e=>{if(!e.target.closest('#open16'))toggle16(false)})
for(const button of document.querySelectorAll('.select16 button'))button.onclick=()=>{
 for(const other of button.parentElement.children){
 other.setAttribute('aria-pressed',other===button)
 document.getElementById(other.getAttribute('aria-controls')).hidden=other!==button
 }}
