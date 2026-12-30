const $=s=>document.querySelector(s)
const portrait=$('.portrait')
portrait.onclick=()=>{
 const flipped=portrait.getAttribute('aria-pressed')==='true'
 portrait.setAttribute('aria-pressed',!flipped)
 portrait.setAttribute('aria-label',flipped?'Flip Manit’s portrait to read a personal note':$('.reverse').innerText+' Flip back to portrait')
 $('.tip span').textContent=flipped?'flip me!':'flip back'
}
$('.track').innerHTML=$('.track').innerHTML.repeat(3)
for (const control of document.querySelectorAll('.view button')) control.onclick=()=>{
 $('.pieces').classList.toggle('list',control.id==='list')
 for (const b of document.querySelectorAll('.view button')) b.setAttribute('aria-pressed',b===control)
}
const projects=[
 ['DN Designs · Technical SEO','119 pages under review',
 'I crawled 119 existing HTML pages with Screaming Frog and checked the results against Google Search Console. I wanted to know which version of each page Google could index.',
 'The checks','I compared canonical tags with the URLs in the XML sitemap and checked robots.txt. I used URL Inspection to test live pages and reviewed seven types of structured data.',
 'The handover','I prioritised technical fixes for the developers and flagged titles, headings and image descriptions for the content team.'],
 ['3 Sisters Drinks · Google Sites & Netlify','Two ways to find a drink',
 'Someone browsing flavours needs a different page from someone wondering how non-alcoholic beer works. I built a separate site for each.',
 'The catalogue','I organised 27 products across a five-page Google Sites microsite. Visitors can browse the range and follow links to individual products. The catalogue appears in Google search results.',
 'The guide','For the Netlify site, I grouped related questions about non-alcoholic beer and linked the articles together. I verified the site in Search Console and submitted its sitemap. Google has indexed the site.',
 [['3sisters-catalogue','3 Sisters product catalogue','https://sites.google.com/view/3sistersdrinks-india/home'],['3sisters-beer-guide','Non-alcoholic beer guide','https://3sisters-zero-beer-guide.netlify.app/']]],
 ['DN Designs · Netlify & Wix Headless','Branding & Packaging Insights',
 'I built three editorial microsites around the questions businesses ask when choosing a branding or packaging agency.',
 'Organising the articles','I grouped related keywords, wrote page titles and linked location pages to the relevant services. On Wix Headless, that meant organising 62 pages.',
 'Preparing for indexing','I checked canonical tags and crawl settings, then verified all three editorial sites in Search Console. All three are indexed by Google.',
 [['branding-insights','Branding Insights','https://dn-designs-branding-insights.netlify.app/'],['packaging-insights','Packaging Insights','https://dn-designs-packaging-insights.netlify.app/'],['wix-branding-insights','Branding Insights on Wix','https://headless-eqywtivdjie-dndesignsseo3-140d.wix-site-host.com/']]],
 ['CODGIX · E-commerce SEO','279 Shopify listings',
 'I worked through 100 products for Indian Shop House, 79 for The Kouture and 100 for GyftsKart.',
 'What I changed','I wrote product titles and descriptions, edited URL handles and search snippets, and added alt text describing each product image.',
 'Keeping track','I tracked the listings by store and reported completed updates. The GyftsKart batch covered 100 products in ten days.']
]
const dialog=$('dialog')
let current=0
function show(i){
 current=i
 $('#fullcase').href=['technical-seo-case-study.html','microsite-seo-case-study.html','microsite-seo-case-study.html','ecommerce-seo-case-study.html'][i]
 const [kind,title,lead,h,p,h2,p2,links=[]]=projects[i]
 $('#kind').textContent=kind
 $('#title').textContent=title
 $('#story').innerHTML='<p>'+lead+'</p><h3>'+h+'</h3><p>'+p+'</p><h3>'+h2+'</h3><p>'+p2+'</p>'
 $('#gallery').innerHTML=links.map(([file,name,url])=>'<a target="_blank" rel="noopener" href="'+url+'"><img loading="lazy" width="1280" height="879" style="height:auto" src="project-'+file+'.webp" alt="'+name+' homepage">Visit '+name+'</a>').join('')
 if(!dialog.open)dialog.showModal()
 dialog.querySelector('form button').focus({preventScroll:true})
 dialog.scrollTop=0
}
document.querySelectorAll('.project').forEach((b,i)=>b.onclick=()=>show(Number(b.dataset.id)))
$('#next').onclick=()=>show((current+1)%projects.length)
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}

const reel=$('#reel'), film=$('#reel video')
$('#playReel').onclick=()=>{
 reel.showModal()
 film.poster=film.dataset.poster
 film.currentTime=0
 film.play().catch(()=>{})
}
$('#reel .reel-head button').onclick=()=>reel.close()
reel.onclick=e=>{if(e.target===reel)reel.close()}
reel.onclose=()=>film.pause()
reel.querySelectorAll('[data-open]').forEach(btn=>btn.onclick=()=>{
 reel.close()
 show(Number(btn.dataset.open))
})
const toggle=$('#pause')
toggle.onclick=()=>{
 const freeze=toggle.getAttribute('aria-pressed')!=='true'
 toggle.setAttribute('aria-pressed',freeze)
 toggle.setAttribute('aria-label',freeze?'Resume scrolling banner':'Pause scrolling banner')
 toggle.textContent=freeze?'▶':'Ⅱ'
 $('.track').style.animationPlayState=freeze?'paused':''
}
if(matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 const rays=$('.rays')
 portrait.onpointermove=e=>{
  const rect=portrait.getBoundingClientRect()
  rays.style.translate=((e.clientX-rect.left)/rect.width-.5)*12+'px '+((e.clientY-rect.top)/rect.height-.5)*18+'px'
 }
 portrait.onpointerleave=()=>rays.style.translate=''
}
function update(){
 $('#play').textContent=film.ended?'Replay':film.paused?'Play':'Pause'
 $('#sound').textContent=film.muted?'Unmute':'Mute'
}
for(const event of ['play','pause','volumechange','ended'])film.addEventListener(event,update)
$('#play').onclick=()=>film.paused?film.play().catch(update):film.pause()
$('#sound').onclick=()=>film.muted=!film.muted
