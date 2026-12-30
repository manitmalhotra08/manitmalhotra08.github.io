(()=>{
 const q=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s))
 const arts=all('.art'),viewer=q('#viewer'),photo=q('#viewer-img'),filters=all('.filter')
 let brand='all',limit=9
 function filter(){
  let count=0
  for(const a of arts){
   const ok=brand==='all'||a.dataset.brand===brand
   a.hidden=!ok||++count>limit
   const im=a.querySelector('img')
   if(!a.hidden&&!im.src)im.src=im.dataset.src
  }
  q('#gallery-count').textContent=Math.min(limit,count)+' of '+count+' visuals'
  q('#moreArt').hidden=limit>=count
 }
 filters.forEach(f=>f.onclick=()=>{
  filters.forEach(t=>t.setAttribute('aria-pressed',t===f))
  brand=f.dataset.filter; limit=9;filter()
 })
 q('#moreArt').onclick=()=>{const n=limit;limit+=9;filter();arts.filter(x=>!x.hidden)[n]?.focus({preventScroll:true})}
 filter()
 function view(a){
  const im=a.querySelector('img')
  photo.src=im.src||im.dataset.src;photo.alt=a.dataset.name
  q('#viewer-title').textContent=a.dataset.name
  q('#viewer-brand').textContent=a.dataset.desc
  viewer.showModal()
 }
 arts.forEach(a=>a.onclick=()=>view(a))
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 q('.close').onclick=()=>viewer.close()
 const stage=q('.desk'),prints=all('.polaroid')
 let z=2
 for(const card of prints){
  let drag=null,moved=false
  card.onpointerdown=e=>{
   moved=false
   if(e.button||e.pointerType==='touch'||!matchMedia('(min-width:761px)').matches)return
   const bounds=stage.getBoundingClientRect(),r=card.getBoundingClientRect()
   drag={dx:e.clientX,dy:e.clientY,x:parseFloat(card.style.left)||card.offsetLeft,y:parseFloat(card.style.top)||card.offsetTop,bounds,r}
   card.style.zIndex=++z;card.setPointerCapture(e.pointerId)
  }
  card.onpointermove=e=>{
   if(!drag)return
   const {x,y,dx,dy,bounds,r}=drag
   if(!moved&&Math.hypot(e.clientX-dx,e.clientY-dy)<5)return
   moved=true
   const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
   card.style.left=x+clamp(e.clientX-dx,bounds.left-r.left,bounds.right-r.right)+'px'
   card.style.top=y+clamp(e.clientY-dy,bounds.top-r.top,bounds.bottom-r.bottom)+'px'
  }
  card.onlostpointercapture=card.onpointercancel=card.onpointerup=()=>drag=null
  card.onclick=e=>{if(!moved||e.detail===0)view(arts[card.dataset.index]);moved=false}
 }
 function reset(){prints.forEach(p=>p.removeAttribute('style'))}
 q('#tidy').onclick=reset;window.addEventListener('resize',reset)
 const observer=new IntersectionObserver(events=>events.forEach(({target,isIntersecting})=>{
  if(isIntersecting&&!target.poster)target.poster=target.dataset.poster
  if(!isIntersecting)target.pause()
 }),{rootMargin:'300px'})
 const videos=all('.film video')
 videos.forEach(v=>{observer.observe(v);v.onplay=()=>videos.forEach(b=>{if(b!==v)b.pause()})})
})()
