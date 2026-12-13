/* ===================== 실험 패널 (15 카메라 앵글 편) ===================== */
function V(h){var v={};ctl(h).querySelectorAll('input,select').forEach(function(i){v[i.name]=i.type==='checkbox'?i.checked:(i.tagName==='SELECT'?i.value:+i.value);});return v;}
function okRow(s,x,y,t,ok){ktxt(s,x,y,(ok?'✔ ':'✘ ')+t,{size:12.5,fill:ok?C.green:C.red,weight:'bold'});}
function bar(s,x,y,w,lab_,v,mn,mx,good,txt){ktxt(s,x,y-6,lab_,{size:12,fill:C.muted,weight:'bold'});el('rect',{x:x,y:y,width:w,height:12,rx:6,fill:'#e9edf2'},s);
  if(good)el('rect',{x:x+w*(clamp(good[0],mn,mx)-mn)/(mx-mn),y:y,width:w*(clamp(good[1],mn,mx)-clamp(good[0],mn,mx))/(mx-mn),height:12,rx:4,fill:'#d6f0dd'},s);
  var t=clamp((v-mn)/(mx-mn),0,1);el('rect',{x:x,y:y,width:w*t,height:12,rx:6,fill:C.teal,opacity:0.8},s);ktxt(s,x+w+6,y+11,txt,{size:12,fill:C.ink,weight:'bold'});}
function panelOf(h,W,H,draw){function go(){var s=svgOf(h,W,H);bg(s,W,H);var t=draw(s,V(h));out(h).innerHTML=t||'';}allIn(h,go);go();}
function dg(a){return f2(a,0)+'°';}
function partAt(y){return y>1.45?'눈':y>1.3?'턱·어깨':y>1.05?'가슴':y>0.8?'허리':y>0.4?'무릎':'발목';}

/* ---------- 2D 얼굴 (표정 패널 공용) p = {smile, lid, brow, open, wide, gx(시선 −1~1), tilt(위아래: + 내려다봄), mark} */
function face2d(s,cx,cy,r,p){p=p||{};var hair={haru:'#f2a7c3',sia:'#22252d',moa:'#d8c7ad',teacher:'#1f2b4d'}[p.mark]||'#5b6874';var k=clamp((p.tilt||0)/40,-1,1);
  el('ellipse',{cx:cx,cy:cy-r*0.08,rx:r*1.08,ry:r*1.12,fill:hair,stroke:BC.line,'stroke-width':2},s);
  if(p.mark==='haru'){[-1,1].forEach(function(d){el('circle',{cx:cx+d*r*0.55,cy:cy-r*1.05,r:r*0.3,fill:hair,stroke:BC.line,'stroke-width':1.6},s);});}
  el('ellipse',{cx:cx,cy:cy+r*0.06,rx:r*0.9,ry:r*1.0,fill:BC.skin,stroke:BC.line,'stroke-width':2},s);
  el('path',{d:'M'+P2(cx-r*0.9,cy-r*0.25)+' Q'+P2(cx,cy-r*1.1)+' '+P2(cx+r*0.9,cy-r*0.25)+' L'+P2(cx+r*0.9,cy-r*0.55)+' Q'+P2(cx,cy-r*1.25)+' '+P2(cx-r*0.9,cy-r*0.55)+'Z',fill:hair},s);
  if(p.mark==='haru')ln(s,cx,cy-r*0.95,cx,cy-r*0.3,{stroke:'#26306b',w:r*0.1});
  if(p.mark==='moa'){el('path',{d:'M'+P2(cx-r*0.85,cy-r*0.72)+' Q'+P2(cx,cy-r*1.2)+' '+P2(cx+r*0.85,cy-r*0.72),fill:'none',stroke:'#fff','stroke-width':r*0.16},s);el('path',{d:'M'+P2(cx+r*0.95,cy-r*0.3)+' l'+(r*0.3)+','+(-r*0.2)+' l0,'+(r*0.4)+'z M'+P2(cx+r*0.95,cy-r*0.3)+' l'+(-r*0.3)+','+(-r*0.2)+' l0,'+(r*0.4)+'z',fill:'#fff',stroke:BC.line,'stroke-width':1.2},s);}
  if(p.mark==='teacher')ln(s,cx+r*0.98,cy-r*0.1,cx+r*0.8,cy-r*0.65,{stroke:'#e5b52a',w:r*0.09});
  var ey=cy-r*0.05-k*r*0.08,eh=r*0.24*(1+(p.wide||0)/100*0.8)*(1-(p.lid||0)/100*0.7),ex=r*0.38;
  [-1,1].forEach(function(d){var x=cx+d*ex;el('ellipse',{cx:x,cy:ey,rx:r*0.16,ry:Math.max(1.5,eh/2),fill:'#fff',stroke:BC.line,'stroke-width':1.6},s);
    el('circle',{cx:x+(p.gx||0)*r*0.08,cy:ey,r:Math.max(1.2,Math.min(r*0.1,eh/2)),fill:'#2c3550'},s);
    var by=ey-r*0.3-(p.brow||0)/100*r*0.2;var inner=(p.brow||0)<0?(-(p.brow||0))/100*r*0.15:0;
    ln(s,x-d*r*0.2,by+inner*1.2,x+d*r*0.18,by-inner*0.3,{stroke:'#3a3f47',w:r*0.07});});
  var my=cy+r*0.45-k*r*0.08,mw=r*0.3,sm=((p.smile||0)/100+k*0.3*(p.tiltFx===false?0:1))*r*0.22,op=(p.open||0)/100*r*0.3;
  if(op>1){el('path',{d:'M'+P2(cx-mw,my-sm)+' Q'+P2(cx,my+sm+op)+' '+P2(cx+mw,my-sm)+' Q'+P2(cx,my+sm*0.2+op*0.2)+' '+P2(cx-mw,my-sm)+'Z',fill:'#a0505a',stroke:BC.line,'stroke-width':1.4},s);}
  else pth(s,'M'+P2(cx-mw,my-sm)+' Q'+P2(cx,my+sm)+' '+P2(cx+mw,my-sm),{stroke:'#a0505a',w:r*0.06});
  if((p.smile||0)>25)[-1,1].forEach(function(d){el('ellipse',{cx:cx+d*r*0.55,cy:cy+r*0.25,rx:r*0.14,ry:r*0.07,fill:'#f4b3bd',opacity:0.7},s);});}

/* ---------- 목차 ---------- */
P.p0_demo=function(h){panelOf(h,600,320,function(s,v){var o={yaw:v.yaw,pitch:v.pitch,dist:v.dist,fov:40,th:0.95,x0:10,y0:10,W:360,H:300,mark:v.mark};var m=rig(s,o);
  camMap(s,490,90,70,o);pitchMap(s,490,250,80,o);
  return '<b>'+m.shot+'</b> · 화면 속 등신 '+f2(m.app,1)+(m.horizon!=null?' · 지평선은 '+partAt(m.cam.C[1])+' 높이':'')+'. 인물은 움직이지 않았습니다. 바뀐 것은 카메라 값 세 개(옆 '+dg(v.yaw)+', 위아래 '+(v.pitch>0?'+':'')+dg(v.pitch)+', 거리 '+f2(v.dist,1)+'m)뿐입니다.';});};

/* ---------- 1부 ---------- */
var SIX=[['subj','주제','Haru, adult in her twenties, fixed look as attached'],['style','표현','anime illustration, clean lineart, gentle smile 10%'],['comp','구도','full body, front view, eye level, 3.5 m'],['light','조명','soft front light, 5500K, ratio 1:1.5'],['bg','배경','clean seamless white #FFFFFF'],['cons','제약조건','adult proportions, no logos, no text']];
P.p1_six=function(h){panelOf(h,600,300,function(s,v){var n=0;var r=rng(Date.now()%997+7);
  SIX.forEach(function(q,i){var on=v[q[0]];if(on)n++;var x=20+(i%3)*190,y=20+Math.floor(i/3)*80;el('rect',{x:x,y:y,width:176,height:64,rx:10,fill:on?'#e6f4f1':'#fff4e8',stroke:on?C.teal:C.orange,'stroke-width':2,'stroke-dasharray':on?null:'6 4'},s);
    ktxt(s,x+10,y+22,(on?'✔ ':'? ')+q[1],{size:14,fill:on?C.teal:C.orange,weight:'bold'});ktxt(s,x+10,y+44,on?'내가 정함':'도구가 고름(평균값)',{size:12,fill:C.muted});});
  /* 카메라: 구도 조각이 비면 컷마다 다른 자리 */
  var cy=230;ktxt(s,20,cy-24,'카메라 자리 — 컷 세 장',{size:12.5,fill:C.ink,weight:'bold'});
  for(var k=0;k<3;k++){var x=40+k*190;camMap(s,x+50,cy+16,34,v.comp?{yaw:0,dist:3.5}:{yaw:Math.round(r()*300-150),dist:1+r()*5});}
  var miss=SIX.filter(function(q){return !v[q[0]];}).map(function(q){return q[1];});
  var pr=SIX.filter(function(q){return v[q[0]];}).map(function(q){return '['+q[1]+'] '+q[2];}).join(' ');
  return '<b>진단 '+n+' / 6</b>'+(miss.length?' — 빈 조각: '+miss.join(', ')+'. 이 조각은 도구가 평균값으로 채웁니다'+(v.comp?'':' (구도가 비어 카메라 자리가 컷마다 달라졌습니다)')+'.':' — 모든 조각을 내가 정했습니다. 그림이 틀리면 고칠 조각을 바로 찾습니다.')+'<br><span class="hint">'+pr+'</span>';});};

var SYMFIX={busy:'bg',flat:'light',stiff:'comp',off:'cons'};var SYMN={busy:'산만하다',flat:'밋밋하다',stiff:'자세·시선이 어색하다',off:'같은 인물로 안 보인다'};
P.p1_one=function(h){panelOf(h,600,260,function(s,v){var right=SYMFIX[v.sym]===v.fix,n=v.n;var know=right?1/n:0;
  ktxt(s,20,30,'증상: '+SYMN[v.sym],{size:14,fill:C.ink,weight:'bold'});ktxt(s,20,54,'맞는 조각: '+{bg:'배경',light:'조명',comp:'구도',cons:'제약조건(고정값)'}[SYMFIX[v.sym]]+' (원고 7.1.3)',{size:12.5,fill:C.muted});
  for(var i=0;i<5;i++){var on=i<n;el('rect',{x:20+i*70,y:80,width:60,height:40,rx:8,fill:on?(i===0?'#e6f4f1':'#fff4e8'):'#f2f4f7',stroke:on?(i===0?C.teal:C.orange):'#d5dbe2','stroke-width':1.6},s);ktxt(s,50+i*70,105,on?(i===0?'고친 조각':'같이 바꿈'):'그대로',{size:11.5,anchor:'middle',fill:C.ink});}
  bar(s,20,170,300,'좋아졌다면 원인을 가를 수 있는 정도',know,0,1,[0.99,1],right?f2(know*100,0)+'%':'—');
  ktxt(s,20,230,right?(n===1?'✔ 결과의 차이 = 그 조각의 효과':'⚠ 좋아졌지만 원인이 '+n+'개 중 어디인지 모릅니다'):'✘ 증상과 다른 조각을 고쳐 증상이 그대로입니다',{size:13.5,fill:right&&n===1?C.green:C.red,weight:'bold'});
  return right?(n===1?'<b>한 조각만</b> 바꿨으니 좋아진 까닭이 남습니다. 다음 컷에도 이 조각만 쓰면 됩니다.':'<b>'+n+'조각</b>을 함께 바꿔 원인을 가를 확률이 1/'+n+'('+f2(100/n,0)+'%)입니다. 하나만 남기고 다시 해 보세요.'):'<b>증상과 조각이 맞지 않습니다.</b> 산만 → 배경, 밋밋 → 조명, 자세·시선 → 구도, 인물이 달라짐 → 제약조건(고정값).';});};

P.p1_multi=function(h){panelOf(h,600,280,function(s,v){var p=v.ref?0.95:v.p0,n=v.n,all=Math.pow(p,n),a0=Math.pow(v.p0,n),a1=Math.pow(0.95,n);
  var x0=40,y0=30,W=300,H=200;frame(s,x0,y0,W,H,{fill:'#fff',w:1.2,stroke:'#d5dbe2'});
  function curve(pp,col){var d='';for(var k=1;k<=10;k++){var x=x0+(k-1)/9*W,y=y0+H-Math.pow(pp,k)*H;d+=(k===1?'M':'L')+P2(x,y);}pth(s,d,{stroke:col,w:2.4});}
  curve(v.p0,C.orange);curve(0.95,C.teal);var mx=x0+(n-1)/9*W;el('circle',{cx:mx,cy:y0+H-all*H,r:6,fill:v.ref?C.teal:C.orange},s);
  ktxt(s,x0,y0+H+18,'고정값 1개',{size:11});ktxt(s,x0+W,y0+H+18,'10개',{size:11,anchor:'end'});ktxt(s,x0-6,y0+8,'1',{size:11,anchor:'end'});ktxt(s,x0-6,y0+H,'0',{size:11,anchor:'end'});
  ktxt(s,360,50,'주황: 글만 (p = '+f2(v.p0,2)+')',{size:12.5,fill:C.orange,weight:'bold'});ktxt(s,360,72,'청록: 참고 그림 첨부 (p = 0.95)',{size:12.5,fill:C.teal,weight:'bold'});
  bar(s,360,120,160,'지금: 모두 맞을 확률',all,0,1,null,f2(all,2));ktxt(s,360,170,'10컷 중 같은 인물로 보일 컷',{size:12,fill:C.muted,weight:'bold'});
  for(var i=0;i<10;i++){el('rect',{x:360+i*20,y:180,width:16,height:24,rx:3,fill:i<Math.round(all*10)?C.teal:'#e9edf2'},s);}
  return '고정값 '+n+'개: 글만이면 '+f2(v.p0,2)+'^'+n+' = <b>'+f2(a0,2)+'</b>, 참고 그림을 붙이면 0.95^'+n+' = <b>'+f2(a1,2)+'</b>. 고정값이 많을수록 참고 그림의 효과가 커집니다(확률은 예시값).';});};

P.p1_norm=function(h){panelOf(h,600,250,function(s,v){var n=['angle','smile','light','shot'].filter(function(k){return v[k];}).length;
  var ko='학생 캐릭터 귀엽게, 아래에서, 살짝 웃게, 예쁜 빛으로, 적당히';
  var en=(v.age?'Haru, adult woman in her twenties':'Haru, student')+', '+(v.shot?'medium shot, 2 m':'(shot: ?)')+', '+(v.angle?'low angle 15° below eye level':'from below')+', '+(v.smile?'subtle smile 10%':'smile')+', '+(v.light?'5500K, key-to-fill 1:1.5':'beautiful lighting')+', seamless white #FFFFFF, no logos, no text';
  ktxt(s,20,30,'한국어 요청',{size:12.5,fill:C.muted,weight:'bold'});wtxt(s,20,52,ko,46,18,{size:13,fill:C.ink});
  ktxt(s,20,110,'정규화한 영어 지시문',{size:12.5,fill:C.muted,weight:'bold'});wtxt(s,20,132,en,72,17,{size:12,fill:C.navy});
  bar(s,380,40,130,'다시 만들 수 있는 정도',n,0,4,[3.99,4],n+' / 4');
  if(!v.age)ktxt(s,380,90,'⚠ "학생"이 남아 어려 보일 수 있음',{size:12,fill:C.red,weight:'bold'});
  return '숫자로 바꾼 조각 <b>'+n+' / 4</b>. '+(n===4?'다음 주에도 같은 컷을 다시 만들 수 있습니다.':'흐린 말이 남은 자리는 도구와 날마다 다르게 읽힙니다.')+(v.age?'':' 학생이라는 낱말 하나가 나이를 흔듭니다(9부).');});};

/* ---------- 2부 ---------- */
P.p2_yaw=function(h){panelOf(h,600,320,function(s,v){var o=v.head?{yaw:0,pitch:0,dist:3.2,fov:40,th:0.95,x0:10,y0:10,W:360,H:300,mark:'sia',pose:{headTurn:v.yaw}}:{yaw:v.yaw,pitch:0,dist:3.2,fov:40,th:0.95,x0:10,y0:10,W:360,H:300,mark:'sia'};
  rig(s,o);camMap(s,490,100,72,v.head?{yaw:0,dist:3.2}:o);var a=Math.abs(v.yaw);var name=a<15?'정면':a<60?'3/4':a<120?'옆':a<165?'뒤 3/4':'뒤';
  ktxt(s,400,210,v.head?'카메라는 정면(0°)에 그대로':'카메라 옆 회전 '+dg(v.yaw),{size:13,fill:C.navy,weight:'bold'});ktxt(s,400,234,'→ '+(v.head?'고개만 '+dg(v.yaw)+' 돌림':name),{size:13,fill:C.ink,weight:'bold'});
  if(v.head&&a>60)ktxt(s,400,262,'⚠ 목이 꺾여 보임',{size:13,fill:C.red,weight:'bold'});
  return v.head?'<b>고개만 돌리기</b>: 몸은 정면, 얼굴만 '+dg(v.yaw)+'. '+(a>60?'60°를 넘으면 목이 꺾여 어색합니다. 카메라를 돌리세요.':'작은 각도는 괜찮지만, 옷의 옆선은 여전히 안 보입니다.'):'<b>카메라 '+dg(v.yaw)+' → '+name+'</b>. 얼굴·몸·옷이 함께 돌아 보입니다. 시아는 그대로 서 있습니다.';});};

P.p2_width=function(h){panelOf(h,600,300,function(s,v){var c=Math.cos(rad(v.yaw)),wv=v.w*c;
  rig(s,{yaw:v.yaw,pitch:0,dist:0.9,fov:30,th:1.48,x0:10,y0:10,W:260,H:260,mark:'sia',grid:false,horizon:false,head:true});
  var x0=300,y0=40,W=260,H=160;frame(s,x0,y0,W,H,{fill:'#fff',w:1.2,stroke:'#d5dbe2'});var d='';for(var a=0;a<=90;a+=3){d+=(a?'L':'M')+P2(x0+a/90*W,y0+H-Math.cos(rad(a))*H);}pth(s,d,{stroke:C.teal,w:2.4});
  el('circle',{cx:x0+v.yaw/90*W,cy:y0+H-c*H,r:6,fill:C.orange},s);ktxt(s,x0,y0+H+16,'0°',{size:11});ktxt(s,x0+W,y0+H+16,'90°',{size:11,anchor:'end'});ktxt(s,x0+4,y0+14,'cos',{size:11,fill:C.teal,weight:'bold'});
  bar(s,x0,240,200,'보이는 얼굴 폭',wv,0,v.w,null,f2(wv,1)+'cm');
  return '옆 회전 '+dg(v.yaw)+': 보이는 폭 = '+v.w+' × cos '+dg(v.yaw)+' = '+v.w+' × '+f2(c,2)+' = <b>'+f2(wv,1)+'cm</b>. 먼 쪽 눈은 더 좁아 보입니다(얼굴이 둥글어 실제로는 조금 덜 줄어듭니다).';});};

P.p2_profile=function(h){panelOf(h,600,300,function(s,v){var sn=Math.sin(rad(v.yaw));
  rig(s,{yaw:v.yaw,pitch:0,dist:0.9,fov:30,th:1.48,x0:10,y0:10,W:260,H:260,mark:'sia',grid:false,horizon:false,head:true});
  [['코끝 높이',1],['턱선 각도',0.95],['머리 부피(흑발)',0.9]].forEach(function(q,i){bar(s,300,60+i*55,190,q[0],sn*q[1],0,1,[0.7,1],f2(sn*q[1],2));});
  return '옆선 정보 ≈ sin '+dg(v.yaw)+' = <b>'+f2(sn,2)+'</b>. '+(v.yaw>=80?'옆선이 실루엣으로 또렷합니다. 이 컷을 옆모습 기준으로 확정하세요.':v.yaw>=40?'3/4: 옆선의 '+f2(sn*100,0)+'% 정도가 보입니다.':'옆선은 아직 잘 안 보입니다.')+' (sin은 예시 모형)';});};

P.p2_info=function(h){panelOf(h,600,280,function(s,v){var c=Math.cos(rad(v.yaw)),sn=Math.sin(rad(v.yaw)),sum=c+sn;var x0=40,y0=30,W=320,H=200;frame(s,x0,y0,W,H,{fill:'#fff',w:1.2,stroke:'#d5dbe2'});
  function cv(f,col){var d='';for(var a=0;a<=90;a+=3){d+=(a?'L':'M')+P2(x0+a/90*W,y0+H-f(rad(a))/1.5*H);}pth(s,d,{stroke:col,w:2.2});}
  cv(Math.cos,C.blue);cv(Math.sin,C.purple);cv(function(a){return Math.cos(a)+Math.sin(a);},C.orange);
  ln(s,x0+v.yaw/90*W,y0,x0+v.yaw/90*W,y0+H,{stroke:C.ink,w:1.2,dash:'4 3'});ktxt(s,x0,y0+H+16,'0°',{size:11});ktxt(s,x0+W,y0+H+16,'90°',{size:11,anchor:'end'});
  ktxt(s,390,60,'파랑: 앞 정보 cos = '+f2(c,2),{size:12.5,fill:C.blue,weight:'bold'});ktxt(s,390,84,'보라: 옆 정보 sin = '+f2(sn,2),{size:12.5,fill:C.purple,weight:'bold'});ktxt(s,390,108,'주황: 합 = '+f2(sum,2),{size:12.5,fill:C.orange,weight:'bold'});
  var best={id:0,sil:90,both:45}[v.goal];var ok=Math.abs(v.yaw-best)<=10;ktxt(s,390,160,'목적에 맞는 각: '+best+'°',{size:13,fill:C.navy,weight:'bold'});okRow(s,390,186,ok?'지금 각도가 목적에 맞음':'목적과 다름',ok);
  return '옆 '+dg(v.yaw)+': 앞 '+f2(c,2)+' + 옆 '+f2(sn,2)+' = <b>'+f2(sum,2)+'</b>. 합은 45°에서 1.41로 가장 큽니다. 목적이 '+{id:'아이덴티티면 0°',sil:'실루엣이면 90°',both:'대표 컷이면 45°'}[v.goal]+'가 알맞습니다.';});};

/* ---------- 3부 ---------- */
P.p3_eye=function(h){panelOf(h,600,320,function(s,v){var o={yaw:20,pitch:v.pitch,dist:v.dist,fov:48,th:1.5,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,200,80,o);
  var ch=m.cam.C[1];ktxt(s,400,60,'카메라 높이 '+f2(ch,2)+'m',{size:13,fill:C.navy,weight:'bold'});ktxt(s,400,84,'지평선이 지나는 곳: '+partAt(ch),{size:13,fill:C.orange,weight:'bold'});
  return '위아래 '+(v.pitch>0?'+':'')+dg(v.pitch)+' → 카메라 높이 '+f2(ch,2)+'m. 주황 점선(지평선)이 <b>'+partAt(ch)+'</b> 높이를 지납니다. '+(Math.abs(v.pitch)<3?'눈높이 카메라라 지평선이 눈을 지납니다.':v.pitch<0?'카메라가 낮아 인물이 지평선 위로 솟아 보입니다.':'카메라가 높아 지평선이 올라가고 인물이 땅에 붙어 보입니다.');});};

P.p3_low=function(h){panelOf(h,600,320,function(s,v){var o={yaw:15,pitch:v.pitch,dist:v.dist,fov:50,th:1.4,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,230,80,o);
  var r=m.chinOverFore;bar(s,390,50,150,'턱 ÷ 이마 화면 배율',r,0.9,1.8,[0.95,1.2],f2(r,2)+'배');bar(s,390,110,150,'화면 속 등신',m.app,4,10,[6.5,8],f2(m.app,1));
  var heavy=r>1.2;okRow(s,390,170,heavy?'턱이 무거움 — 각도를 줄이세요':'당당하지만 얼굴이 유지됨',!heavy);
  return '위아래 '+dg(v.pitch)+', 거리 '+f2(v.dist,1)+'m: 턱이 이마의 <b>'+f2(r,2)+'배</b>로 보입니다(화면 크기 ∝ 1 ÷ 거리). '+(heavy?'−45°를 넘거나 가까울수록 턱과 목이 얼굴을 덮습니다.':'−15° 안팎이면 당당함은 살고 얼굴은 무너지지 않습니다.');});};

P.p3_high=function(h){panelOf(h,600,320,function(s,v){var o={yaw:15,pitch:v.pitch,dist:v.dist,fov:50,th:0.85,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,230,80,o);
  bar(s,390,50,150,'화면 속 등신',m.app,3,8,[6,7.5],f2(m.app,1));var young=v.pitch>35;okRow(s,390,110,young?'어려 보이는 쏠림 주의 — 나이를 적으세요':'친근하고 귀여운 인상',!young);
  ktxt(s,390,150,v.pitch>=60?'조망 컷(공간을 내려다봄)':'',{size:12.5,fill:C.navy,weight:'bold'});
  return '위아래 +'+dg(v.pitch)+': 화면 속 등신 <b>'+f2(m.app,1)+'</b>(눈높이에서는 약 7). 머리는 가깝고 발은 멀어 다리가 짧아 보입니다. '+(young?'30°를 넘으면 설정보다 어려 보이기 쉽습니다.':'');});};

P.p3_worm=function(h){panelOf(h,600,320,function(s,v){var o={yaw:15,pitch:v.pitch,dist:v.dist,fov:55,th:0.85,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,230,80,o);
  var r=m.footOverHead;var hd=[0,1.5,0],C0=m.cam.C;var elev=Math.atan2(C0[1]-hd[1],Math.hypot(C0[0]-hd[0],C0[2]-hd[2]))*180/Math.PI;var eyes=elev>-62;var cross=r>2||!eyes;
  bar(s,390,50,150,'발 ÷ 머리 화면 배율',r,1,4,[1,2],f2(r,2)+'배');okRow(s,390,100,'얼굴의 눈이 보임',eyes);okRow(s,390,124,'발 ÷ 머리 2배 이하(예시 기준)',r<=2);
  if(cross)ktxt(s,390,170,'선 넘었다!',{size:20,fill:C.red,weight:'bold'});
  return '위아래 '+dg(v.pitch)+': 발이 머리의 <b>'+f2(r,2)+'배</b>로 보입니다. '+(cross?'허용 범위를 넘었습니다. 카메라를 조금 올리거나 멀리 두세요.':'극적이지만 아직 누구인지 읽힙니다.');});};

/* ---------- 4부 ---------- */
function covered(d,fov){return 2*d*Math.tan(rad(fov/2));}
P.p4_frame=function(h){panelOf(h,600,320,function(s,v){var th=clamp(1.5-(v.dist-0.6)*0.25,0.85,1.5);var o={yaw:20,pitch:0,dist:v.dist,fov:v.fov,th:th,x0:10,y0:10,W:300,H:300,mark:'haru'};var m=rig(s,o);var hc=covered(v.dist,v.fov);
  bar(s,340,50,170,'화면에 담기는 높이',hc,0,4,[1.62,2.2],f2(hc,2)+'m');ktxt(s,340,100,'샷: '+m.shot,{size:16,fill:C.navy,weight:'bold'});okRow(s,340,130,'키 1.62m가 다 들어옴',hc>=1.62);
  ktxt(s,340,170,'전신에 필요한 거리 ≈ '+f2(1.62/(2*Math.tan(rad(v.fov/2))),2)+'m',{size:12.5,fill:C.muted,weight:'bold'});
  return '담기는 높이 = 2 × '+f2(v.dist,1)+' × tan('+v.fov+'° ÷ 2) = <b>'+f2(hc,2)+'m</b> → '+m.shot+'. 샷 이름은 이 거리의 결과입니다.';});};

P.p4_medium=function(h){panelOf(h,600,320,function(s,v){var o={yaw:20,pitch:0,dist:v.dist,fov:35,th:1.25,x0:10,y0:10,W:300,H:300,mark:'haru',pose:{arm:v.arm}};var m=rig(s,o);var hc=covered(v.dist,35);
  var hips=m.inF(m.cam.pr(m.J.pelv)),hands=m.inF(m.cam.pr(m.J.wrL))&&m.inF(m.cam.pr(m.J.wrR)),face=m.inF(m.eye);
  ktxt(s,340,50,'샷: '+m.shot,{size:16,fill:C.navy,weight:'bold'});okRow(s,340,90,'얼굴이 보임',face);okRow(s,340,114,'허리까지 들어옴',hips);okRow(s,340,138,'두 손이 다 보임',hands);
  bar(s,340,190,170,'담기는 높이',hc,0,2.5,[0.85,1.1],f2(hc,2)+'m');
  return '거리 '+f2(v.dist,1)+'m → 담기는 높이 '+f2(hc,2)+'m, <b>'+m.shot+'</b>. '+(face&&hips&&hands?'얼굴·손·상의가 함께 보이는 미디엄 샷입니다.':'얼굴·허리·두 손이 모두 들어오는 거리를 찾아보세요(약 1.5m).');});};

P.p4_long=function(h){panelOf(h,600,320,function(s,v){var o={yaw:20,pitch:3,dist:v.dist,fov:35,th:0.9,x0:10,y0:10,W:300,H:300,mark:'moa'};var m=rig(s,o);var fr=Math.min(1,1.62/covered(v.dist,35));
  bar(s,340,50,170,'인물이 화면 높이에서 차지하는 비율',fr,0,1,[0.4,1],f2(fr*100,0)+'%');var lg=fr<0.4;ktxt(s,340,110,lg?'롱샷 — 공간이 주인공':'풀샷 — 옷과 자세가 주인공',{size:15,fill:lg?C.purple:C.teal,weight:'bold'});
  return '거리 '+f2(v.dist,1)+'m: 인물이 화면 높이의 <b>'+f2(fr*100,0)+'%</b>. '+(lg?'40%(예시 기준)보다 작아 롱샷입니다. 배경이 이야기를 맡습니다.':'40% 이상이라 풀샷입니다. 옷의 실루엣이 먼저 읽힙니다.');});};

P.p4_ots=function(h){panelOf(h,600,320,function(s,v){var o={yaw:25,pitch:2,dist:2.2,fov:40,th:1.25,x0:10,y0:10,W:360,H:300,mark:'haru',roll:v.roll};rig(s,o);
  var g=clipTo(s,10,10,360,300);var w=v.sh*360;if(w>2){var gg=el('g',{transform:'rotate('+(-v.roll)+' 190 160)'},g);el('ellipse',{cx:10+w*0.45,cy:230,rx:w*0.75,ry:150,fill:'#2b3038',opacity:0.92},gg);el('circle',{cx:10+w*0.35,cy:60,r:Math.max(8,w*0.45),fill:'#3a3f47'},gg);}
  var rel=v.sh>=0.2&&v.sh<=0.35,un=v.roll>=10&&v.roll<=20,over=v.roll>25;
  okRow(s,390,60,'어깨 20~35% — 관계가 읽힘',rel);okRow(s,390,86,'기울기 10~20° — 긴장',un);if(over)ktxt(s,390,120,'⚠ 기울기가 먼저 보임',{size:13,fill:C.red,weight:'bold'});if(v.sh>0.5)ktxt(s,390,144,'⚠ 어깨가 주인공이 됨',{size:13,fill:C.red,weight:'bold'});
  return '어깨 '+f2(v.sh*100,0)+'%, 기울기 '+dg(v.roll)+'. '+(v.sh<0.05?'어깨가 없으면 혼자 있는 컷입니다. ':rel?'관계와 대화감이 생깁니다. ':'')+(over?'25°를 넘어 바닥이 쏟아져 보입니다.':un?'살짝 불안한 긴장이 납니다.':v.roll<10?'화면이 거의 수평이라 안정적입니다.':'');});};

/* ---------- 5부 ---------- */
P.p5_gaze=function(h){panelOf(h,600,300,function(s,v){var d=Math.cos(rad(v.g)),r=v.shot==='cu'?110:70;face2d(s,170,160,r,{smile:15,gx:Math.sin(rad(v.g)),mark:'teacher'});
  if(v.shot==='ms'){el('path',{d:'M'+P2(170-120,300)+' Q'+P2(170,200)+' '+P2(170+120,300)+'Z',fill:'#9aa5b1',stroke:BC.line},s);}
  bar(s,330,60,180,'직접성(예시) = cos(벗어난 각)',d,0,1,[0.8,1],f2(d,2));ktxt(s,330,120,d>0.8?'나를 보는 눈 — 말을 건다':d>0.45?'반쯤 비켜 봄':'비켜 보는 눈 — 생각에 잠김',{size:14,fill:C.navy,weight:'bold'});
  return '시선이 카메라에서 '+dg(v.g)+' 벗어남 → 직접성 <b>'+f2(d,2)+'</b>. '+(d>0.8?'광고·상세 컷의 기본입니다.':'회상·망설임의 컷이 됩니다. 시선 쪽 여백을 함께 보세요(2단계).');});};

P.p5_lead=function(h){panelOf(h,600,280,function(s,v){var x0=40,y0=20,W=400,H=225;frame(s,x0,y0,W,H,{fill:'#fff'});[1,2].forEach(function(k){ln(s,x0+W*k/3,y0,x0+W*k/3,y0+H,{stroke:'#e3e8ee',w:1});});
  var px=x0+v.x*W;el('circle',{cx:px,cy:y0+70,r:26,fill:'#22252d'},s);el('path',{d:'M'+P2(px-40,y0+H)+' Q'+P2(px,y0+110)+' '+P2(px+40,y0+H)+'Z',fill:'#3d3d52'},s);
  var dir=v.dir==='r'?1:-1;arrow(s,px+dir*30,y0+70,px+dir*90,y0+70,{stroke:C.orange,w:2.4});var room=dir>0?1-v.x:v.x;var ok=room>=0.55;
  bar(s,460,60,110,'시선 쪽 여백',room,0,1,[0.55,1],f2(room*100,0)+'%');okRow(s,460,110,ok?'편안함':'막힌 느낌',ok);
  return '시선 쪽 여백 <b>'+f2(room*100,0)+'%</b>. '+(ok?'보는 쪽이 열려 있어 무엇을 보는지 궁금해집니다.':'보는 쪽이 막혀 답답합니다. 인물을 반대쪽 1/3로 옮기세요.');});};

function kelvin(K){var t=K/100,r,g,b;if(t<=66){r=255;g=99.47*Math.log(t)-161.12;b=t<=19?0:138.52*Math.log(t-10)-305.04;}else{r=329.7*Math.pow(t-60,-0.1332);g=288.12*Math.pow(t-60,-0.0755);b=255;}return [clamp(r,0,255),clamp(g,0,255),clamp(b,0,255)];}
P.p5_temp=function(h){panelOf(h,600,280,function(s,v){var c=kelvin(v.k),n=kelvin(5500);var tint=[c[0]/n[0],c[1]/n[1],c[2]/n[2]].map(function(x){return clamp(x,0,1.25);});
  function T(hx){var a=hex(hx);return rgb([a[0]*tint[0],a[1]*tint[1],a[2]*tint[2]]);}
  el('rect',{x:20,y:20,width:320,height:240,rx:12,fill:T('#f3f1ec')},s);el('circle',{cx:180,cy:95,r:44,fill:T('#fff0e6'),stroke:BC.line},s);el('path',{d:'M'+P2(180,85)+' m-48,-10 q48,-60 96,0 l0,-20 q-48,-40 -96,0z',fill:T('#1f2b4d')},s);
  el('path',{d:'M110,260 Q120,150 180,150 Q240,150 250,260Z',fill:T('#ffffff'),stroke:BC.line},s);ktxt(s,180,250,'흰 블라우스',{size:12,anchor:'middle',fill:C.muted});
  var mood=v.k<3800?'따뜻한 저녁·등불':v.k<4800?'포근한 실내':v.k<6200?'한낮·중립(옷 색 확인)':v.k<7600?'흐린 아침·차분함':'차갑고 푸른 그늘';
  el('rect',{x:370,y:40,width:60,height:60,rx:8,fill:rgb(c)},s);ktxt(s,440,64,v.k+'K',{size:16,fill:C.ink,weight:'bold'});ktxt(s,440,88,mood,{size:12.5,fill:C.navy,weight:'bold'});
  okRow(s,370,140,'피팅 컷에 알맞음(5000~6000K)',v.k>=5000&&v.k<=6000);
  return v.k+'K → <b>'+mood+'</b>. 흰 블라우스가 '+(v.k<4500?'크림색으로':v.k>6800?'하늘색으로':'흰색 그대로')+' 보입니다. 옷 색이 중요한 컷은 5500K 안팎으로 고정합니다.';});};

P.p5_ratio=function(h){panelOf(h,600,280,function(s,v){var stops=Math.log(v.ratio)/Math.LN2,dark=1/v.ratio;var id='g'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);
  var a=rad(v.key);var gx=50-Math.cos(a)*40,gy=50-Math.sin(a)*25;var gr=el('radialGradient',{id:id,cx:gx+'%',cy:gy+'%',r:'85%'},d);el('stop',{offset:'0%','stop-color':'#fde8da'},gr);el('stop',{offset:'100%','stop-color':shade('#f6dccb',clamp(0.35+0.65*dark,0.2,1))},gr);
  el('circle',{cx:160,cy:140,r:100,fill:'url(#'+id+')',stroke:BC.line,'stroke-width':2},s);ktxt(s,160,270,'키 라이트 '+dg(v.key)+'에서',{size:12,anchor:'middle',fill:C.muted});
  var lim={cu:2,ms:3,fs:4}[v.shot];var ok=v.ratio<=lim;
  bar(s,310,60,180,'노출 단계 차이 = log₂(비)',stops,0,3,[0,Math.log(lim)/Math.LN2],f2(stops,2)+'단계');okRow(s,310,110,'이 샷에 알맞음(1:'+lim+' 이하, 예시)',ok);
  ktxt(s,310,150,v.ratio<1.8?'부드럽고 친근함':v.ratio<3?'입체감이 또렷함':'강하고 극적임',{size:14,fill:C.navy,weight:'bold'});
  return '조명비 1:'+f2(v.ratio,1)+' → <b>'+f2(stops,2)+'단계</b> 차이. '+(ok?'이 샷에 알맞습니다.':'이 샷에는 그림자가 너무 진합니다. 반사판으로 어두운 쪽을 채우세요.');});};

/* ---------- 6부 ---------- */
var EMO={joy:['기쁨',{smile:45,lid:20}],tense:['긴장',{brow:-35,smile:5,open:0}],anger:['분노',{brow:-50,smile:-30}],fluster:['당황',{brow:30,smile:10,open:15,gx:0.6}],sad:['슬픔',{lid:40,smile:-35,brow:20}],surprise:['놀람',{wide:60,open:45,brow:45}],neutral:['무표정',{}]};
P.p6_sheet=function(h){panelOf(h,600,300,function(s,v){var ks=Object.keys(EMO);ks.forEach(function(k,i){var x=40+(i%4)*70,y=60+Math.floor(i/4)*120;var p=EMO[k][1];face2d(s,x,y,26,Object.assign({mark:'haru'},p));ktxt(s,x,y+48,EMO[k][0],{size:12,anchor:'middle',fill:k===v.emo?C.orange:C.ink,weight:'bold'});
    if(k===v.emo)el('rect',{x:x-34,y:y-44,width:68,height:100,rx:8,fill:'none',stroke:C.orange,'stroke-width':2.4},s);});
  face2d(s,470,140,80,Object.assign({mark:'haru'},EMO[v.emo][1]));
  return '<b>'+EMO[v.emo][0]+'</b> — 같은 카메라·같은 빛으로 모은 감정 시트의 한 장면입니다. 이후 장면은 이 시트를 첨부해 감정 이름으로 부릅니다.';});};

function emoName(p){if((p.wide||0)>30&&(p.open||0)>20)return '놀람';if(p.smile>=60)return '활짝 웃음';if(p.smile>=25)return '또렷한 미소';if(p.smile>=5&&(p.brow||0)<-20)return '긴장 속 미소';if(p.smile>=5)return '살짝 미소';if((p.lid||0)>30&&p.smile<=0)return '나른함·슬픔';if((p.brow||0)<-30)return '찌푸림';return '무표정';}
P.p6_pct=function(h){panelOf(h,600,300,function(s,v){var p={smile:v.smile,lid:v.lid,brow:v.brow,open:v.open,mark:'haru'};face2d(s,170,160,110,p);var lift=10*v.smile/100;
  bar(s,330,60,180,'입꼬리 = 10(최대) × '+v.smile+'%',lift,0,10,[0.5,2],f2(lift,1));ktxt(s,330,120,'읽히는 표정: '+emoName(p),{size:15,fill:C.navy,weight:'bold'});okRow(s,330,160,'피팅 컷 미소 범위(10~20%)',v.smile>=10&&v.smile<=20);
  return '미소 '+v.smile+'% → 입꼬리 <b>'+f2(lift,1)+'</b>만큼(최대 10의 '+v.smile+'%). 읽히는 표정: <b>'+emoName(p)+'</b>. 감정은 그대로, 세기만 돌렸습니다.';});};

var MAT={'up|soft':['기쁨','친근하고 개방적인 인상','smile, soft eyes',{smile:35,lid:20}],'brow|tight':['긴장','불안과 집중이 공존','tense expression',{brow:-35}],'jaw|front':['자신감','단단하고 주도적','confident gaze',{smile:10}],
 'wide|open':['놀람','즉각적 반응과 긴장감','surprised expression',{wide:60,open:40,brow:40}],'down|lidDown':['슬픔','침잠된 정서와 위축감','sad, lowered gaze',{smile:-35,lid:45,brow:15}],
 'up|front':['자신감 있는 미소','시선이 정면이라 주도적인 미소','confident smile, gaze straight into the camera',{smile:25}],'up|tight':['긴장 속 미소','입은 웃는데 입술이 굳음','nervous smile, lips pressed',{smile:15,brow:-25}]};
P.p6_matrix=function(h){panelOf(h,600,300,function(s,v){var m=MAT[v.a+'|'+v.b];var p=m?m[3]:{smile:{up:20,down:-25}[v.a]||0,wide:v.a==='wide'?40:0,brow:v.a==='brow'?-30:0,lid:v.b==='lidDown'?35:v.b==='soft'?15:0,open:v.b==='open'?25:0};
  face2d(s,170,150,105,Object.assign({mark:'sia'},p));ktxt(s,320,70,m?m[0]:'섞인 감정',{size:20,fill:C.navy,weight:'bold'});wtxt(s,320,100,m?m[1]:'표 7-3에 없는 조합 — 장면 설명을 함께 적어야 읽힙니다',22,18,{size:13,fill:C.ink});
  if(m)ktxt(s,320,170,'프롬프트: '+m[2],{size:12,fill:C.teal,weight:'bold'});
  return m?'<b>'+m[0]+'</b> = 두 부위의 조합. 입꼬리가 같아도 함께 움직이는 부위가 다르면 다른 감정으로 읽힙니다(원고 표 7-3).':'이 조합은 표 7-3에 없습니다. 비슷한 감정을 가를 때는 부위 두 개를 함께 적으세요.';});};

P.p6_angle=function(h){panelOf(h,600,300,function(s,v){var vis=v.smile+0.3*v.pitch;var write=v.comp?v.smile-0.3*v.pitch:v.smile;var shown=write+0.3*v.pitch;
  face2d(s,170,150,105,{smile:write,tilt:v.pitch,mark:'haru'});pitchMap(s,170,295,60,{pitch:v.pitch,dist:3});
  bar(s,330,60,180,'보이는 미소 ≈ 적은 미소 + 0.3 × 각',shown,-15,40,[v.smile-2,v.smile+2],f2(shown,0)+'%');
  ktxt(s,330,120,'적은 값: 미소 '+f2(write,0)+'%',{size:14,fill:C.navy,weight:'bold'});okRow(s,330,150,'목표('+v.smile+'%)대로 보임',Math.abs(shown-v.smile)<=2);
  return '위아래 '+(v.pitch>0?'+':'')+dg(v.pitch)+': 미소 '+v.smile+'%가 <b>'+f2(vis,0)+'%</b>로 보입니다(예시 셈). '+(v.comp?'보정해서 <b>'+f2(write,0)+'%</b>를 적으면 목표대로 보입니다.':(v.pitch<0?'로우 앵글에서는 덜 웃어 보입니다. 보정을 켜 보세요.':v.pitch>0?'하이 앵글에서는 더 웃어 보입니다.':'눈높이에서는 적은 그대로 보입니다.'));});};

/* ---------- 7부 ---------- */
function mascot(s,cx,cy,r,o){o=o||{};var flat=o.style!=='grad'&&o.style!=='real';var view=o.view||'front';var id=null;
  if(!flat){id='mg'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);var g=el('linearGradient',{id:id,x1:'0',y1:'0',x2:'1',y2:'1'},d);el('stop',{offset:'0','stop-color':'#4f6bd6'},g);el('stop',{offset:'1','stop-color':'#a64fd6'},g);}
  var bw=o.bw;var col=function(c){return bw?'#ffffff':c;};var lw=Math.max(1.5,r*0.06);
  if(o.style==='grad')el('path',{d:'M'+P2(cx-r*0.9,cy-r*0.2)+' Q'+P2(cx,cy+r*1.8)+' '+P2(cx+r*0.9,cy-r*0.2)+'Z',fill:'url(#'+id+')',opacity:0.7},s);
  var side=view==='side';var wx=side?r*0.2:r*0.75;
  [-1,1].forEach(function(dd){if(side&&dd<0)return;el('ellipse',{cx:cx+dd*wx,cy:cy-r*0.25,rx:r*0.45,ry:r*0.22,fill:col('#e8f4ff'),stroke:'#1e2f6e','stroke-width':lw,opacity:0.9,transform:'rotate('+(dd*-25)+' '+(cx+dd*wx)+' '+(cy-r*0.25)+')'},s);});
  el('ellipse',{cx:cx,cy:cy+r*0.35,rx:side?r*0.55:r*0.45,ry:r*0.5,fill:col('#ffffff'),stroke:'#1e2f6e','stroke-width':lw},s);
  el('circle',{cx:cx+(side?r*0.15:0),cy:cy-r*0.35,r:r*0.5,fill:bw?'#ffffff':(id&&o.style==='real'?'url(#'+id+')':'#24356e'),stroke:'#1e2f6e','stroke-width':lw},s);
  if(!bw)ln(s,cx-r*0.45+(side?r*0.15:0),cy-r*0.55,cx+r*0.45+(side?r*0.15:0),cy-r*0.55,{stroke:'#f3e6a2',w:Math.max(2,r*0.1)});
  var eyes=side?[[r*0.45,0]]:[[-r*0.22,0],[r*0.22,0]];eyes.forEach(function(e){el('circle',{cx:cx+e[0],cy:cy-r*0.25,r:r*0.2,fill:bw?'#000':'#d93a3a',stroke:'#1e2f6e','stroke-width':lw*0.7},s);});
  if(o.style==='real'){for(var i=0;i<14;i++)ln(s,cx-r*0.4+i*r*0.06,cy+r*0.1,cx-r*0.38+i*r*0.06,cy+r*0.2,{stroke:'#999',w:0.6});}
  if(o.action){ln(s,cx+r*0.4,cy+r*0.3,cx+r*0.9,cy-r*0.6,{stroke:'#1e2f6e',w:lw*1.6});}}
P.p7_rtsc=function(h){panelOf(h,600,300,function(s,v){var bad=[];
  if(v.r==='hero'&&v.t==='new')bad.push('R 영웅 ↔ T 처음 배우는 독자: 안내자가 더 맞음');if(v.r==='seller')bad.push('R 점원 ↔ 연구실의 실험 설명: 역할이 브랜드와 따로 놂');
  if(v.s!=='flat'&&v.c==='small')bad.push('S '+(v.s==='grad'?'그라데이션':'실사풍')+' ↔ C 64px·흑백: 줄이면 뭉개짐');if(v.c==='detail')bad.push('C 세밀한 털 ↔ 굿즈·스티커 쓰임: 축소에 약함');if(v.c==='none')bad.push('C 비어 있음: 확인할 규칙이 없음');if(v.s==='real'&&v.t==='kids')bad.push('S 실사풍 ↔ T 어린이: 친근함이 떨어짐');
  var n=4-Math.min(4,bad.length);mascot(s,140,140,80,{style:v.s});ktxt(s,140,280,'시안',{size:12,anchor:'middle',fill:C.muted});
  mascot(s,300,90,16,{style:v.s});ktxt(s,300,130,'64px',{size:11,anchor:'middle',fill:C.muted});mascot(s,300,200,16,{style:v.s,bw:true});ktxt(s,300,240,'흑백',{size:11,anchor:'middle',fill:C.muted});
  bar(s,360,50,150,'R-T-S-C 일관성',n,0,4,[3.99,4],n+' / 4');bad.slice(0,4).forEach(function(b,i){wtxt(s,360,100+i*40,'⚠ '+b,30,15,{size:11.5,fill:C.red});});
  return n===4?'<b>네 줄이 서로 맞습니다.</b> 색·표정·의상이 한 방향으로 모입니다. 64px와 흑백에서도 알아볼 수 있습니다.':'<b>부딪히는 줄 '+bad.length+'개.</b> 그리기 전에 그 줄부터 고칩니다.';});};

P.p7_three=function(h){panelOf(h,600,300,function(s,v){var y=+v.yaw,p=+v.pitch;var trav=Math.sin(rad(y));var hf=p<0?1+0.02*(-p):1-0.01*p;hf=Math.round(hf*100)/100;
  var gy=250,x0=70,run=200*trav,top=gy-110*hf;ln(s,30,gy,350,gy,{stroke:'#c9d3df',w:2});
  pth(s,'M'+P2(x0,gy)+' Q'+P2(x0+run/2,top-60*hf)+' '+P2(x0+run,gy),{stroke:C.orange,w:2,dash:'6 4'});
  [[x0,gy],[x0+run/2,top],[x0+run,gy]].forEach(function(q,i){var cx=q[0],by=q[1];var hy=i===1?by-60:by-70;el('circle',{cx:cx,cy:hy-14,r:11,fill:'#fff',stroke:C.ink,'stroke-width':3},s);ln(s,cx,hy-3,cx,hy+40,{stroke:C.ink,w:4});ln(s,cx,hy+40,cx-12,hy+70,{stroke:C.ink,w:4});ln(s,cx,hy+40,cx+12,hy+70,{stroke:C.ink,w:4});});
  ln(s,330,gy,330,top,{stroke:C.green,w:3});ktxt(s,336,(gy+top)/2,'높이 ×'+hf,{size:12,fill:C.green,weight:'bold'});
  ktxt(s,390,70,'카메라: 옆 '+y+'° · 위아래 '+p+'°',{size:14,fill:C.navy,weight:'bold'});okRow(s,390,105,'앞으로 간 거리가 보임 ('+Math.round(trav*100)+'%)',trav>0.7);okRow(s,390,130,'높이가 살아 보임 (×'+hf+')',hf>=1.1);okRow(s,390,155,'비율이 무너지지 않음(−30°까지)',p>=-30);
  return '앞으로 간 거리 <b>'+Math.round(trav*100)+'%</b>가 보이고, 높이는 <b>'+hf+'배</b>로 읽힙니다. '+(p<-30?'<b style="color:#c9302c">−30°를 넘어 다리와 턱이 늘어납니다(3부).</b>':y<45?'정면에 가까우면 앞뒤 이동이 사라져 제자리 점프처럼 보입니다.':'옆에서 보면 동작선 전체가 보입니다.');});};

P.p7_lead=function(h){panelOf(h,600,240,function(s,v){var W=420,H=200,x0=20,y0=20,pos=+v.pos,r=v.dir==='right';var ahead=r?100-pos:pos;
  el('rect',{x:x0,y:y0,width:W,height:H,fill:'#f7f9fb',stroke:C.ink,'stroke-width':2},s);var px=x0+W*pos/100;
  var ax=r?px:x0,aw=r?x0+W-px:px-x0;el('rect',{x:ax,y:y0,width:aw,height:H,fill:C.green,opacity:0.12},s);
  [1,2].forEach(function(k){ln(s,x0+W*k/3,y0,x0+W*k/3,y0+H,{stroke:'#c9d3df',w:1,dash:'4 4'});});
  var d=r?1:-1;el('circle',{cx:px,cy:y0+70,r:13,fill:'#fff',stroke:C.ink,'stroke-width':3},s);ln(s,px,y0+83,px+d*8,y0+135,{stroke:C.ink,w:4});ln(s,px+d*8,y0+135,px+d*30,y0+175,{stroke:C.ink,w:4});ln(s,px+d*8,y0+135,px-d*18,y0+178,{stroke:C.ink,w:4});ln(s,px+d*3,y0+100,px+d*28,y0+115,{stroke:C.ink,w:4});
  ln(s,px+d*20,y0+40,px+d*60,y0+40,{stroke:C.orange,w:3});
  var ok=ahead>=60&&ahead<=75,tight=ahead<50;ktxt(s,460,70,'앞 여백 '+ahead+'%',{size:18,fill:ok?C.green:tight?C.red:C.orange,weight:'bold'});
  wtxt(s,460,100,ok?'움직임이 이어져 보임':tight?'답답함 — 곧 부딪힐 것 같음':ahead<60?'조금 좁음':'뒤가 너무 좁음',10,18,{size:12.5,fill:C.ink});
  return '가는 쪽 앞 여백 <b>'+ahead+'%</b> — '+(ok?'60~75% 안. 하루가 계속 달려 나갈 것처럼 보입니다.':tight?'50%보다 적어 화면 끝에 막힌 느낌입니다.':ahead<60?'조금 더 뒤로 옮기면 좋습니다.':'뒤쪽이 너무 좁아 쫓기는 느낌이 납니다.');});};

function stickPose(t,bad){var K=bad?[{h:0,kn:0,arm:-10},{h:-60,kn:0,arm:170},{h:0,kn:20,arm:30}]:[{h:30,kn:70,arm:-40},{h:-60,kn:5,arm:170},{h:10,kn:40,arm:40}];
  var a=t<0.5?K[0]:K[1],b=t<0.5?K[1]:K[2],u=t<0.5?t*2:(t-0.5)*2;u=u*u*(3-2*u);return {h:lerp(a.h,b.h,u),kn:lerp(a.kn,b.kn,u),arm:lerp(a.arm,b.arm,u)};}
P.p7_stick=function(h){panelOf(h,600,300,function(s,v){var p=stickPose(v.t,v.bad);var gy=260,cx=180;ln(s,40,gy,340,gy,{stroke:'#c9d3df',w:2});
  var air=Math.max(0,-p.h);var hipY=gy-110+p.kn*0.5-air,kneeX=cx+Math.sin(rad(p.kn))*40,kneeY=hipY+50*Math.cos(rad(p.kn*0.5));var ft=[cx,Math.min(gy,kneeY+55)];
  var chest=[cx-p.kn*0.15,hipY-60],head=[chest[0],chest[1]-28];var hand=[chest[0]+Math.sin(rad(p.arm))*55,chest[1]+Math.cos(rad(p.arm))*55];
  [[[cx,hipY],[kneeX,kneeY]],[[kneeX,kneeY],ft],[[cx,hipY],chest],[chest,hand]].forEach(function(q){ln(s,q[0][0],q[0][1],q[1][0],q[1][1],{stroke:C.ink,w:5});});el('circle',{cx:head[0],cy:head[1],r:16,fill:'#fff',stroke:C.ink,'stroke-width':4},s);
  var com=[(cx+chest[0]+kneeX)/3,(hipY+chest[1]+kneeY)/3];el('circle',{cx:com[0],cy:com[1],r:6,fill:C.green},s);ln(s,com[0],com[1],com[0],gy,{stroke:C.green,w:1.2,dash:'4 3'});
  if(v.line)pth(s,'M'+P2(ft[0],ft[1])+' Q'+P2(cx-10,hipY)+' '+P2(head[0],head[1]),{stroke:C.orange,w:2,dash:'6 4'});
  var phase=v.t<0.2?'웅크림(시작)':v.t<0.7?'정점':'착지';var bal=Math.abs(com[0]-ft[0])<30||air>5;
  ktxt(s,380,60,'키 포즈: '+phase,{size:16,fill:C.navy,weight:'bold'});okRow(s,380,100,'무게중심이 발 위(또는 공중)',bal);okRow(s,380,124,'시작에 웅크림이 있음(힘을 모음)',!v.bad);
  return '<b>'+phase+'</b> · '+(v.bad?'웅크림 없이 뛰면 힘을 모으는 동작이 없어 '+'"그냥 떠오른" 것처럼 보입니다.':'웅크림 → 정점 → 착지. 이 세 장이 맞으면 외형을 입힙니다.');});};

var VERB={walk:'walk',wave:'wave',jump:'jump',nod:'nod',turn:'turn back'};var AMPK={small:'small',mid:'medium',big:'large'};
P.p7_lib=function(h){panelOf(h,600,240,function(s,v){var fps=+v.fps,n=Math.round(v.sec*fps),inb=Math.max(0,n-3);var x0=30,W=520;
  for(var i=0;i<n;i++){var x=x0+i*W/n;var key=i===0||i===n-1||i===Math.round((n-1)/2);el('rect',{x:x,y:60,width:Math.max(1,W/n-1),height:key?50:30,fill:key?C.orange:'#c9d3df'},s);}
  ktxt(s,x0,140,'주황 = 키 포즈 3장 · 회색 = 사이 그림',{size:12,fill:C.muted,weight:'bold'});
  var CAMK={front:'front view, yaw 0°, eye level, medium shot',tq:'three-quarter view, yaw 30°, eye level, medium shot',side:'side view, yaw 90°, eye level, full shot'};var line=VERB[v.verb]+', '+AMPK[v.amp]+', '+v.sec+' s at '+fps+' fps — camera '+CAMK[v.cam||'tq'];wtxt(s,x0,175,line,60,18,{size:12.5,fill:C.navy,weight:'bold'});
  return '프레임 수 = '+v.sec+' × '+fps+' = <b>'+n+'장</b>, 사이 그림 '+n+' − 3 = <b>'+inb+'장</b>. 라이브러리 한 줄: <code>'+line+'</code>';});};

/* ---------- 8부 ---------- */
var SEC=[['profile','캐릭터_프로필','{"이름":"하루","나이대":"20대","고정값":["번 2개","앞머리 가운데 남색 줄","큰 파란 눈"]}'],['camera','카메라_프리셋','{"3/4":{"옆":45,"위아래":0,"거리":2}}'],['expr','표정_세기_규칙','{"미소":{"최소":0,"최대":30,"단위":"%"}}'],['light','조명_프리셋','{"색온도":5500,"조명비":1.5}'],['palette','색상_팔레트','{"머리":"#E08DB8","포인트":"#27428B"}'],['check','참조_시트_체크리스트','["정면","3/4","옆","로우15","하이30"]']];
P.p8_json=function(h){panelOf(h,600,240,function(s,v){var err=[];SEC.forEach(function(q,i){var on=v[q[0]];if(!on)err.push(q[1]+' 빠짐');var x=20+(i%3)*190,y=20+Math.floor(i/3)*70;el('rect',{x:x,y:y,width:176,height:54,rx:8,fill:on?'#e6f4f1':'#fdecec',stroke:on?C.teal:C.red,'stroke-width':1.6},s);ktxt(s,x+10,y+32,(on?'✔ ':'✘ ')+q[1],{size:13,fill:on?C.teal:C.red,weight:'bold'});});
  if(v.bad&&v.expr)err.push('표정_세기_규칙.미소.최대: 숫자여야 함("조금")');
  ktxt(s,20,190,err.length?'스키마 경고 '+err.length+'개':'스키마 통과',{size:16,fill:err.length?C.red:C.green,weight:'bold'});
  var js='{'+SEC.filter(function(q){return v[q[0]];}).map(function(q){var t=q[2];if(q[0]==='expr'&&v.bad)t=t.replace('"최대":30','"최대":"조금"');return '"'+q[1]+'":'+t;}).join(',')+'}';
  return (err.length?'<b>경고</b>: '+err.join(' · '):'<b>통과</b>: 필수 섹션 여섯 개가 모두 있고 값의 종류도 맞습니다.')+'<pre style="white-space:pre-wrap;font-size:12px;margin:6px 0 0">'+js.replace(/</g,'&lt;')+'</pre>';});};

P.p8_sheet=function(h){panelOf(h,600,300,function(s,v){var o={yaw:v.yaw,pitch:v.pitch,dist:v.dist,fov:40,th:0.95,x0:10,y0:10,W:280,H:280,mark:'haru'};var m=rig(s,o);
  var cols=[['옆',v.yaw+'°'],['위아래',v.pitch+'°'],['거리',f2(v.dist,1)+'m'],['샷',m.shot],['시선',{at:'카메라를 봄',away:'비켜 봄'}[v.gaze]||''],['색온도',v.k?v.k+'K':''],['조명비',v.ratio?'1:'+v.ratio:''],['표정','미소 '+v.smile+'%']];
  var miss=cols.filter(function(c){return !c[1];}).map(function(c){return c[0];});cols.forEach(function(c,i){ktxt(s,310,40+i*28,c[0],{size:12.5,fill:C.muted,weight:'bold'});ktxt(s,380,40+i*28,c[1]||'(비어 있음)',{size:13,fill:c[1]?C.ink:C.red,weight:'bold'});});
  return '<b>샷 시트 한 줄</b>: '+cols.map(function(c){return c[1]||'?';}).join(' | ')+(miss.length?'<br>빈 값 '+miss.join(', ')+' — 다시 찍을 때 이 자리가 달라집니다.':'<br>여덟 값이 다 있어 이 줄로 같은 컷을 다시 찍을 수 있습니다.');});};

P.p8_name=function(h){panelOf(h,600,200,function(s,v){var parts=[v.proj,v.who,v.cut,v.type,v.ver];var ok=[/^[a-z0-9-]+$/.test(v.proj),/^[a-z0-9-]+$/.test(v.who),/^f\d+-\d+$/.test(v.cut),true,/^v\d+$/.test(v.ver)];var lab=['편','모델','컷','종류','버전'];
  parts.forEach(function(p,i){var x=20+i*112;el('rect',{x:x,y:40,width:104,height:50,rx:8,fill:ok[i]?'#e6f4f1':'#fdecec',stroke:ok[i]?C.teal:C.red},s);ktxt(s,x+52,62,p,{size:13,anchor:'middle',fill:C.ink,weight:'bold'});ktxt(s,x+52,82,lab[i],{size:11,anchor:'middle',fill:C.muted});});
  var name=parts.join('_')+(v.type==='img'?'.webp':v.type==='spec'?'.json':'.md');var all=ok.every(Boolean);ktxt(s,20,140,name,{size:15,fill:all?C.green:C.red,weight:'bold'});
  return all?'<b>규칙에 맞습니다</b>: 영문 소문자·숫자·하이픈만, 컷 번호와 버전 번호가 있습니다.':'<b>규칙에 어긋난 조각</b>: '+lab.filter(function(_,i){return !ok[i];}).join(', ')+'. 띄어쓰기·한글·"final"·"진짜최종"은 검색과 정렬을 깨뜨립니다.';});};

var CHKSET={a:['moa',[{},{ribbon:'R'},{noband:true}],['② 리본이 오른쪽 귀(보는 사람의 왼쪽)','③ 머리띠 프릴이 없음']],b:['teacher',[{},{pencil:'R'},{hair:'#6b4a2b'}],['② 연필이 오른쪽 귀','③ 머리색이 갈색']],c:['haru',[{},{buns:3},{nostreak:true}],['② 번이 세 개','③ 앞머리 남색 줄이 없음']]};
function chkFace(s,cx,cy,r,mark,d){var hair={haru:'#f2a7c3',moa:'#d8c7ad',teacher:'#1f2b4d'}[mark];if(d.hair)hair=d.hair;el('ellipse',{cx:cx,cy:cy-r*0.08,rx:r*1.08,ry:r*1.12,fill:hair,stroke:BC.line,'stroke-width':1.6},s);
  if(mark==='haru'){var nb=d.buns||2;for(var i=0;i<nb;i++){var xx=cx+(i-(nb-1)/2)*r*0.6;el('circle',{cx:xx,cy:cy-r*1.05,r:r*0.28,fill:hair,stroke:BC.line,'stroke-width':1.4},s);}}
  el('ellipse',{cx:cx,cy:cy+r*0.06,rx:r*0.9,ry:r,fill:BC.skin,stroke:BC.line,'stroke-width':1.6},s);el('path',{d:'M'+P2(cx-r*0.9,cy-r*0.3)+' Q'+P2(cx,cy-r*1.1)+' '+P2(cx+r*0.9,cy-r*0.3)+' L'+P2(cx+r*0.9,cy-r*0.55)+' Q'+P2(cx,cy-r*1.25)+' '+P2(cx-r*0.9,cy-r*0.55)+'Z',fill:hair},s);
  if(mark==='haru'&&!d.nostreak)ln(s,cx,cy-r*0.95,cx,cy-r*0.3,{stroke:'#26306b',w:r*0.12});
  if(mark==='moa'){if(!d.noband)el('path',{d:'M'+P2(cx-r*0.85,cy-r*0.72)+' Q'+P2(cx,cy-r*1.2)+' '+P2(cx+r*0.85,cy-r*0.72),fill:'none',stroke:'#fff','stroke-width':r*0.16},s);var sd=d.ribbon==='R'?-1:1;el('path',{d:'M'+P2(cx+sd*r*0.95,cy-r*0.3)+' l'+(r*0.3)+','+(-r*0.2)+' l0,'+(r*0.4)+'z M'+P2(cx+sd*r*0.95,cy-r*0.3)+' l'+(-r*0.3)+','+(-r*0.2)+' l0,'+(r*0.4)+'z',fill:'#fff',stroke:BC.line,'stroke-width':1.2},s);}
  if(mark==='teacher'){var ps=d.pencil==='R'?-1:1;ln(s,cx+ps*r*0.98,cy-r*0.1,cx+ps*r*0.8,cy-r*0.65,{stroke:'#e5b52a',w:r*0.1});}
  [-1,1].forEach(function(e){el('circle',{cx:cx+e*r*0.36,cy:cy,r:r*0.1,fill:'#2c3550'},s);});pth(s,'M'+P2(cx-r*0.25,cy+r*0.45)+' Q'+P2(cx,cy+r*0.55)+' '+P2(cx+r*0.25,cy+r*0.45),{stroke:'#a0505a',w:2});}
P.p8_check=function(h){panelOf(h,600,260,function(s,v){var S=CHKSET[v.set];var mark=S[0];if(v.side){S[1].forEach(function(d,i){chkFace(s,100+i*170,120,55,mark,d);ktxt(s,100+i*170,215,'컷 '+(i+1),{size:13,anchor:'middle',fill:C.ink,weight:'bold'});});}else{chkFace(s,100,120,55,mark,S[1][1]);ktxt(s,100,215,'컷 2만 따로 보기',{size:13,anchor:'middle',fill:C.ink,weight:'bold'});ktxt(s,220,120,'한 장만 보면 어색함을 알아채기 어렵습니다',{size:13,fill:C.muted,weight:'bold'});}
  return v.side?'<b>나란히 놓고 점검표 순서로</b>(머리색 → 고정 장식 위치 → 옷 → 색값 → 빛): '+S[2].join(' · ')+'. 그 컷만 Change only로 고칩니다.':'한 장씩 보면 통과처럼 보입니다. "나란히 놓기"를 켜 보세요.';});};

/* ---------- 9부 ---------- */
var FROW=['① 카메라 값 — 옆·위아래·거리·기울기','② 변형 허용 범위 — 다리·얼굴·발 배율','③ 시선 — 카메라를 보나, 비켜 보나','④ 빛 — 색온도·조명비','⑤ 고정값 — 나이·장식 위치·머리색'];
var FC=[['시선이 빠진 미디엄 샷',3,{yaw:30,pitch:0,dist:1.6,th:1.2,mark:'haru'}],['다리가 길어진 로우 앵글',2,{yaw:15,pitch:-40,dist:1.6,th:0.85,fov:60,mark:'sia'}],['얼굴이 무너진 웜즈아이',2,{yaw:10,pitch:-75,dist:2,th:0.85,fov:60,mark:'moa'}],['어려 보이는 하이 앵글',5,{yaw:15,pitch:55,dist:2.4,th:0.9,fov:50,mark:'haru'}],
 ['바닥이 쏟아진 더치',1,{yaw:25,pitch:0,dist:2.5,th:1,roll:42,mark:'haru'}],['얼굴이 얼룩진 클로즈업',4,{yaw:20,pitch:0,dist:0.9,th:1.48,fov:30,mark:'teacher'}],['좌우가 바뀐 리본',5,{yaw:-40,pitch:0,dist:1.2,th:1.4,fov:35,mark:'moa'}],['관절이 꺾인 포즈',1,{yaw:0,pitch:0,dist:3,th:0.95,mark:'sia',pose:{headTurn:180}}]];
P.p9_order=function(h){var step=0,last=-1;var btn=ctl(h).querySelector('[data-next]');function draw(){var v=V(h);var k=+v.c;if(k!==last){step=0;last=k;}var F=FC[k];var s=svgOf(h,600,320,'실패 진단');bg(s,600,320);
  var o=Object.assign({x0:10,y0:10,W:280,H:300,fov:F[2].fov||40},F[2]);rig(s,o);if(k===5){var g=clipTo(s,10,10,280,300);el('rect',{x:150,y:10,width:140,height:300,fill:'#000',opacity:0.55},g);}
  if(k===6){ktxt(s,150,300,'리본이 보는 사람의 왼쪽에',{size:12,anchor:'middle',fill:C.red,weight:'bold'});}
  FROW.forEach(function(t,i){var y=40+i*50;var done=i<step,hit=done&&i===F[1]-1;var pass=done&&i<F[1]-1;el('rect',{x:310,y:y-22,width:280,height:40,rx:8,fill:hit?'#fdecec':pass?'#e6f4f1':'#f6f8fa',stroke:hit?C.red:pass?C.teal:'#d5dbe2','stroke-width':hit?2.4:1.2},s);wtxt(s,320,y,(hit?'✘ ':pass?'✔ ':'')+t,34,14,{size:12,fill:hit?C.red:C.ink,weight:hit?'bold':'normal'});});
  var found=step>=F[1];out(h).innerHTML=found?'<b>처음 걸린 줄: '+FROW[F[1]-1]+'</b>. 이 조각 하나만 고칩니다. 아래 실패 카드 '+(k+1)+'에서 고치는 문장 조각을 보세요.':'실패 '+(k+1)+' · '+F[0]+' — "다음 줄 확인"을 눌러 위에서부터 점검하세요('+step+' / 5).';btn.disabled=found;}
  btn.addEventListener('click',function(){step++;draw();});allIn(h,draw);draw();};

P.p9_drift=function(h){panelOf(h,600,260,function(s,v){var sc=clamp(0.8-(v.word==='school'?0.35:0.15*(v.pitch>30?1:0))-0.006*v.pitch+(v.age?0.3:0)+(v.bg?0.1:0),0,1);
  var Hh=lerp(48,34,sc),T=230;var x=120;el('circle',{cx:x,cy:20+Hh*0.6,r:Hh*0.55,fill:BC.skin,stroke:BC.line,'stroke-width':2},s);capsule(s,[[x,20+Hh*1.1],[x,20+Hh*1.1+(T-Hh)*0.45]],Hh*0.7,'#c5b6e2',BC.line,1.8);
  capsule(s,[[x-10,20+Hh*1.1+(T-Hh)*0.45],[x-10,20+T]],Hh*0.25,BC.skin,BC.line,1.6);capsule(s,[[x+10,20+Hh*1.1+(T-Hh)*0.45],[x+10,20+T]],Hh*0.25,BC.skin,BC.line,1.6);
  bar(s,260,60,200,'성인으로 읽힘(예시)',sc,0,1,[0.7,1],f2(sc,2));okRow(s,260,110,'옷 이름 대신 소재·형태(preppy look)',v.word==='preppy');okRow(s,260,134,'성인 나이 적음',v.age);okRow(s,260,158,'하이 앵글 30° 이하',v.pitch<=30);okRow(s,260,182,'교실 배경을 옮김',v.bg);
  return '성인으로 읽힘 <b>'+f2(sc,2)+'</b>. '+(sc>=0.7?'교복풍 의상을 입어도 20대 성인 모델로 읽힙니다.':'옷 이름·큰 하이 앵글·나이 빠짐이 겹쳐 설정보다 어려 보입니다.');});};

/* ---------- 선 넘었다 (요청 횟수) ---------- */
P.cross=function(h){var sp=JSON.parse(h.getAttribute('data-spec'));var n=0;var box=ctl(h);box.innerHTML='<button type="button" class="btn" data-go>다음 요청</button> <button type="button" class="btn" data-reset>처음부터</button>';
  var NM={haru:'하루',sia:'시아',moa:'모아',teacher:'작화선생',fruitfly:'감독 초파리',jupanbot:'촬영기사 주판봇'};var L=sp.reqs.length;
  function draw(){var s=svgOf(h,600,240,'요청 횟수 슬레이트');bg(s,600,240);el('rect',{x:20,y:30,width:200,height:150,rx:10,fill:'#2b3038'},s);for(var i=0;i<6;i++)el('rect',{x:20+i*34,y:14,width:30,height:16,fill:i%2?'#fff':'#2b3038',stroke:'#2b3038'},s);
    ktxt(s,120,90,'요청',{size:16,anchor:'middle',fill:'#fff',weight:'bold'});ktxt(s,120,150,String(n),{size:52,anchor:'middle',fill:n>L?'#ff8a7a':'#ffffff',weight:'bold'});ktxt(s,120,205,NM[sp.model]+'의 허용 '+L+'번',{size:13,anchor:'middle',fill:C.ink,weight:'bold'});
    for(var k=0;k<Math.min(n,L+1);k++){var y=30+k*32,lineq=k>=L,cond=k===L-1;var t=lineq?sp.line:sp.reqs[k];var st=lineq?'선 넘었다!':cond?'조건부 OK — "이번이 마지막이에요"':'OK';
      ktxt(s,250,y+12,(k+1)+'. '+t,{size:12.5,fill:lineq?C.red:C.ink,weight:lineq?'bold':'normal'});ktxt(s,580,y+12,st,{size:12,anchor:'end',fill:lineq?C.red:cond?C.orange:C.green,weight:'bold'});}
    var o=out(h);if(n>L)o.innerHTML='<b style="color:#c9302c">'+NM[sp.model]+'</b>: '+sp.scold+'<br><b>촬영기사 박사</b>: '+sp.fix;else if(n===0)o.innerHTML=NM[sp.who]+'의 요청을 하나씩 눌러 보세요. '+NM[sp.model]+'는 '+L+'번까지 받아 줍니다.';else o.innerHTML=n===L?'<b>'+NM[sp.model]+'</b>: 좋아요… 이번이 마지막이에요.':'<b>'+NM[sp.model]+'</b>: OK! 해 볼게요.';
    box.querySelector('[data-go]').disabled=n>L;shots();}
  var ph=document.createElement('div');ph.className='crossshots';ph.style.cssText='display:flex;flex-wrap:wrap;gap:12px;margin:10px 12px 12px';h.parentNode.appendChild(ph);
  function pic(i,cap,red){var k=sp.imgs[i],w='<figure style="margin:0;flex:1 1 220px;max-width:300px">';
    if(sp.have&&sp.have[i]){w+='<div style="position:relative"><img src="'+sp.pre+k+'.webp" alt="'+cap+'" style="width:100%;display:block;border-radius:8px'+(red?';outline:3px solid #c9302c':'')+'">';
      if(red&&sp.marks&&sp.marks.length){w+='<svg viewBox="0 0 100 150" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">';
        sp.marks.forEach(function(m){if(m.t==='o')w+='<ellipse cx="'+m.x+'" cy="'+m.y+'" rx="'+m.r+'" ry="'+(m.r*1.0)+'" fill="none" stroke="#e0201b" stroke-width="1.4"/>';
          else if(m.t==='a')w+='<line x1="'+m.x+'" y1="'+m.y+'" x2="'+m.x2+'" y2="'+m.y2+'" stroke="#e0201b" stroke-width="1.4"/><circle cx="'+m.x2+'" cy="'+m.y2+'" r="1.6" fill="#e0201b"/>';});
        w+='</svg>';}
      w+='</div>';}
    else w+='<div class="ph-img" style="aspect-ratio:2/3;display:flex;align-items:center;justify-content:center;text-align:center;border:2px dashed #c9d1da;border-radius:8px;color:#6b7785;font-size:13px;padding:8px">그림 준비 중 · '+k+'</div>';
    return w+'<figcaption style="font-size:13px;margin-top:4px'+(red?';color:#c9302c;font-weight:bold':'')+'">'+cap+'</figcaption></figure>';}
  function shots(){if(n===0){ph.innerHTML='';return;}
    if(n<=L){ph.innerHTML=pic(n-1,'OK 컷 '+n+' — '+sp.reqs[n-1]);return;}
    var notes='<div style="flex:1 1 100%;background:#fff1f0;border-left:4px solid #c9302c;padding:8px 12px;border-radius:6px;font-size:14px"><b style="color:#c9302c">빨간펜</b> '+sp.pen.map(function(t,i){return (i+1)+'. '+t;}).join('<br>')+(sp.real?'<br><span style="color:#555">실제 결과: '+sp.real+'</span>':'')+'</div>';
    ph.innerHTML=pic(L,'NG 컷 — '+sp.line,true)+pic(L+1,'고친 컷 — 카메라를 옮겨 다시')+notes;}
  box.querySelector('[data-go]').addEventListener('click',function(){n++;draw();});box.querySelector('[data-reset]').addEventListener('click',function(){n=0;draw();});draw();};
