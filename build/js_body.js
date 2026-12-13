/* ===================== 몸 엔진 (14 몸 부품 편) =====================
   마네킹(정면) · 손(손바닥 쪽) · 발(정면) 을 값으로 그린다. 모든 실험 패널이 이 엔진을 쓴다. 값은 설명용 예시값. */
var BC={ink:'#2f3540',skin:'#fff3ea',skin2:'#f6dccb',line:'#3a3f47',guide:'#e0337f',blue:'#2f6fd6',box:'#e9eef5',boxd:'#c9d3df',sil:'#2b3038'};
function lab(s,x,y,t,o){o=o||{};ktxt(s,x,y,t,{size:o.size||13,anchor:o.anchor||'middle',fill:o.fill||C.ink,weight:o.weight||'bold'});}
function rot(x,y,a){var c=Math.cos(rad(a)),n=Math.sin(rad(a));return [x*c-y*n,x*n+y*c];}
function lerp2(a,b,t){return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)];}
function addp(p,q){return [p[0]+q[0],p[1]+q[1]];}
function polar(p,len,ang){/* ang: 0 = 아래, 양수 = 보는 사람 오른쪽으로 돈다 */return [p[0]+Math.sin(rad(ang))*len,p[1]+Math.cos(rad(ang))*len];}
function capsule(s,pts,w,fill,stroke,sw){var d='M'+pts.map(function(p){return P2(p[0],p[1]);}).join(' L');
  el('path',{d:d,fill:'none',stroke:stroke||BC.line,'stroke-width':w+(sw||2.2)*2,'stroke-linecap':'round','stroke-linejoin':'round'},s);
  el('path',{d:d,fill:'none',stroke:fill||BC.skin,'stroke-width':w,'stroke-linecap':'round','stroke-linejoin':'round'},s);}
function ring(s,a,b,w,t,col){/* 선분 a-b 위 t 지점에 둥근 고리 보조선 */var x=lerp(a[0],b[0],t),y=lerp(a[1],b[1],t);var ang=Math.atan2(b[1]-a[1],b[0]-a[0]);var nx=-Math.sin(ang)*w/2,ny=Math.cos(ang)*w/2,dx=Math.cos(ang)*w*0.18,dy=Math.sin(ang)*w*0.18;
  pth(s,'M'+P2(x+nx,y+ny)+' Q'+P2(x+dx,y+dy)+' '+P2(x-nx,y-ny),{stroke:col||BC.guide,w:1.4});}
function quad(s,pts,fill,stroke,w){return el('path',{d:'M'+pts.map(function(p){return P2(p[0],p[1]);}).join(' L')+'Z',fill:fill||BC.box,stroke:stroke||BC.line,'stroke-width':w||1.8,'stroke-linejoin':'round'},s);}
function boxLimb(s,a,b,w0,w1,fill){var ang=Math.atan2(b[1]-a[1],b[0]-a[0]);var nx=-Math.sin(ang),ny=Math.cos(ang);
  quad(s,[[a[0]+nx*w0/2,a[1]+ny*w0/2],[b[0]+nx*w1/2,b[1]+ny*w1/2],[b[0]-nx*w1/2,b[1]-ny*w1/2],[a[0]-nx*w0/2,a[1]-ny*w0/2]],fill||BC.box);
  el('ellipse',{cx:b[0],cy:b[1],rx:w1/2,ry:w1/5,transform:'rotate('+(ang*180/Math.PI-90)+' '+b[0]+' '+b[1]+')',fill:BC.boxd,stroke:BC.line,'stroke-width':1.2},s);}
function jointDot(s,p,r,col){el('circle',{cx:p[0],cy:p[1],r:r,fill:'#fff',stroke:col||BC.line,'stroke-width':1.8},s);}
function headShape(s,c,w,h,tilt,o){o=o||{};var g=el('g',{transform:'rotate('+(tilt||0)+' '+c[0]+' '+c[1]+')'},s);
  var col=o.sil?BC.sil:BC.skin;el('ellipse',{cx:c[0],cy:c[1],rx:w/2,ry:h/2,fill:col,stroke:o.sil?BC.sil:BC.line,'stroke-width':2},g);
  if(!o.sil&&o.cross!==false){ln(g,c[0],c[1]-h/2,c[0],c[1]+h/2,{stroke:BC.guide,w:1.2,op:0.8});ln(g,c[0]-w/2,c[1]+h*(o.eye||0.08),c[0]+w/2,c[1]+h*(o.eye||0.08),{stroke:BC.guide,w:1.2,op:0.8});}
  if(o.mark)hairMark(g,c,w,h,o.mark);return g;}
function hairMark(g,c,w,h,m){/* 캐릭터 고정값을 아주 작게: 하루 번 둘, 모아 리본(왼쪽 귀 = 보는 사람 오른쪽), 박사 안경 */
  if(m==='haru'){el('circle',{cx:c[0]-w*0.22,cy:c[1]-h*0.5,r:w*0.13,fill:'#f2a7c3',stroke:BC.line,'stroke-width':1.2},g);el('circle',{cx:c[0]+w*0.22,cy:c[1]-h*0.5,r:w*0.13,fill:'#f2a7c3',stroke:BC.line,'stroke-width':1.2},g);ln(g,c[0],c[1]-h*0.45,c[0],c[1]-h*0.2,{stroke:'#26306b',w:2.4});}
  if(m==='moa'){el('path',{d:'M'+P2(c[0]+w*0.45,c[1]-h*0.18)+' l8,-6 l0,12 z M'+P2(c[0]+w*0.45,c[1]-h*0.18)+' l-8,-6 l0,12 z',fill:'#fff',stroke:BC.line,'stroke-width':1.2},g);}
  if(m==='doctor'){el('rect',{x:c[0]-w*0.38,y:c[1]-h*0.02,width:w*0.32,height:h*0.14,fill:'none',stroke:C.teal,'stroke-width':1.8,rx:2},g);el('rect',{x:c[0]+w*0.06,y:c[1]-h*0.02,width:w*0.32,height:h*0.14,fill:'none',stroke:C.teal,'stroke-width':1.8,rx:2},g);}
  if(m==='sia'){el('path',{d:'M'+P2(c[0]-w*0.5,c[1])+' Q'+P2(c[0],c[1]-h*0.75)+' '+P2(c[0]+w*0.5,c[1]),fill:'none',stroke:'#20232b','stroke-width':3},g);}}

/* ---------- 마네킹: o = {x, top, T(키 px), heads(등신), sh(어깨너비, 머리 몇 개), hip(골반너비, 머리 몇 개), type, pose, mark, sil}
   pose = {tilt 어깨선 기울기, ptilt 골반선 기울기, shift S자 정도(−1~1), aL·eL 왼팔(보는 사람 왼쪽) 어깨·팔꿈치, aR·eR, lL·kL 왼다리, lR·kR, head 고개 기울기, lean 몸통 앞뒤(정면에선 무시)} */
function figPts(o){var T=o.T,hd=o.heads,Hh=T/hd,top=o.top,x=o.x,po=o.pose||{};var chibi=hd<4.5;
  var headH=Hh,headW=Hh*(chibi?1.02:0.78);
  var shY=top+Hh*(chibi?1.04:1.32),crY=chibi?top+Hh+(T-Hh)*(o.crot||0.5):top+T*(o.crot||0.5),gY=top+T;
  var shift=(po.shift||0)*Hh*0.32;
  var chestC=[x+shift,shY+(crY-shY)*0.22],pelvC=[x-shift*0.8,crY-(crY-shY)*0.12];
  var sw=(o.sh||1.4)*Hh,hw=(o.hip||1.35)*Hh*0.56,hwo=(o.hip||1.35)*Hh;
  var shL=addp(chestC,rot(-sw/2,-(chestC[1]-shY),po.tilt||0)),shR=addp(chestC,rot(sw/2,-(chestC[1]-shY),po.tilt||0));
  var hL=addp(pelvC,rot(-hw/2,(crY-pelvC[1])*0.2,po.ptilt||0)),hR=addp(pelvC,rot(hw/2,(crY-pelvC[1])*0.2,po.ptilt||0));
  var neck=[lerp(shL[0],shR[0],0.5),Math.min(shL[1],shR[1])-Hh*0.12];
  var headC=[neck[0]+(po.headX||0)*Hh,top+headH/2+(neck[1]-Hh*0.12-(top+headH))];headC[1]=Math.min(headC[1],neck[1]-headH*0.42);
  var ua=(crY-shY)*(chibi?0.5:0.52)*(o.arm||1),fa=ua,hand=Hh*(chibi?0.32:0.62);
  var aL=po.aL||8,aR=po.aR||8;var elL=polar(shL,ua,-aL),elR=polar(shR,ua,aR);var wrL=polar(elL,fa,-(aL+(po.eL||0))),wrR=polar(elR,fa,aR+(po.eR||0));
  var haL=polar(wrL,hand,-(aL+(po.eL||0))),haR=polar(wrR,hand,aR+(po.eR||0));
  var leg=gY-Hh*(chibi?0.12:0.2)-hL[1],th=leg*0.5,sh2=leg*0.5;
  var kL=polar(hL,th,-(po.lL||3)),kR=polar(hR,th,po.lR||3);var anL=polar(kL,sh2,-((po.lL||3)+(po.kL||0))),anR=polar(kR,sh2,(po.lR||3)+(po.kR||0));
  var wa=(o.waist||0.72);var wL=addp(lerp2(chestC,pelvC,0.62),rot(-hwo*wa/2,0,((po.tilt||0)+(po.ptilt||0))/2)),wR=addp(lerp2(chestC,pelvC,0.62),rot(hwo*wa/2,0,((po.tilt||0)+(po.ptilt||0))/2));
  var oL=addp(pelvC,rot(-hwo/2,(crY-pelvC[1])*0.05,po.ptilt||0)),oR=addp(pelvC,rot(hwo/2,(crY-pelvC[1])*0.05,po.ptilt||0));
  return {wL:wL,wR:wR,oL:oL,oR:oR,Hh:Hh,headC:headC,headW:headW,headH:headH,neck:neck,shL:shL,shR:shR,chestC:chestC,pelvC:pelvC,hL:hL,hR:hR,elL:elL,elR:elR,wrL:wrL,wrR:wrR,haL:haL,haR:haR,kL:kL,kR:kR,anL:anL,anR:anR,crY:crY,gY:gY,shY:shY,chibi:chibi,tilt:po.head||0,tipL:po.tipL,tipR:po.tipR};}
function foot(s,an,Hh,side,o){o=o||{};var L=Hh*0.36,dir=side<0?-1:1;var lift=o.tip?-Hh*0.1:0;
  var d='M'+P2(an[0]-L*0.32,an[1]-3)+' Q'+P2(an[0]+L*0.6*dir,an[1]+Hh*0.02+lift)+' '+P2(an[0]+L*0.55*dir,an[1]+Hh*0.15+lift)+' L'+P2(an[0]-L*0.35*dir,an[1]+Hh*0.15+lift*0.4)+' Q'+P2(an[0]-L*0.45*dir,an[1]+Hh*0.05)+' '+P2(an[0]-L*0.32,an[1]-3)+'Z';
  el('path',{d:d,fill:o.sil?BC.sil:(o.box?BC.box:BC.skin),stroke:o.sil?BC.sil:BC.line,'stroke-width':1.8,'stroke-linejoin':'round'},s);}
function figure(s,o){var p=figPts(o),t=o.type||'plain',Hh=p.Hh,sil=t==='sil';var lw=p.chibi?(o.T-Hh)*0.12:Hh*0.26,fill=sil?BC.sil:BC.skin,stk=sil?BC.sil:BC.line;
  var torso=[p.shL,p.shR,p.wR,p.oR,[p.hR[0],p.crY-Hh*0.02],[p.pelvC[0],p.crY+Hh*0.06],[p.hL[0],p.crY-Hh*0.02],p.oL,p.wL];
  function L4(i){return [[p.shL,p.elL,p.wrL],[p.shR,p.elR,p.wrR],[p.hL,p.kL,p.anL],[p.hR,p.kR,p.anR]][i];}
  function limb(i){var L=L4(i);
      if(t==='box'){boxLimb(s,L[0],L[1],lw*1.1,lw*0.9);boxLimb(s,L[1],L[2],lw*0.9,lw*0.7);jointDot(s,L[1],lw*0.42);}
      else if(t==='bone'){ln(s,L[0][0],L[0][1],L[1][0],L[1][1],{w:2.2});ln(s,L[1][0],L[1][1],L[2][0],L[2][1],{w:2.2});jointDot(s,L[0],lw*0.34);jointDot(s,L[1],lw*0.34);jointDot(s,L[2],lw*0.26);}
      else{capsule(s,[L[0],L[1],L[2]],i<2?lw*0.82:lw*1.05,fill,stk,sil?0:2);
        if(t==='balance'){[0.35,0.7].forEach(function(tt){ring(s,L[0],L[1],i<2?lw*0.82:lw*1.05,tt);ring(s,L[1],L[2],i<2?lw*0.8:lw,tt);});jointDot(s,L[1],lw*0.36);}}
      if(i<2){var H=i?[p.wrR,p.haR]:[p.wrL,p.haL];if(t==='bone')el('ellipse',{cx:lerp(H[0][0],H[1][0],0.5),cy:lerp(H[0][1],H[1][1],0.5),rx:lw*0.32,ry:Hh*0.2,fill:'#fff',stroke:BC.line,'stroke-width':1.6},s);else capsule(s,[H[0],H[1]],lw*0.7,fill,stk,sil?0:1.8);}
      else foot(s,i===2?p.anL:p.anR,Hh,i===2?-1:1,{sil:sil,box:t==='box',tip:i===2?p.tipL:p.tipR});}
  function legs(){limb(2);limb(3);}function arms(){limb(0);limb(1);}function limbs(){legs();arms();}
  if(t==='bone'){ln(s,p.neck[0],p.neck[1],p.pelvC[0],p.pelvC[1],{w:2.2});ln(s,p.shL[0],p.shL[1],p.shR[0],p.shR[1],{w:2.2});ln(s,p.hL[0],p.hL[1],p.hR[0],p.hR[1],{w:2.2});
    heart(s,p.chestC[0],p.chestC[1]+Hh*0.12,Hh*0.62,false);heart(s,p.pelvC[0],p.pelvC[1]-Hh*0.04,Hh*0.52,true);limbs();}
  else if(t==='box'){legs();var mid=[lerp(p.shL[0],p.hL[0],0.6),lerp(p.shL[1],p.hL[1],0.6)],mid2=[lerp(p.shR[0],p.hR[0],0.6),lerp(p.shR[1],p.hR[1],0.6)];
    quad(s,[p.shL,p.shR,mid2,mid]);quad(s,[[mid[0]+2,mid[1]+Hh*0.06],[mid2[0]-2,mid2[1]+Hh*0.06],p.hR,[p.pelvC[0],p.crY+Hh*0.04],p.hL]);
    quad(s,[p.shR,[p.shR[0]+lw*0.35,p.shR[1]+Hh*0.12],[mid2[0]+lw*0.3,mid2[1]],mid2],BC.boxd);
    ln(s,lerp(p.shL[0],p.shR[0],0.5),p.shL[1],lerp(mid[0],mid2[0],0.5),mid[1],{stroke:BC.guide,w:1.2});ln(s,lerp(p.shL[0],mid[0],0.5),lerp(p.shL[1],mid[1],0.5),lerp(p.shR[0],mid2[0],0.5),lerp(p.shR[1],mid2[1],0.5),{stroke:BC.guide,w:1.2});arms();}
  else{legs();el('path',{d:'M'+torso.map(function(q){return P2(q[0],q[1]);}).join(' L')+'Z',fill:fill,stroke:stk,'stroke-width':2.2,'stroke-linejoin':'round'},s);
    if(t==='balance'){var a=[lerp(p.shL[0],p.hL[0],0.42),lerp(p.shL[1],p.hL[1],0.42)],b=[lerp(p.shR[0],p.hR[0],0.42),lerp(p.shR[1],p.hR[1],0.42)],c2=[lerp(p.shL[0],p.hL[0],0.7),lerp(p.shL[1],p.hL[1],0.7)],d2=[lerp(p.shR[0],p.hR[0],0.7),lerp(p.shR[1],p.hR[1],0.7)];
      pth(s,'M'+P2(a[0],a[1])+' Q'+P2((a[0]+b[0])/2,(a[1]+b[1])/2+Hh*0.12)+' '+P2(b[0],b[1]),{stroke:BC.guide,w:1.4});pth(s,'M'+P2(c2[0],c2[1])+' Q'+P2((c2[0]+d2[0])/2,(c2[1]+d2[1])/2+Hh*0.1)+' '+P2(d2[0],d2[1]),{stroke:BC.guide,w:1.4});
      ln(s,p.neck[0],p.neck[1]+Hh*0.12,p.pelvC[0],p.crY,{stroke:BC.guide,w:1.2,op:0.8});}
    arms();}
  capsule(s,[[p.neck[0],p.neck[1]-Hh*0.08],[p.neck[0],p.neck[1]+Hh*0.12]],lw*0.62,fill,stk,sil?0:2);
  headShape(s,p.headC,p.headW,p.headH,p.tilt,{sil:sil,mark:o.mark,cross:t!=='sil'});
  return p;}
function heart(s,x,y,w,inv){var h=w*0.8,k=inv?-1:1;var d='M'+P2(x,y-k*h*0.25)+' C'+P2(x-w*0.15,y-k*h*0.62)+' '+P2(x-w*0.55,y-k*h*0.45)+' '+P2(x-w*0.45,y)+' C'+P2(x-w*0.35,y+k*h*0.3)+' '+P2(x-w*0.1,y+k*h*0.42)+' '+P2(x,y+k*h*0.55)+' C'+P2(x+w*0.1,y+k*h*0.42)+' '+P2(x+w*0.35,y+k*h*0.3)+' '+P2(x+w*0.45,y)+' C'+P2(x+w*0.55,y-k*h*0.45)+' '+P2(x+w*0.15,y-k*h*0.62)+' '+P2(x,y-k*h*0.25)+'Z';
  el('path',{d:d,fill:'#d7dde5',stroke:BC.line,'stroke-width':1.8},s);}
function axisLine(s,p,col){var a=[p.headC[0],p.headC[1]],b=p.chestC,c=[p.pelvC[0],p.pelvC[1]],d=[(p.anL[0]+p.anR[0])/2,(p.anL[1]+p.anR[1])/2];
  pth(s,'M'+P2(a[0],a[1])+' C'+P2(b[0],b[1])+' '+P2(c[0],c[1])+' '+P2(d[0],d[1]),{stroke:col||C.blue,w:3.2,op:0.85});}
function headStack(s,x,top,Hh,n,col){for(var i=0;i<Math.ceil(n);i++){var hh=Math.min(1,n-i);el('ellipse',{cx:x,cy:top+Hh*i+Hh*hh/2,rx:Hh*0.36,ry:Hh*hh/2-1,fill:'none',stroke:col||C.green,'stroke-width':1.6},s);ktxt(s,x,top+Hh*i+Hh*hh/2+4,String(i+1),{size:11,anchor:'middle',fill:col||C.green});}}

/* ---------- 손 (손바닥 쪽, 엄지가 보는 사람 왼쪽): o = {w 손바닥 가로/세로, fl 가운뎃손가락/손바닥, seg 손가락 마디 비, tr 엄지 마디 비(뿌리→끝), spread 벌림, male, mitten, grid, round} */
var FINF=[0.9,1,0.94,0.74],ARCH=[0.06,0,0.04,0.13];
function handPts(cx,wy,Lp,o){var pw=Lp*(o.w||0.86),top=wy-Lp,left=cx-pw/2,Lm=Lp*(o.fl||0.95);var seg=o.seg||[1,1,1],ss=seg[0]+seg[1]+seg[2];var F=[];
  for(var i=0;i<4;i++){var bx=left+(i+0.5)*pw/4,by=top+ARCH[i]*Lp*(o.arch==null?1:o.arch)+(o.fdrop||0)*Lp;var L=Lm*FINF[i]*(i===3&&o.pinky?o.pinky:1)*(i===1&&o.mid?o.mid:1);var ang=180-(i-1.4)*(o.spread==null?4:o.spread);
    var j1=polar([bx,by],L*seg[0]/ss,ang),j2=polar(j1,L*seg[1]/ss,ang),tip=polar(j2,L*seg[2]/ss,ang);F.push({b:[bx,by],j1:j1,j2:j2,tip:tip,w:pw/4*(o.male?0.86:0.8)});}
  var tr=o.tr||[2,1,1],ts=tr[0]+tr[1]+tr[2],TL=Lp*(o.tl||1.05),ta=180+(o.thumbAng==null?28:o.thumbAng);var tb=[left+pw*0.16,wy-Lp*0.2];
  var t1=polar(tb,TL*tr[0]/ts,ta),t2=polar(t1,TL*tr[1]/ts,ta-8),tt=polar(t2,TL*tr[2]/ts,ta-14);
  return {pw:pw,top:top,left:left,F:F,T:{b:tb,j1:t1,j2:t2,tip:tt,w:pw*0.28}};}
function hand(s,cx,wy,Lp,o){o=o||{};var h=handPts(cx,wy,Lp,o),r=(o.round==null?0.5:o.round)*h.pw*0.32;
  /* 손목 */capsule(s,[[cx,wy+Lp*0.3],[cx,wy-2]],h.pw*(o.male?0.62:0.52),BC.skin,BC.line,2);
  /* 엄지 */capsule(s,[h.T.b,h.T.j1,h.T.j2,h.T.tip],h.T.w,BC.skin,BC.line,2);
  if(o.mitten){var a=h.F[0],d=h.F[3];var tipY=Math.min.apply(null,h.F.map(function(f){return f.tip[1];}));
    el('path',{d:'M'+P2(a.b[0]-a.w/2,a.b[1]+4)+' L'+P2(a.tip[0]-a.w/2,a.tip[1]+a.w*0.3)+' Q'+P2(cx,tipY-Lp*0.25)+' '+P2(d.tip[0]+d.w/2,d.tip[1]+d.w*0.3)+' L'+P2(d.b[0]+d.w/2,d.b[1]+4)+'Z',fill:BC.skin,stroke:BC.line,'stroke-width':2.2},s);
    h.F.forEach(function(f,i){if(i)ln(s,(h.F[i-1].b[0]+f.b[0])/2,(h.F[i-1].b[1]+f.b[1])/2,(h.F[i-1].tip[0]+f.tip[0])/2,(h.F[i-1].tip[1]+f.tip[1])/2+6,{stroke:BC.guide,w:1.3,op:0.9});});}
  else h.F.forEach(function(f){capsule(s,[f.b,f.j1,f.j2,f.tip],f.w,BC.skin,BC.line,2);});
  el('rect',{x:h.left,y:h.top,width:h.pw,height:Lp,rx:r,ry:r,fill:BC.skin,stroke:BC.line,'stroke-width':2.2},s);
  if(o.grid){[1,2].forEach(function(k){ln(s,h.left+3,h.top+Lp*k/3,h.left+h.pw-3,h.top+Lp*k/3,{stroke:C.blue,w:1.5});});[1,2].forEach(function(k){ln(s,h.left+h.pw*k/3,h.top+Lp/3,h.left+h.pw*k/3,h.top+Lp-3,{stroke:C.blue,w:1.5});});}
  if(o.joints&&!o.mitten){var rows=[['b',BC.blue],['j1',C.purple],['j2',BC.guide]];rows.forEach(function(rw){var pts=h.F.map(function(f){return f[rw[0]];});pth(s,'M'+pts.map(function(q){return P2(q[0],q[1]);}).join(' L'),{stroke:rw[1],w:2.4,op:0.9});pts.forEach(function(q){el('circle',{cx:q[0],cy:q[1],r:3.2,fill:rw[1]},s);});});}
  return h;}
