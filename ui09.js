
(function(){
'use strict';
SCREENS.선수.능력치=()=>attributes();
function bootMark(){return '<svg class="u9-boot" viewBox="0 0 24 16" aria-label="도움"><path d="M3 2h7l2 6 9 3v3H2L1 9z" fill="currentColor"/><path d="M4 14v2m5-2v2m7-2v2" stroke="currentColor"/></svg>'}
function ratings9(){
 const all=Array.isArray(data.records?.matches)?data.records.matches:[];
 const recent=all.map((m,i)=>({m,i,r:Number(m.stats?.rating_sum)})).filter(x=>x.m.stats?.rating_sum!=null&&Number.isFinite(x.r)&&x.r>0).slice(-10);
 if(!recent.length)return '<p class="muted">아직 경기 평점 기록이 없습니다.</p>';
 const avg=recent.reduce((n,x)=>n+x.r,0)/recent.length;
 const slots=Array.from({length:10-recent.length},()=>'<div class="u9-slot u9-empty"><span>—</span><div class="u9-track"></div><small>—</small></div>').join('');
 const bars=recent.map(({m,i,r})=>{let g=Math.min(8,Math.max(0,Math.floor(Number(m.stats?.goals)||0))),a=Math.min(8,Math.max(0,Math.floor(Number(m.stats?.assists)||0)));let marks='⚽'.repeat(g)+bootMark().repeat(a);let date=String(m.date||'').slice(5).replace('-','/');return '<button class="u9-slot" onclick="u4MatchDetail('+i+')" title="'+esc(m.opponent||'')+' · '+r.toFixed(1)+'" aria-label="'+esc((m.opponent||'경기')+' 평점 '+r.toFixed(1))+'"><span class="u9-rating">'+r.toFixed(1)+'</span><div class="u9-track"><div class="u9-bar" style="height:'+Math.max(0,Math.min(100,r*10))+'%"><div class="u9-marks">'+marks+'</div></div></div><small>'+esc(date||String(i+1))+'</small></button>'}).join('');
 return '<div class="u9-summary"><span>최근 '+recent.length+'경기 평균 <b>'+avg.toFixed(2)+'</b></span><small>⚽ 골 · '+bootMark()+' 도움</small></div><div class="u9-chart"><div class="u9-gridlines"><span>10</span><span>5</span><span>0</span></div><div class="u9-columns">'+slots+bars+'</div></div>';
}
const oldHome=SCREENS.홈.홈;
SCREENS.홈.홈=()=>{let h=oldHome();return h.replace(/<section class="panel col h-ovr">[\s\S]*?<\/section>/,'<section class="panel col h-ovr u9-recent"><h2 class="u9-title">최근 10경기 평점</h2>'+ratings9()+'</section>')};
window.LEGEND_UI09={version:'9.0',refresh:()=>render()};
})();
