/* ===================== 카메라 엔진 (15 카메라 앵글 편) =====================
   인물(마네킹)은 그대로 두고 카메라만 옮긴다. 단위: 미터. 인물은 +z 쪽(정면)을 본다.
   카메라 값 = 옆 회전 yaw(°, 0 = 정면, 90 = 인물의 왼쪽 옆, 180 = 뒤) · 위아래 pitch(°, + = 위에서 내려다봄) · 거리 dist(m) · 화각 fov(세로 °) · 기울기 roll(°, 더치 앵글) */
var HEAD=0.23,TALL=1.62;
function v3(x,y,z){return [x,y,z];}
function vsub(a,b){return [a[0]-b[0],a[1]-b[1],a[2]-b[2]];}
function vadd(a,b){return [a[0]+b[0],a[1]+b[1],a[2]+b[2]];}
function vmul(a,k){return [a[0]*k,a[1]*k,a[2]*k];}
function vdot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2];}
function vcross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function vnorm(a){var l=Math.hypot(a[0],a[1],a[2])||1;return [a[0]/l,a[1]/l,a[2]/l];}
/* 자세: 관절 좌표(m). pose = {arm:'down'|'reach'|'up'|'hip'|'wave', lean, twist(몸통 돌림 °), headTurn(고개 돌림 °), sit} */
function bodyJ(pose){pose=pose||{};var J={};var tw=rad(pose.twist||0);function R(p){var c=Math.cos(tw),s=Math.sin(tw);return [p[0]*c+p[2]*s,p[1],-p[0]*s+p[2]*c];}
  J.head=[0,1.505,0];J.neck=[0,1.37,0];J.chest=R([0,1.2,0.02]);J.pelv=[0,0.9,0];
  J.shL=R([0.19,1.33,0]);J.shR=R([-0.19,1.33,0]);J.hipL=[0.1,0.88,0];J.hipR=[-0.1,0.88,0];
  J.knL=[0.1,0.48,0.02];J.knR=[-0.1,0.48,0.02];J.anL=[0.1,0.08,-0.01];J.anR=[-0.1,0.08,-0.01];J.toL=[0.12,0.02,0.13];J.toR=[-0.12,0.02,0.13];
  var a=pose.arm||'down';
  if(a==='down'){J.elL=R([0.23,1.06,-0.01]);J.elR=R([-0.23,1.06,-0.01]);J.wrL=R([0.24,0.81,0.03]);J.wrR=R([-0.24,0.81,0.03]);}
  if(a==='reach'){J.elL=R([0.23,1.06,-0.01]);J.wrL=R([0.24,0.81,0.03]);J.elR=R([-0.17,1.3,0.28]);J.wrR=R([-0.14,1.32,0.55]);}
  if(a==='up'){J.elL=R([0.27,1.6,0]);J.elR=R([-0.27,1.6,0]);J.wrL=R([0.3,1.86,0.02]);J.wrR=R([-0.3,1.86,0.02]);}
  if(a==='hip'){J.elL=R([0.36,1.1,-0.04]);J.elR=R([-0.36,1.1,-0.04]);J.wrL=R([0.13,0.93,0.04]);J.wrR=R([-0.13,0.93,0.04]);}
  if(a==='wave'){J.elL=R([0.23,1.06,-0.01]);J.wrL=R([0.24,0.81,0.03]);J.elR=R([-0.36,1.3,0.02]);J.wrR=R([-0.38,1.58,0.04]);}
  if(pose.sit){J.pelv=[0,0.48,0];J.hipL=[0.1,0.46,0];J.hipR=[-0.1,0.46,0];J.knL=[0.11,0.5,0.42];J.knR=[-0.11,0.5,0.42];J.anL=[0.11,0.08,0.44];J.anR=[-0.11,0.08,0.44];J.toL=[0.12,0.02,0.56];J.toR=[-0.12,0.02,0.56];
    ['head','neck','chest','shL','shR','elL','elR','wrL','wrR'].forEach(function(k){J[k]=[J[k][0],J[k][1]-0.42,J[k][2]];});}
  if(pose.lean){var L=rad(pose.lean);['head','neck','chest','shL','shR','elL','elR','wrL','wrR'].forEach(function(k){var p=J[k],dy=p[1]-J.pelv[1];J[k]=[p[0],J.pelv[1]+dy*Math.cos(L),p[2]+dy*Math.sin(L)];});}
  J.hfwd=vnorm(R([Math.sin(rad(pose.headTurn||0)),0,Math.cos(rad(pose.headTurn||0))]));return J;}
/* 카메라 */
function camOf(o){var th=o.th==null?1.0:o.th;var T=[0,th,0];var y=rad(o.yaw||0),p=rad(o.pitch||0),d=Math.max(0.3,o.dist||3);
  var C=[T[0]+d*Math.sin(y)*Math.cos(p),T[1]+d*Math.sin(p),T[2]+d*Math.cos(y)*Math.cos(p)];
  var f=vnorm(vsub(T,C));var up=[0,1,0];if(Math.abs(vdot(f,up))>0.999)up=[0,0,-1];var r=vnorm(vcross(f,up));var u=vcross(r,f);
  var rl=rad(o.roll||0),cr=Math.cos(rl),sr=Math.sin(rl);var r2=vadd(vmul(r,cr),vmul(u,sr)),u2=vadd(vmul(u,cr),vmul(r,-sr));
  var W=o.W||400,H=o.H||300,F=(H/2)/Math.tan(rad((o.fov||35)/2));
  return {C:C,f:f,r:r2,u:u2,F:F,W:W,H:H,x0:o.x0||0,y0:o.y0||0,
    pr:function(P){var q=vsub(P,C);var z=vdot(q,f);z=Math.max(0.05,z);return [this.x0+W/2+F*vdot(q,r2)/z,this.y0+H/2-F*vdot(q,u2)/z,z];}};}
var SEGS=[['neck','head',0.1],['chest','neck',0.09],['pelv','chest',0.15],['shL','shR',0.11],['shL','elL',0.07],['elL','wrL',0.06],['shR','elR',0.07],['elR','wrR',0.06],['hipL','hipR',0.15],['hipL','knL',0.1],['knL','anL',0.075],['anL','toL',0.06],['hipR','knR',0.1],['knR','anR',0.075],['anR','toR',0.06]];
/* rig: 카메라 화면을 그린다. o = 카메라 값 + {x0,y0,W,H,pose,mark,grid,horizon,col} → 측정값 */
function rig(s,o){var cam=camOf(o),J=bodyJ(o.pose);var W=cam.W,H=cam.H,x0=cam.x0,y0=cam.y0;
  frame(s,x0,y0,W,H,{fill:'#ffffff',w:2,stroke:C.navy});var g=clipTo(s,x0,y0,W,H);
  /* 땅의 격자와 지평선 */
  if(o.grid!==false){for(var gx=-2;gx<=2;gx+=0.5){var a=cam.pr([gx,0,-2]),b=cam.pr([gx,0,2]);if(a[2]>0.06&&b[2]>0.06)ln(g,a[0],a[1],b[0],b[1],{stroke:'#e3e8ee',w:1});}
    for(var gz=-2;gz<=2;gz+=0.5){var a2=cam.pr([-2,0,gz]),b2=cam.pr([2,0,gz]);if(a2[2]>0.06&&b2[2]>0.06)ln(g,a2[0],a2[1],b2[0],b2[1],{stroke:'#e3e8ee',w:1});}}
  var hz=null;if(o.horizon!==false){var far=vadd(cam.C,vmul(vnorm([cam.f[0],0,cam.f[2]]),400));far[1]=cam.C[1];var hp=cam.pr(far);if(Math.abs(cam.f[1])<0.98){hz=hp[1];var hd=vnorm([cam.f[0],0,cam.f[2]]),side=vnorm(vcross(hd,[0,1,0]));var h1=cam.pr(vadd(far,vmul(side,-600))),h2=cam.pr(vadd(far,vmul(side,600)));ln(g,h1[0],h1[1],h2[0],h2[1],{stroke:C.orange,w:1.4,dash:'6 4',op:0.8});}}
  /* 그림자 */
  var sh=cam.pr([0,0,0.03]);el('ellipse',{cx:sh[0],cy:sh[1],rx:Math.max(2,cam.F*0.28/sh[2]),ry:Math.max(1,cam.F*0.28/sh[2]*Math.abs(Math.sin(Math.asin(clamp(-cam.f[1],-1,1))))+1),fill:'#e9edf2'},g);
  /* 몸 조각을 깊이 순서로 */
  var segs=o.head?SEGS.filter(function(q){return q[1]==='head'||q[0]==='chest'&&q[1]==='neck'||q[0]==='shL'&&q[1]==='shR';}):SEGS;var items=segs.map(function(q){var a=cam.pr(J[q[0]]),b=cam.pr(J[q[1]]);return {z:(a[2]+b[2])/2,draw:function(){var w=cam.F*q[2]/((a[2]+b[2])/2);capsule(g,[[a[0],a[1]],[b[0],b[1]]],Math.max(1.5,w),o.col||BC.skin,BC.line,1.6);}};});
  var hc=cam.pr(J.head);items.push({z:hc[2],draw:function(){drawHead(g,cam,J,o.mark);}});
  items.sort(function(a,b){return b.z-a.z;}).forEach(function(it){it.draw();});
  /* 측정 */
  var top=cam.pr([0,TALL,0]),chin=cam.pr([0,1.39,0.03]),eye=cam.pr([0,1.5,0.09]),ch=cam.pr(J.chest),pl=cam.pr(J.pelv),kn=cam.pr(J.knL),ft=cam.pr([0,0,0.05]);
  var headPx=Math.abs(chin[1]-top[1]),figPx=Math.hypot(ft[0]-top[0],ft[1]-top[1]),legPx=Math.hypot(ft[0]-pl[0],ft[1]-pl[1]);
  function inF(p){return p[0]>=x0-2&&p[0]<=x0+W+2&&p[1]>=y0-2&&p[1]<=y0+H+2&&p[2]>0.1;}
  var shot;if(inF(ft)&&inF(top)){shot=figPx<0.42*H?'롱샷':'풀샷';}else if(inF(kn)&&inF(top))shot='니샷';else if(inF(pl)&&inF(eye))shot='미디엄 샷';else if(inF(ch)&&inF(eye))shot='바스트 샷';else if(inF(chin)&&inF(eye))shot='클로즈업';else shot='극단적 클로즈업';
  var fz=cam.pr([0,1.62,0])[2],cz=cam.pr([0,1.39,0.06])[2];
  return {cam:cam,J:J,headPx:headPx,figPx:figPx,legPx:legPx,app:figPx/Math.max(1,headPx),shot:shot,horizon:hz,
    chinS:1/cz,foreS:1/fz,chinOverFore:fz/cz,footOverHead:(cam.pr([0,1.5,0])[2])/(ft[2]),inF:inF,top:top,ft:ft,eye:eye};}
function drawHead(g,cam,J,mark){var c=cam.pr(J.head),R=cam.F*0.115/c[2];var fwd=J.hfwd;var toCam=vnorm(vsub(cam.C,J.head));var facing=vdot(fwd,toCam);
  var hair={haru:'#f2a7c3',sia:'#22252d',moa:'#d8c7ad',teacher:'#1f2b4d',doctor:'#3a3f47'}[mark]||'#9aa5b1';
  /* 얼굴의 오른쪽 방향(인물 기준) */
  var side=vnorm(vcross([0,1,0],fwd));/* 인물의 왼쪽 = +x 정면일 때 */
  function at(dx,dy,dz){var p=vadd(J.head,vadd(vadd(vmul(side,dx),[0,dy,0]),vmul(fwd,dz)));return cam.pr(p);}
  /* 뒷머리(덩어리) */
  var back=at(0,0.02,-0.03);el('ellipse',{cx:back[0],cy:back[1],rx:R*1.08,ry:R*1.12,fill:hair,stroke:BC.line,'stroke-width':1.6},g);
  el('ellipse',{cx:c[0],cy:c[1]+R*0.08,rx:R*0.92,ry:R*1.02,fill:facing>-0.35?BC.skin:hair,stroke:BC.line,'stroke-width':1.6},g);
  if(facing>-0.3){[[-0.042,0.01],[0.042,0.01]].forEach(function(e){var n=vdot(vnorm(vadd(vmul(side,e[0]*4),fwd)),toCam);if(n>0.05){var p=at(e[0],e[1],0.1);el('ellipse',{cx:p[0],cy:p[1],rx:Math.max(1,R*0.14*n),ry:Math.max(1,R*0.2),fill:'#2c3550'},g);}});
    var no=at(0,-0.02,0.118);el('circle',{cx:no[0],cy:no[1],r:Math.max(0.8,R*0.05),fill:'#d9a48c'},g);
    var m1=at(-0.025,-0.055,0.105),m2=at(0.025,-0.055,0.105);if(facing>0.1)ln(g,m1[0],m1[1],m2[0],m2[1],{stroke:'#a0505a',w:Math.max(1,R*0.06)});
    var fr=at(0,0.09,0.08);el('ellipse',{cx:fr[0],cy:fr[1],rx:R*0.85,ry:R*0.32,fill:hair,opacity:0.95},g);}
  if(mark==='haru'){[-0.06,0.06].forEach(function(dx){var b=at(dx,0.12,-0.01);el('circle',{cx:b[0],cy:b[1],r:R*0.32,fill:hair,stroke:BC.line,'stroke-width':1.3},g);});if(facing>0){var st=at(0,0.1,0.1),st2=at(0,0.04,0.115);ln(g,st[0],st[1],st2[0],st2[1],{stroke:'#26306b',w:Math.max(1.5,R*0.1)});}}
  if(mark==='moa'){var rb=at(0.115,0.04,0);el('path',{d:'M'+P2(rb[0],rb[1])+' l'+(R*0.35)+','+(-R*0.25)+' l0,'+(R*0.5)+' z M'+P2(rb[0],rb[1])+' l'+(-R*0.35)+','+(-R*0.25)+' l0,'+(R*0.5)+' z',fill:'#fff',stroke:BC.line,'stroke-width':1.2},g);
    var hb1=at(-0.1,0.09,0.02),hb2=at(0.1,0.09,0.02);ln(g,hb1[0],hb1[1],hb2[0],hb2[1],{stroke:'#ffffff',w:Math.max(2,R*0.18)});}
  if(mark==='teacher'){var pe=at(-0.118,0.02,0.01),pe2=at(-0.118,0.08,-0.04);ln(g,pe[0],pe[1],pe2[0],pe2[1],{stroke:'#e5b52a',w:Math.max(1.5,R*0.1)});}
  if(mark==='doctor'&&facing>0){var g1=at(-0.04,0.01,0.11),g2=at(0.04,0.01,0.11);[g1,g2].forEach(function(q){el('rect',{x:q[0]-R*0.2,y:q[1]-R*0.11,width:R*0.4,height:R*0.22,fill:'none',stroke:C.teal,'stroke-width':1.4},g);});}}
function camTag(s,x,y,o){ktxt(s,x,y,'옆 '+f2(o.yaw||0,0)+'° · 위아래 '+(o.pitch>0?'+':'')+f2(o.pitch||0,0)+'° · 거리 '+f2(o.dist,1)+'m'+(o.roll?' · 기울기 '+f2(o.roll,0)+'°':''),{size:11.5,fill:C.navy,weight:'bold'});}
/* 작은 카메라 지도: 위에서 본 인물과 카메라 */
function camMap(s,x,y,R,o){el('circle',{cx:x,cy:y,r:R,fill:'#f6f8fa',stroke:'#d5dbe2'},s);el('circle',{cx:x,cy:y,r:6,fill:C.ink},s);ln(s,x,y,x,y+12,{stroke:C.ink,w:2});
  var a=rad(o.yaw||0),k=clamp((o.dist||3)/6,0.15,1);var cx=x+Math.sin(a)*R*k,cy=y+Math.cos(a)*R*k;el('rect',{x:cx-7,y:cy-5,width:14,height:10,rx:2,fill:C.orange,transform:'rotate('+(-(o.yaw||0))+' '+cx+' '+cy+')'},s);ln(s,cx,cy,x,y,{stroke:C.orange,w:1.2,dash:'4 3'});
  ktxt(s,x,y+R+14,'위에서 본 카메라 위치',{size:11,anchor:'middle',fill:C.muted});}
/* 카메라 옆모습 지도: 높이(피치) */
function pitchMap(s,x,y,R,o){ln(s,x-R,y,x+R,y,{stroke:'#d5dbe2',w:1.4});ln(s,x,y,x,y-50,{stroke:C.ink,w:4});el('circle',{cx:x,cy:y-56,r:7,fill:C.ink},s);
  var p=rad(o.pitch||0),k=clamp((o.dist||3)/6,0.2,1);var cx=x+Math.cos(p)*R*k,cy=y-30-Math.sin(p)*R*k;el('rect',{x:cx-7,y:cy-5,width:14,height:10,rx:2,fill:C.orange},s);ln(s,cx,cy,x,y-30,{stroke:C.orange,w:1.2,dash:'4 3'});
  ktxt(s,x,y+16,'옆에서 본 카메라 높이',{size:11,anchor:'middle',fill:C.muted});}
