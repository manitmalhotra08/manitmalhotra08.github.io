(()=>{
 const id=s=>document.getElementById(s)
 if(location.hash==='#web-projects'){location.replace('web-projects.html');return}
 const form=id('editor'), title=id('pt'), desc=id('pd'), index=id('indexing')
 function render(){
  id('nt').textContent=title.value.length+' characters'
  id('nd').textContent=desc.value.length+' characters'
  id('resultTitle').textContent=title.value.trim()||'Untitled page'
  id('snippet').textContent=desc.value.trim()||'No description supplied. A search engine may choose text from the page.'
  id('eligibility').textContent=index.checked?'Indexable · This page can be considered for search results. Indexing is not guaranteed.':'Noindex · After a crawler reads this directive, the page should stay out of search results.'
  form.parentElement.classList.toggle('excluded',!index.checked)
 }
 form.oninput=render
 form.onreset=()=>requestAnimationFrame(render)
 form.onsubmit=e=>e.preventDefault()
 render()
})()
