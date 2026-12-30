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
 const collections=[
  ['Coffee packaging',[2,7,8,9,19],'A set of coffee concepts, from a line-up of cans to a close-up pour. Compare the label at shelf distance with the product in use.'],
  ['Calicut branding',[3,17,18,20],'A location-led series for DN Designs. The images move from a city introduction to a launch story and the packaging range.'],
  ['Drinks in context',[30,37,38,39,36],'A surfboard, a bottle and a change of setting. Compare the lifestyle shots with the product line-up to see how the drink reads at different sizes.'],
  ['Aruba & occasions',[33,34,31,32,35,40],'The dinner table puts the drinks next to the food. The pack shots bring the bottles and their labels back into focus.'],
  ['Snacks on the shelf',[16,25,29,4,14],'Compare the different silhouettes of bags and canisters. In a line-up, colour helps separate flavours even when the pack is small.'],
  ['Sculptural décor',[49,56,57,47,42,68],'Product visuals for online listings. Cropping matters here because the face, flowers and outer shape all help a shopper recognise the piece.'],
  ['Skin & wellness',[1,10,11,12,13],'Studio views put the packaging up front. The lifestyle frames show where the product fits into a routine.']
 ]
 let group,pos,start
 function view(a){
  const i=arts.indexOf(a)
  group=collections.find(g=>g[1].includes(i))||[a.dataset.brand+' collection',arts.map((v,j)=>v.dataset.brand===a.dataset.brand?j:-1).filter(j=>j>=0),a.dataset.brand==='CODGIX'?'E-commerce imagery for a home décor catalogue. Look at the outline and finish of each piece across the set.':'Selected visuals for '+a.dataset.brand+'. Use the arrows to browse this collection.']
  show(group[1].indexOf(i))
 }
 function show(n){
  pos=(n+group[1].length)%group[1].length
  const a=arts[group[1][pos]],im=a.querySelector('img')
  photo.src=im.src||im.dataset.src;photo.alt=a.dataset.name
  q('#viewer-title').textContent=a.dataset.name
  q('#viewer-brand').textContent=a.dataset.desc
  q('.artnotes h4').textContent=group[0]
  q('.artnotes p').textContent=group[2]
  q('.artnotes a').href=photo.src
  q('#count').textContent=(pos+1)+' / '+group[1].length
  if(!viewer.open)viewer.showModal()
  viewer.scrollTop=0
 }
 all('.artnotes button').forEach((b,i)=>b.onclick=()=>show(pos+(i?1:-1)))
 viewer.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))show(pos+(e.key==='ArrowRight'?1:-1))}
 photo.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
 photo.ontouchend=e=>{
  if(!start)return
  const t=e.changedTouches[0],dx=start.clientX-t.clientX
  if(Math.abs(dx)>50&&Math.abs(dx)>2*Math.abs(t.clientY-start.clientY))show(pos+Math.sign(dx))
  start=null
 }
 arts.forEach(a=>a.onclick=()=>view(a))
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
 q('.close').onclick=()=>viewer.close()
 const stage=q('.desk'),prints=all('.polaroid')
 let z=2
 q('#arrange').onclick=()=>q('#arrange').setAttribute('aria-pressed',stage.classList.toggle('arranging'))
 for(const card of prints){
  let drag=null,moved=false
  card.ondragstart=()=>false;card.onpointerdown=e=>{
   moved=false
   if(e.button||(e.pointerType==='touch'&&!stage.classList.contains('arranging')))return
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
 q('#tidy').onclick=reset;let w=stage.clientWidth;window.addEventListener('resize',()=>{if(w!==stage.clientWidth){reset();w=stage.clientWidth}})
 const observer=new IntersectionObserver(events=>events.forEach(({target,isIntersecting})=>{
  if(isIntersecting&&!target.poster)target.poster=target.dataset.poster
  if(!isIntersecting)target.pause()
 }),{rootMargin:'300px'})
 const videos=all('.film video')
 videos.forEach(v=>{observer.observe(v);v.onplay=()=>videos.forEach(b=>{if(b!==v)b.pause()})})
})()
