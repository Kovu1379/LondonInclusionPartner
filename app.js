const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});
nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
matchMedia('(min-width:1001px)').addEventListener('change',closeMenu);
document.addEventListener('click',event=>{if(!event.target.closest('.site-header'))closeMenu();});
for(const filter of document.querySelectorAll('[data-filter]'))filter.addEventListener('click',()=>{for(const button of document.querySelectorAll('[data-filter]'))button.setAttribute('aria-pressed',String(button===filter));let count=0;for(const article of document.querySelectorAll('[data-category]')){article.hidden=filter.dataset.filter!=='All perspectives'&&article.dataset.category!==filter.dataset.filter;if(!article.hidden)count++;}document.querySelector('#filter-status').textContent=`${count} editorial ${count===1?'draft':'drafts'} shown.`;});
for(const form of document.querySelectorAll('form'))form.addEventListener('submit',event=>event.preventDefault());
