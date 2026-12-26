(function(){
const root=document.documentElement,theme=document.querySelector('#theme');
function applyTheme(light){root.dataset.theme=light?'light':'dark';if(theme){theme.textContent=light?'☾':'☼';theme.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme');}}
try{applyTheme(localStorage.getItem('mm-theme')==='light')}catch(e){applyTheme(false)}
if(theme)theme.addEventListener('click',()=>{const light=root.dataset.theme!=='light';applyTheme(light);try{localStorage.setItem('mm-theme',light?'light':'dark')}catch(e){}});
const filters=[...document.querySelectorAll('.filter')],arts=[...document.querySelectorAll('.art')];
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));arts.forEach(a=>a.hidden=btn.dataset.filter!=='all'&&a.dataset.brand!==btn.dataset.filter);const count=document.querySelector('#gallery-count');if(count)count.textContent=arts.filter(a=>!a.hidden).length+' selected visuals'}));
const viewer=document.getElementById('viewer'),viewerImg=document.getElementById('viewer-img');
if(viewer&&viewerImg){arts.forEach(a=>a.addEventListener('click',()=>{viewerImg.src=a.querySelector('img').src;viewerImg.alt=a.dataset.name;document.getElementById('viewer-title').textContent=a.dataset.name;document.getElementById('viewer-brand').textContent=a.dataset.desc;viewer.showModal()}));viewer.querySelector('.close').addEventListener('click',()=>viewer.close());viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()});}
})();