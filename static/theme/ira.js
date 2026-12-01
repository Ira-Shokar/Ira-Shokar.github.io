/* Assemble the address only on click, so it never appears whole in the page source. */
document.querySelectorAll('.ira-mail').forEach(function(a){
  a.addEventListener('click',function(e){e.preventDefault();window.location.href='mai'+'lto:'+a.dataset.u+'@'+a.dataset.d;});
});

/* Reveal content as it scrolls into view. Content stays visible if this fails. */
(function(){
  if(!('IntersectionObserver' in window)||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var main=document.querySelector('main'); if(!main) return;
  var sel='h2,h3,p,li,article,figure,.publication-item,.project-card';
  var els=[].slice.call(main.querySelectorAll(sel)).filter(function(e){
    if(e.closest('.flow-hero')) return false;
    var a=e.parentElement&&e.parentElement.closest('li,article,.publication-item,.project-card'); return !a;
  });
  if(!els.length) return;
  document.documentElement.classList.add('ira-rv-on');
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('ira-in');io.unobserve(x.target);}});},{threshold:0.08});
  els.forEach(function(e){
    var sib=[].indexOf.call(e.parentElement.children,e);
    e.classList.add('ira-rv'); e.style.setProperty('--d',(Math.min(sib,4)*55)+'ms'); io.observe(e);
  });
  setTimeout(function(){els.forEach(function(e){e.classList.add('ira-in');});},6000);
})();
