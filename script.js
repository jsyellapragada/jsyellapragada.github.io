const menu=document.getElementById('menu'), nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}});
const filters=document.querySelectorAll('.filter'), projects=document.querySelectorAll('[data-domain]');
filters.forEach(button=>button.addEventListener('click',()=>{const filter=button.dataset.filter;filters.forEach(b=>{const active=b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});projects.forEach(p=>p.hidden=filter!=='all'&&p.dataset.domain!==filter)}));
const navLinks=[...nav.querySelectorAll('a')];
if('IntersectionObserver' in window){const obs=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){navLinks.forEach(link=>{const current=link.hash==='#'+entry.target.id;link.classList.toggle('selected',current);if(current)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')})}}, {rootMargin:'-20% 0px -65% 0px'});document.querySelectorAll('main section[id]').forEach(el=>obs.observe(el))}
document.getElementById('year').textContent=new Date().getFullYear();
