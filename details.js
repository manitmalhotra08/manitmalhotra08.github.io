(()=>{
 const q=(s,p=document)=>p.querySelector(s),all=(s,p=document)=>Array.from(p.querySelectorAll(s))
 const reduce=matchMedia('(prefers-reduced-motion:reduce)')
 const hint=q('#directive')
 if(hint)hint.onclick=()=>{
  const blocked=hint.getAttribute('aria-pressed')==='false'
  hint.setAttribute('aria-pressed',blocked)
  hint.textContent=blocked?'noindex':'index'
  hint.nextElementSibling.textContent=blocked?'A crawler that reads noindex should exclude this page. Tap again to allow indexing.':'Yes, the tag allows indexing. Google still decides whether to include the page.'
 }
 const reason=q('#reason')
 if(reason){
  reason.onchange=()=>q('#message a').href='mailto:manit831@gmail.com?subject='+encodeURIComponent(reason.value+' — Manit Malhotra')
  reason.onchange()
 }
 const arrow=q('.ink')
 if(!reduce.matches){
  for(const [zone,pen] of [[q('footer'),arrow],[q('.poster'),q('.smile')],...[...all('.page-intro:has(em)')].map(t=>[t,q('em',t)])]){
   if(!pen)continue
   zone.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return
    const r=zone.getBoundingClientRect()
    pen.style.rotate=((e.clientX-r.left)/r.width-.5)*13+'deg'
   },{passive:true})
   zone.onpointerleave=()=>pen.style.rotate=''
   zone.addEventListener('pointerdown',()=>pen.animate([{translate:'0 0'},{translate:'0 -5px'},{translate:'0 0'}],{duration:320}),{passive:true})
  }
 }
 const timeline=q('#passport')
 if(timeline){
  const pages=all('.stamp'),tabs=all('.bookbar button'),controls=q('.booknav')
  let current=0,start
  q('.bookbar .choose').hidden=controls.hidden=false
  function turn(index){
   current=(index+pages.length)%pages.length
   pages.forEach((d,i)=>{
    d.hidden=i!==current
    tabs[i].setAttribute('aria-pressed',i===current)
    if(!d.hidden)d.open=true
   })
   q('span',controls).textContent='Entry 0'+(current+1)+' / 02'
  }
  tabs.forEach((t,i)=>t.onclick=()=>turn(i))
  all('button',controls).forEach((t,i)=>t.onclick=()=>{
   turn(current+(i?1:-1))
   if(timeline.getBoundingClientRect().top<0)q('.bookbar').scrollIntoView({block:'start'})
  })
  timeline.ontouchstart=e=>start=e.touches.length===1?e.touches[0]:null
  timeline.ontouchend=e=>{
   if(!start)return
   const end=e.changedTouches[0],x=start.clientX-end.clientX
   if(Math.abs(x)>60&&Math.abs(x)>2*Math.abs(start.clientY-end.clientY))turn(current+Math.sign(x))
   start=null
  }
  turn(0)
 }
 for(const ex of all('.example:has(.answer)')){
  const choices=q('.choose',ex),answers=all('.answer',ex)
  choices.hidden=false
  answers.forEach((a,i)=>{
   const b=document.createElement('button')
   b.textContent=q('h3',a).textContent
   q('h3',a).hidden=true
   choices.append(b)
   b.onclick=()=>{
    answers.forEach((item,j)=>item.hidden=j!==i)
    all('button',choices).forEach((t,j)=>t.setAttribute('aria-pressed',j===i))
   }
  })
  choices.firstChild.click()
 }
 const tracker=q('.checklist')
 if(tracker){
  const items=all('input',tracker)
  tracker.onchange=()=>q('output',tracker).textContent=items.filter(a=>a.checked).length+' of '+items.length+' steps reviewed'
  q('button',tracker).onclick=()=>{items.forEach(a=>a.checked=false);tracker.onchange()}
  tracker.onchange()
 }
 const compare=q('#compare')
 if(compare){
  compare.onsubmit=e=>e.preventDefault()
  compare.onreset=()=>requestAnimationFrame(compare.oninput)
  compare.oninput=()=>{
   const [c,n,d,m]=all('input',compare).map(a=>a.valueAsNumber)
   let result='Enter whole numbers with at least one impression per period and no more clicks than impressions.'
   if([c,n,d,m].every(x=>Number.isSafeInteger(x)&&x>=0)&&m&&n&&c<=n&&d<=m){
    const diff=d-c,ctr=c/n,next=d/m
    result='CTR '+(100*ctr).toFixed(2)+'% → '+(100*next).toFixed(2)+'%. Clicks '+(diff>0?'+':'')+diff+'. '
    result+=next<ctr?'A smaller share of impressions earned clicks. Check which queries changed and compare the search results.':m<n?'Visibility fell. Check demand and positions for the affected pages.':'CTR and impressions held steady or improved. Check individual pages for changes hidden by the totals.'
   }
   q('output',compare).textContent=result
  }
  compare.oninput()
 }
 const film=q('#tour')
 if(film){
  const cards=all('.screen'),frame=q('.scrollpage',film),big=q('img',film)
  let idx=0
  const zoom=document.createElement('button')
  zoom.id='zoom'
  function setZoom(v){
   frame.classList.toggle('zoomed',v)
   zoom.textContent=v?'Fit':'Zoom'
   zoom.setAttribute('aria-pressed',v)
  }
  zoom.onclick=()=>setZoom(!frame.classList.contains('zoomed'))
  q('.close',film).before(zoom)
  const source=i=>'scroll-'+i+'.webp'
  function display(i){
   idx=(i+cards.length)%cards.length
   const card=cards[idx],name=q('h3',card).textContent
   q('#filmTitle').textContent=(idx+1)+' / 5 · '+name
   big.src=source(idx);big.alt=name+' homepage'
   q('.filmActions a',film).href=q('a',card).href
   setZoom(false);frame.scrollTop=0;frame.scrollLeft=0
   if(!film.open)film.showModal()
   frame.focus({preventScroll:true})
  }
  cards.forEach((card,i)=>{
   const img=q('img',card)
   let active=false
   function move(){
    if(!active)return
    const travel=Math.max(0,img.clientHeight-img.parentElement.clientHeight)
    img.style.transitionDuration=Math.max(2,travel/105)+'s'
    img.style.transform='translateY(-'+travel+'px)'
   }
   const preview=()=>{
    if(reduce.matches)return
    active=true
    if(!img.src.endsWith(source(i))){img.onload=move;img.src=source(i)}
    else move()
   }
   const reset=()=>{active=false;img.style.transitionDuration='';img.style.transform=''}
   card.onpointerenter=e=>{if(e.pointerType==='mouse')preview()}
   card.onpointerleave=reset
   q('a',card).onfocus=preview
   q('a',card).onblur=reset
   q('.tour',card).onclick=()=>display(i)
  })
  q('.close',film).onclick=()=>film.close()
  film.onclick=e=>{if(e.target===film)film.close()}
  all('.filmActions button',film).forEach((b,i)=>b.onclick=()=>display(idx+(i?1:-1)))
  film.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))display(idx+(e.key==='ArrowRight'?1:-1))}
 }
})()
