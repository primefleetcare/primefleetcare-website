(function(){
  if(document.querySelector('.mobile-call-bar'))return;
  var c=document.createElement('a');c.className='mobile-call-bar';c.href='tel:0449162476';
  c.setAttribute('aria-label','Call Prime Fleet Care');c.textContent='Call now · 0449 162 476';
  document.body.appendChild(c);
})();
(function(){
  var inner=document.querySelector('.nav-inner'),links=document.querySelectorAll('.nav-links a');
  if(!inner||!links.length||document.getElementById('hamburger'))return;
  var burger=document.createElement('button');
  burger.className='sn-burger';burger.type='button';
  burger.setAttribute('aria-label','Open navigation menu');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-controls','sn-drawer');
  burger.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
  inner.appendChild(burger);
  var overlay=document.createElement('div');overlay.className='sn-overlay';overlay.setAttribute('aria-hidden','true');
  var d=document.createElement('nav');d.className='sn-drawer';d.id='sn-drawer';d.setAttribute('aria-label','Mobile navigation');d.setAttribute('aria-hidden','true');
  var head=document.createElement('div');head.className='sn-head';
  head.innerHTML='<span class="sn-logo">Prime Fleet Care</span>';
  var close=document.createElement('button');close.className='sn-close';close.type='button';close.setAttribute('aria-label','Close navigation menu');close.textContent='×';
  head.appendChild(close);d.appendChild(head);
  links.forEach(function(a){var c=a.cloneNode(true);d.appendChild(c);});
  [['tel:0449162476','0449 162 476'],['mailto:info@primefleetcare.com.au','info@primefleetcare.com.au']].forEach(function(x){var a=document.createElement('a');a.href=x[0];a.textContent=x[1];d.appendChild(a);});
  document.body.appendChild(overlay);document.body.appendChild(d);
  function open(){d.classList.add('open');overlay.classList.add('open');d.setAttribute('aria-hidden','false');burger.setAttribute('aria-expanded','true');document.body.style.overflow='hidden';setTimeout(function(){close.focus();},300);}
  function shut(){d.classList.remove('open');overlay.classList.remove('open');d.setAttribute('aria-hidden','true');burger.setAttribute('aria-expanded','false');document.body.style.overflow='';}
  burger.addEventListener('click',open);close.addEventListener('click',shut);overlay.addEventListener('click',shut);
  d.querySelectorAll('a').forEach(function(a){a.addEventListener('click',shut);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')shut();});
})();
