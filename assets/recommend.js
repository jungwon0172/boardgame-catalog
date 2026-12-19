// 공용 추천 점수: 인원·시간·경험·분위기
window.HPD_score=function(g,o){
  if(o.players && (g.pmin>o.players || g.pmax<o.players)) return -1;
  if(o.time && g.tmin>o.time) return -1;
  var s=10, why=[];
  var dl={'하':0,'중하':1,'중':2,'중상':3,'상':4}[g.diff];
  var want=[1,2,3][o.exp||0];
  s-=Math.abs(dl-want)*2.2;
  if(o.exp===0 && dl>=3) s-=6;
  (o.moods||[]).forEach(function(m){ if(g.m.indexOf(m)>=0){s+=4; why.push(m);} });
  if(o.time && g.tmax<=o.time) s+=1.5;
  if(o.players && g.pmax>=o.players+2) s+=0.5;
  if(g.bgg) s+=0.5;
  return {s:s+Math.random()*1.5, why:why};
};
window.HPD_card=function(g,prefix,why){
  prefix=prefix||'';
  return '<div class="rcard"><a href="'+prefix+'games/'+g.slug+'.html">'+g.ko+'</a>'+
    '<div class="stat-row" style="margin:6px 0;font-size:11px"><span>'+g.players+'</span><span>'+g.time+'</span><span>난이도 '+g.diff+'</span></div>'+
    (why&&why.length?'<div class="why">#'+why.join(' #')+' 분위기가 맞아요</div>':'')+
    '<p>'+g.review+'</p></div>';
};
