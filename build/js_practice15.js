/* ===================== 실전 연습장 (15 카메라 앵글 편) ===================== */
function practice(){var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'set');
  setStage();guessShot();workshop();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}

/* 촬영 세트장: 목표 컷에 맞게 카메라 값을 정한다 */
var SETT={power:['위압감 있는 풀샷(모아)','moa',function(v,m){return [['위아래 −10° ~ −25°',v.pitch<=-10&&v.pitch>=-25],['샷이 풀샷',m.shot==='풀샷'],['턱 ÷ 이마 1.3배 이하',m.chinOverFore<=1.3]];}],
 friendly:['친근한 3/4 미디엄 샷(하루)','haru',function(v,m){var a=Math.abs(v.yaw);return [['옆 회전 30° ~ 60°',a>=30&&a<=60],['위아래 −5° ~ +15°',v.pitch>=-5&&v.pitch<=15],['샷이 미디엄 샷',m.shot==='미디엄 샷']];}],
 profile:['옆선이 또렷한 컷(시아)','sia',function(v,m){var a=Math.abs(v.yaw);return [['옆 회전 80° ~ 100°',a>=80&&a<=100],['위아래 −10° ~ +10°',Math.abs(v.pitch)<=10],['샷이 풀샷 또는 니샷',m.shot==='풀샷'||m.shot==='니샷']];}],
 space:['공간을 보여 주는 롱샷(작화선생)','teacher',function(v,m){return [['샷이 롱샷',m.shot==='롱샷'],['위아래 0° ~ +25°',v.pitch>=0&&v.pitch<=25],['옆 회전 60° 이하',Math.abs(v.yaw)<=60]];}]};
function setStage(){var S=document.getElementById('set');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tk=q('target').value,T=SETT[tk];var v={yaw:+q('yaw').value,pitch:+q('pitch').value,dist:+q('dist').value};
    var s=sv(S,'.g1',420,330,'카메라 화면');var m=rig(s,{yaw:v.yaw,pitch:v.pitch,dist:v.dist,fov:40,th:clamp(1.5-(v.dist-0.6)*0.25,0.85,1.5),x0:10,y0:10,W:400,H:310,mark:T[1]});
    var it=T[2](v,m);var all=it.every(function(x){return x[1];});if(all&&touched)hit[tk]=1;board(S.querySelector('.board'),it.map(function(x){return [x[0],x[1]?'맞음':'아직',x[1]];}));
    var s2=sv(S,'.g2',330,330,'카메라 지도');camMap(s2,165,100,80,v);pitchMap(s2,165,290,90,v);
    var M=[!!hit.power,!!hit.friendly,Object.keys(hit).length===4];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['fruitfly','e09','감독 초파리','목표: '+T[0]+'. 맞은 항목 '+it.filter(function(x){return x[1];}).length+' / 3.'],['doctor','e10','촬영기사 박사','지금 '+m.shot+' · 옆 '+v.yaw+'° · 위아래 '+v.pitch+'° · '+f2(v.dist,1)+'m.'],['x2','e16','스텝 X2',all?'슬레이트에 적었어요! 다음 목표로.':'옆 → 위아래 → 거리 순서로 맞춰 보세요.']]);}
  wire(S,upd);upd();}

/* 샷 감별대: 카메라 화면을 보고 샷 이름 맞히기 */
var GS={front:['정면 풀샷',{yaw:0,pitch:0,dist:3.4}],tq:['3/4 미디엄 샷',{yaw:45,pitch:0,dist:1.5,th:1.25}],side:['옆(90°) 풀샷',{yaw:90,pitch:0,dist:3.4}],back:['뒤 3/4',{yaw:150,pitch:0,dist:3.2}],
 low:['로우 앵글',{yaw:20,pitch:-30,dist:2.6}],high:['하이 앵글',{yaw:20,pitch:40,dist:3}],close:['클로즈업',{yaw:15,pitch:0,dist:0.8,th:1.48,fov:30}],long:['롱샷',{yaw:20,pitch:5,dist:9}],dutch:['더치 앵글',{yaw:20,pitch:0,dist:3,roll:25}]};
var GSK=Object.keys(GS);
function guessShot(){var S=document.getElementById('guess');if(!S)return;var r=rng(Date.now()%9973+5);var cur=null,streak=0,seen={},wrong=0,right=0,touched=false;
  var box=S.querySelector('.gopts');box.innerHTML='<div class="opts erow">'+GSK.map(function(e){return '<button type="button" data-e="'+e+'">'+GS[e][0]+'</button>';}).join('')+'</div>';
  function next(){var k;do{k=GSK[Math.floor(r()*GSK.length)];}while(k===cur);cur=k;box.querySelectorAll('button').forEach(function(b){b.classList.remove('ok','no');});draw();}
  function draw(){var s=sv(S,'.g1',420,330,'맞힐 샷');var c=GS[cur][1];rig(s,Object.assign({fov:40,th:0.95,x0:10,y0:10,W:400,H:310,mark:['haru','sia','moa','teacher'][Math.floor(r()*4)]},c));S.querySelector('.g1').setAttribute('data-ans',cur);upd();}
  box.querySelectorAll('[data-e]').forEach(function(b){b.addEventListener('click',function(){touched=true;var ok=b.dataset.e===cur;if(ok){streak++;right++;seen[cur]=1;b.classList.add('ok');}else{streak=0;wrong++;b.classList.add('no');}upd('정답: '+GS[cur][0]);if(ok)setTimeout(next,600);});});
  function upd(said){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['연속 정답',streak,streak>=3],['맞힌 종류',n+' / 9',n>=6],['맞힘',right,right>=5],['틀림',wrong,wrong===0]]);
    var M=[streak>=3,n>=6,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s2=sv(S,'.g2',330,200,'맞힌 샷');GSK.forEach(function(e,i){var x=8+(i%3)*106,y=10+Math.floor(i/3)*62;var ok=seen[e];el('rect',{x:x,y:y,width:100,height:54,rx:7,fill:ok?'#e8f6ec':'#f2f4f7',stroke:ok?C.green:'#d5dbe2'},s2);wtxt(s2,x+6,y+22,GS[e][0],10,15,{size:11.5,fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','촬영기사 박사',said||'인물의 크기 → 지평선 → 얼굴 방향 → 화면 기울기 순서로 보세요.'],['jupanbot','e16','촬영기사 주판봇','이름은 외웠는데… 화면으로 보니 헷갈려요!'],['x3','e04','스텝 X3','지평선이 발 아래면 로우, 머리 위면 하이예요.']]);}
  next();}

/* 샷 문장 공방 */
var WK=['yaw','pitch','shot','gaze','light','expr','age'],WN={yaw:'① 옆 회전',pitch:'② 위아래',shot:'③ 샷(거리)',gaze:'④ 시선',light:'⑤ 빛',expr:'⑥ 표정',age:'인물·나이'};
var WS={yaw:[['','(고르기)'],['0','정면 0°'],['45','3/4 45°'],['90','옆 90°']],pitch:[['','(고르기)'],['0','눈높이 0°'],['-15','로우 −15°'],['30','하이 +30°'],['-70','바닥 −70°']],
 shot:[['','(고르기)'],['cu','클로즈업 0.8m'],['ms','미디엄 1.5m'],['fs','풀샷 3m'],['ls','롱샷 8m']],gaze:[['','(고르기)'],['at','카메라를 봄'],['away','비켜 봄(여백 쪽)']],
 light:[['','(고르기)'],['day','5500K · 1:1.5'],['eve','3200K · 1:2'],['drama','5500K · 1:4']],expr:[['','(고르기)'],['s10','미소 10%'],['s15','미소 15%'],['s70','미소 70%'],['none','smile']],age:[['','(고르기)'],['adult','20대 성인, 교복풍은 preppy look'],['student','학생, school uniform']]};
var WT={yaw:{'0':'front view (yaw 0°)','45':'three-quarter view (yaw 45°)','90':'side profile (yaw 90°)'},pitch:{'0':'eye level','-15':'low angle 15° below eye level','30':'high angle 30°','-70':'from the floor 70° below'},
 shot:{cu:'close-up, 0.8 m',ms:'medium shot from head to waist, 1.5 m',fs:'full body head to toe, 3 m',ls:'long shot, she fills a third of the frame, 8 m'},gaze:{at:'looking straight into the camera',away:'looking toward the open side of the frame'},
 light:{day:'5500K, key-to-fill 1:1.5',eve:'3200K warm, key-to-fill 1:2',drama:'5500K, key-to-fill 1:4'},expr:{s10:'gentle smile 10%',s15:'smile 15%',s70:'big laugh 70%',none:'smile'},age:{adult:'adult woman in her twenties, preppy look as adult fashion',student:'student in a school uniform'}};
var WG={ad:['피팅몰 대표 컷(모아, 교복풍 블레이저)',{yaw:['45'],pitch:['0'],shot:['fs','ms'],gaze:['at'],light:['day'],expr:['s10','s15'],age:['adult']}],memo:['회상하는 컷(시아, 니트)',{yaw:['45','90'],pitch:['0'],shot:['ms'],gaze:['away'],light:['eve'],expr:['s10'],age:['adult']}]};
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false,done={};var box=S.querySelector('.ow');
  box.innerHTML=WK.map(function(k){return '<label>'+WN[k]+' <select name="'+k+'">'+WS[k].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select></label>';}).join('');
  function upd(e){if(e)touched=true;var g=S.querySelector('[name=goal]').value,G=WG[g];var v={};WK.forEach(function(k){v[k]=S.querySelector('[name='+k+']').value;});
    var rows=WK.map(function(k){var ok=!!v[k]&&G[1][k].indexOf(v[k])>=0;return [WN[k],!v[k]?'비어 있음':ok?'맞음':'목표와 다름',ok];});var warn=[];
    if(v.pitch==='-70')warn.push('바닥 −70°: 허용 범위를 넘어 얼굴이 무너짐');if(v.shot==='cu'&&v.light==='drama')warn.push('클로즈업 + 1:4: 얼굴이 얼룩짐');if(v.age==='student')warn.push('school uniform: 설정보다 어려 보임');if(v.expr==='none')warn.push('smile만: 세기가 없음');
    board(S.querySelector('.board'),rows);var n=rows.filter(function(r){return r[2];}).length;var all=n===7&&!warn.length;if(all&&touched)done[g]=1;
    var pre=S.querySelector('.g1 pre');if(pre)pre.textContent=(g==='ad'?'Moa':'Sia')+' (fixed look as attached). '+WK.filter(function(k){return v[k];}).map(function(k){return WT[k][v[k]];}).join('; ')+'. No logos, no text.';
    var s2=sv(S,'.g2',330,300,'미리보기');var shotD={cu:0.8,ms:1.5,fs:3.2,ls:8}[v.shot]||3;rig(s2,{yaw:+(v.yaw||0),pitch:+(v.pitch||0),dist:shotD,fov:40,th:v.shot==='cu'?1.48:v.shot==='ms'?1.25:0.95,x0:10,y0:10,W:310,H:280,mark:g==='ad'?'moa':'sia'});
    var M=[n===7&&!warn.length,!!done.ad,!!done.memo];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['fruitfly','e09','감독 초파리','목표: '+G[0]+'. 점검 '+n+' / 7.'],['doctor','e10','촬영기사 박사',warn.length?'⚠ '+warn.join(' · '):'부딪히는 조각이 없습니다.'],['x2','e16','스텝 X2',all?'이 문장 그대로 샷 시트에 옮겼어요!':'빈 조각과 목표와 다른 조각을 채워 보세요.']]);}
  wire(S,upd);upd();}

/* 진단 데스크 */
var DESK_CA=['① 카메라 값','② 변형 허용 범위','③ 시선','④ 빛','⑤ 고정값'];
var DESK_SYM=[['거리·각도는 맞는데 대표 컷의 인물이 허공을 본다',2],['from below만 넣었더니 다리가 키의 대부분이다',1],['바닥에서 올려다봐 얼굴이 턱 밑만 보인다',1],['school uniform을 넣었더니 20대 설정보다 훨씬 어려 보인다',4],
 ['dutch angle을 넣었더니 바닥이 미끄럼틀처럼 쏟아진다',0],['클로즈업의 얼굴 반이 새까맣고 얼룩진다',3],['3/4 컷에서 모아의 리본이 반대쪽 귀에 있다',4],['고개만 180° 돌려 목이 비틀렸다',0]];
function desk(){var S=document.getElementById('desk');if(!S)return;var r=rng(Date.now()%7919+11);var cur=-1,streak=0,seen={},wrong=0,right=0,touched=false;var opts=S.querySelector('.deskopts');
  opts.innerHTML=DESK_CA.map(function(c,i){return '<button type="button" data-i="'+i+'">'+c+'</button>';}).join('');
  function next(){var k;do{k=Math.floor(r()*DESK_SYM.length);}while(k===cur);cur=k;S.querySelector('.sym').textContent='증상: '+DESK_SYM[k][0];opts.querySelectorAll('button').forEach(function(b){b.classList.remove('ok','no');});upd();}
  opts.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){touched=true;var ok=+b.dataset.i===DESK_SYM[cur][1];if(ok){streak++;right++;seen[cur]=1;b.classList.add('ok');}else{streak=0;wrong++;b.classList.add('no');}upd(ok?'맞아요. '+DESK_CA[DESK_SYM[cur][1]]+'에서 처음 걸립니다.':'다시 보세요. 위에서부터 차례로.');if(ok)setTimeout(next,550);});});
  function upd(said){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['연속 정답',streak,streak>=3],['맞힌 증상',n+' / 8',n>=8],['맞힘',right,right>=5],['틀림',wrong,wrong===0]]);
    var M=[streak>=3,n>=8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','촬영기사 박사',said||'① 카메라 값 → ② 변형 → ③ 시선 → ④ 빛 → ⑤ 고정값 순서로.'],['sia','e13','시아','처음 걸리는 줄 하나만 고르세요.']]);}
  next();}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b)return;var box=b.parentNode;var pre=box.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){b.textContent='복사했습니다';},function(){b.textContent='직접 선택해 복사하세요';});}else b.textContent='직접 선택해 복사하세요';});
