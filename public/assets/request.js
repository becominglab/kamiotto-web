document.getElementById('copy16').onclick=async()=>{
 const out=document.getElementById('msg16')
 try{await navigator.clipboard.writeText('はじめてのLOVEコンパス希望');out.textContent='コピーしました。公式LINEを開いて貼り付けてください。'}
 catch{out.textContent='次の文を選択してコピーしてください。はじめてのLOVEコンパス希望'}
}