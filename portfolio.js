(()=>{
 const menu=document.querySelector('#menu'),pages=document.querySelector('#pages')
 function toggle(open){
  menu.setAttribute('aria-expanded',open)
  pages.classList.toggle('open',open)
  menu.querySelector('span').textContent=open?'−':'+'
 }
 menu.onclick=()=>toggle(!pages.classList.contains('open'))
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pages.classList.contains('open')){toggle(false);menu.focus()}})
 document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
 const copy=document.querySelector('#copy'),email=document.querySelector('.mail a')
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(email.textContent);copy.textContent='Copied!'}
  catch{const r=document.createRange();r.selectNodeContents(email);getSelection().removeAllRanges();getSelection().addRange(r);copy.textContent='Email selected'}
  setTimeout(()=>copy.textContent='Copy email',2400)
 }
 const strip=document.querySelector('#strip')
 if(strip){
  const buttons=[...document.querySelectorAll('[data-step]')]
  function sync(){
   buttons[0].disabled=strip.scrollLeft<=1
   buttons[1].disabled=Math.ceil(strip.scrollLeft+strip.clientWidth)>=strip.scrollWidth-1
  }
  buttons.forEach(b=>b.onclick=()=>strip.scrollBy({left:Number(b.dataset.step)*(strip.children[1].offsetLeft-strip.children[0].offsetLeft)}))
  strip.onscroll=sync
  window.addEventListener('resize',sync)
  sync()
 }
})()
