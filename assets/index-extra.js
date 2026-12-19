(function(){
  var sc=document.createElement('script'); sc.src='assets/recommend.js'; sc.onload=init; document.head.appendChild(sc);
  function init(){
    var moods=[];
    document.querySelectorAll('#pk-mood button').forEach(function(b){
      b.addEventListener('click',function(){
        var m=b.dataset.m,i=moods.indexOf(m);
        if(i>=0){moods.splice(i,1);b.classList.remove('on');}else{moods.push(m);b.classList.add('on');}
      });
    });
    var seen=[];
    function run(fresh){
      var o={players:+document.getElementById('pk-players').value,time:+document.getElementById('pk-time').value,exp:+document.getElementById('pk-exp').value,moods:moods};
      if(fresh) seen=[];
      var list=window.HPD_GAMES.map(function(g){var r=window.HPD_score(g,o);return r===-1?null:{g:g,s:r.s,why:r.why};}).filter(Boolean);
      list.sort(function(a,b){return b.s-a.s;});
      var pick=list.filter(function(x){return seen.indexOf(x.g.slug)<0;}).slice(0,3);
      if(pick.length<3 && list.length){seen=[];pick=list.slice(0,3);}
      pick.forEach(function(x){seen.push(x.g.slug);});
      var el=document.getElementById('pk-result');
      el.innerHTML=pick.length?pick.map(function(x){return window.HPD_card(x.g,'',x.why);}).join(''):'<p class="empty">조건에 맞는 게임이 없어요. 시간을 늘리거나 인원을 바꿔 보세요.</p>';
    }
    document.getElementById('pk-go').addEventListener('click',function(){run(true);});
    document.getElementById('pk-again').addEventListener('click',function(){run(false);});
  }
})();
