(function(){
  // 쿠키 동의
  var banner=document.getElementById('cookie-banner');
  function setConsent(v){
    try{localStorage.setItem('hpdConsent',v);}catch(e){}
    if(typeof gtag==='function'){gtag('consent','update',{ad_storage:v,ad_user_data:v,ad_personalization:v,analytics_storage:v});}
    if(banner) banner.classList.remove('show');
  }
  var saved=null; try{saved=localStorage.getItem('hpdConsent');}catch(e){}
  if(banner && !saved) banner.classList.add('show');
  var a=document.getElementById('cookie-accept'), d=document.getElementById('cookie-deny');
  if(a) a.addEventListener('click',function(){setConsent('granted');});
  if(d) d.addEventListener('click',function(){setConsent('denied');});
  document.querySelectorAll('[data-consent-open]').forEach(function(el){
    el.addEventListener('click',function(e){e.preventDefault(); if(banner) banner.classList.add('show');});
  });
  // 내 컬렉션 · 위시리스트 (브라우저에만 저장)
  var KEY='hpdCollection';
  function load(){try{var o=JSON.parse(localStorage.getItem(KEY)||'{}');return {owned:o.owned||[],wish:o.wish||[]};}catch(e){return {owned:[],wish:[]};}}
  function save(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
  window.HPD_COL={load:load,save:save,toggle:function(list,slug){var o=load();var i=o[list].indexOf(slug);if(i>=0)o[list].splice(i,1);else o[list].push(slug);save(o);return i<0;}};
  function paint(){
    var o=load();
    document.querySelectorAll('[data-col]').forEach(function(b){
      var on=o[b.dataset.col].indexOf(b.dataset.slug)>=0;
      b.classList.toggle('on',on);
      if(b.classList.contains('mini-col')){b.textContent=on?'♥':'♡';return;}
      b.textContent=(b.dataset.col==='owned'?(on?'✓ 갖고 있어요':'갖고 있어요'):(on?'♥ 위시리스트':'♡ 위시리스트'));
    });
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('[data-col]'); if(!b) return;
    e.preventDefault(); window.HPD_COL.toggle(b.dataset.col,b.dataset.slug); paint();
  });
  window.HPD_paint=paint; paint();
})();
