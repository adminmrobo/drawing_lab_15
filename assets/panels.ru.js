/* 구조 먼저 그리기 연구실 15 · 카메라 앵글 편 — 실험 패널 모음 (외부 라이브러리 없음) */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var C={teal:'#0f8f84',orange:'#e8731a',navy:'#1e2f6e',blue:'#2458d6',green:'#13733a',red:'#c9302c',purple:'#6b4fb0',grid:'#e3e8ee',muted:'#5b6874',ink:'#16212b'};
var KFONT='"IBM Plex Sans KR","Malgun Gothic","Noto Sans KR",sans-serif';
var RM=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var P={};

/* ---------- 공용 도구 ---------- */
function el(tag,a,parent){var e=document.createElementNS(NS,tag);for(var k in a){if(a[k]!=null)e.setAttribute(k,a[k]);}if(parent)parent.appendChild(e);return e;}
function ktxt(p,x,y,s,a){a=a||{};var t=el('text',{x:x,y:y,'font-size':a.size||13,fill:a.fill||C.muted,'font-family':KFONT,'text-anchor':a.anchor||'start','font-weight':a.weight||'normal'},p);t.textContent=s;return t;}
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Рисунок опыта: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Рисунок опыта: '+noteOf(h));h.appendChild(c);return c;}
function out(h){return h.parentNode.querySelector('.readout');}
function ctl(h){return h.parentNode.querySelector('.ctrl');}
function f2(v,d){d=d==null?2:d;if(d===0)return String(Math.round(v));var m=Math.pow(10,d);var s=(Math.round(v*m)/m).toFixed(d);s=s.replace(/\.?0+$/,'');if(s==='-0')s='0';return s;}
function num(v,d){return v<0?'−'+f2(-v,d):f2(v,d);}
function clamp(v,a,b){return Math.max(a,Math.min(b,v));}
function lerp(a,b,t){return a+(b-a)*t;}
function hex(c){c=c.replace('#','');return[parseInt(c.substr(0,2),16),parseInt(c.substr(2,2),16),parseInt(c.substr(4,2),16)];}
function rgb(a){return 'rgb('+a.map(function(v){return Math.round(clamp(v,0,255));}).join(',')+')';}
function mix(c1,c2,t){var a=hex(c1),b=hex(c2);return rgb([lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)]);}
function shade(c,k){var a=hex(c);return rgb([a[0]*k,a[1]*k,a[2]*k]);}
function rad(d){return d*Math.PI/180;}
function seg(h,sel,cb){var bs=ctl(h).querySelectorAll(sel);bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b);});});}
function rng(seed){var s=seed>>>0||1;return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function onIn(inp,f){inp.addEventListener('input',f);}
function svgPt(s,e){var m=s.getScreenCTM().inverse();var q=s.createSVGPoint();q.x=e.clientX;q.y=e.clientY;return q.matrixTransform(m);}

function board(el_,items){el_.innerHTML=items.map(function(it){return '<div class="'+(it[2]?'good':'bad')+'"><span>'+it[0]+'</span><b>'+it[1]+'</b></div>';}).join('');}
function say(el_,lines){el_.innerHTML=lines.map(function(l){return '<div class="line"><img src="../assets/chars/'+l[0]+'_'+l[1]+'.webp" alt="" width="48" height="48"><div class="bub"><b>'+l[2]+'</b>'+l[3]+'</div></div>';}).join('');}
function missions(el_,state,touched){el_.querySelectorAll('li').forEach(function(li,i){if(touched&&state[i])li.classList.add('done');});}
var DONE={};
var PC={ink:'#3a3f47',soft:'#9aa5b1',guide:'#e0337f',paper:'#ffffff',hot:'#e8731a',fill:'#dfe6ee'};
function pth(s,d,a){a=a||{};return el('path',{d:d,fill:a.fill||'none',stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-linejoin':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function ln(s,x1,y1,x2,y2,a){a=a||{};return el('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:a.stroke||PC.ink,'stroke-width':a.w||2,'stroke-linecap':'round','stroke-dasharray':a.dash||null,opacity:a.op==null?null:a.op},s);}
function P2(x,y){return x.toFixed(1)+','+y.toFixed(1);}
function wrapT(t,n){var out=[],cur='';t.split(' ').forEach(function(w){if((cur+' '+w).trim().length>n&&cur){out.push(cur);cur=w;}else cur=(cur?cur+' ':'')+w;});if(cur)out.push(cur);var o2=[];out.forEach(function(l){while(l.length>n+2){o2.push(l.slice(0,n));l=l.slice(n);}o2.push(l);});return o2;}
function wtxt(s,x,y,t,n,lh,a){wrapT(t,n).forEach(function(l,i){ktxt(s,x,y+i*lh,l,a);});}
function pick(h,sel){return ctl(h).querySelector(sel);}
function rv(h,name){var e=pick(h,'[name='+name+']');return e?(e.type==='checkbox'?e.checked:(e.tagName==='SELECT'?e.value:+e.value)):null;}
function allIn(h,f){ctl(h).querySelectorAll('input,select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function bg(s,W,H){el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);}
function seg2(h,cb){var bs=ctl(h).querySelectorAll('button[data-v]');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('on');});b.classList.add('on');cb(b.dataset.v);});});}
function verdict(ok,txt){return '<span style="color:'+(ok?C.green:C.red)+';font-weight:700">'+(ok?'✔ ':'⚠ ')+txt+'</span>';}
function frame(s,x,y,w,h,a){a=a||{};return el('rect',{x:x,y:y,width:w,height:h,fill:a.fill||PC.paper,stroke:a.stroke||PC.ink,'stroke-width':a.w||1.6,rx:a.rx||0},s);}
var CLIPN=0;
function clipTo(s,x,y,w,h){var id='cl'+(++CLIPN)+'_'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);var c=el('clipPath',{id:id},d);el('rect',{x:x,y:y,width:w,height:h},c);return el('g',{'clip-path':'url(#'+id+')'},s);}
function arrow(s,x1,y1,x2,y2,a){a=a||{};var col=a.stroke||PC.ink,w=a.w||2.4,ang=Math.atan2(y2-y1,x2-x1),L=a.head||10;
  if(a.hollow){var nx=-Math.sin(ang)*w*1.6,ny=Math.cos(ang)*w*1.6;var bx=x2-Math.cos(ang)*L,by=y2-Math.sin(ang)*L;
    el('path',{d:'M'+P2(x1+nx,y1+ny)+' L'+P2(bx+nx,by+ny)+' L'+P2(bx+nx*2.6,by+ny*2.6)+' L'+P2(x2,y2)+' L'+P2(bx-nx*2.6,by-ny*2.6)+' L'+P2(bx-nx,by-ny)+' L'+P2(x1-nx,y1-ny)+'Z',fill:'#fff',stroke:col,'stroke-width':1.8,'stroke-linejoin':'round'},s);return;}
  ln(s,x1,y1,x2-Math.cos(ang)*L*0.6,y2-Math.sin(ang)*L*0.6,{stroke:col,w:w,dash:a.dash});
  el('path',{d:'M'+P2(x2,y2)+' L'+P2(x2-Math.cos(ang-0.45)*L,y2-Math.sin(ang-0.45)*L)+' L'+P2(x2-Math.cos(ang+0.45)*L,y2-Math.sin(ang+0.45)*L)+'Z',fill:col},s);}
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
  var shot;if(inF(ft)&&inF(top)){shot=figPx<0.42*H?'дальний план':'общий план';}else if(inF(kn)&&inF(top))shot='по колено';else if(inF(pl)&&inF(eye))shot='средний план';else if(inF(ch)&&inF(eye))shot='погрудный план';else if(inF(chin)&&inF(eye))shot='крупный план';else shot='сверхкрупный план';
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
  if(mark==='teacher'){var pe=at(0.118,0.02,0.01),pe2=at(0.118,0.08,-0.04);ln(g,pe[0],pe[1],pe2[0],pe2[1],{stroke:'#e5b52a',w:Math.max(1.5,R*0.1)});}
  if(mark==='doctor'&&facing>0){var g1=at(-0.04,0.01,0.11),g2=at(0.04,0.01,0.11);[g1,g2].forEach(function(q){el('rect',{x:q[0]-R*0.2,y:q[1]-R*0.11,width:R*0.4,height:R*0.22,fill:'none',stroke:C.teal,'stroke-width':1.4},g);});}}
function camTag(s,x,y,o){ktxt(s,x,y,'Вбок '+f2(o.yaw||0,0)+'° · вверх/вниз '+(o.pitch>0?'+':'')+f2(o.pitch||0,0)+'° · расстояние '+f2(o.dist,1)+'m'+(o.roll?' · наклон '+f2(o.roll,0)+'°':''),{size:11.5,fill:C.navy,weight:'bold'});}
/* 작은 카메라 지도: 위에서 본 인물과 카메라 */
function camMap(s,x,y,R,o){el('circle',{cx:x,cy:y,r:R,fill:'#f6f8fa',stroke:'#d5dbe2'},s);el('circle',{cx:x,cy:y,r:6,fill:C.ink},s);ln(s,x,y,x,y+12,{stroke:C.ink,w:2});
  var a=rad(o.yaw||0),k=clamp((o.dist||3)/6,0.15,1);var cx=x+Math.sin(a)*R*k,cy=y+Math.cos(a)*R*k;el('rect',{x:cx-7,y:cy-5,width:14,height:10,rx:2,fill:C.orange,transform:'rotate('+(-(o.yaw||0))+' '+cx+' '+cy+')'},s);ln(s,cx,cy,x,y,{stroke:C.orange,w:1.2,dash:'4 3'});
  ktxt(s,x,y+R+14,'Положение камеры сверху',{size:11,anchor:'middle',fill:C.muted});}
/* 카메라 옆모습 지도: 높이(피치) */
function pitchMap(s,x,y,R,o){ln(s,x-R,y,x+R,y,{stroke:'#d5dbe2',w:1.4});ln(s,x,y,x,y-50,{stroke:C.ink,w:4});el('circle',{cx:x,cy:y-56,r:7,fill:C.ink},s);
  var p=rad(o.pitch||0),k=clamp((o.dist||3)/6,0.2,1);var cx=x+Math.cos(p)*R*k,cy=y-30-Math.sin(p)*R*k;el('rect',{x:cx-7,y:cy-5,width:14,height:10,rx:2,fill:C.orange},s);ln(s,cx,cy,x,y-30,{stroke:C.orange,w:1.2,dash:'4 3'});
  ktxt(s,x,y+16,'Высота камеры сбоку',{size:11,anchor:'middle',fill:C.muted});}
/* ===================== 실험 패널 (15 카메라 앵글 편) ===================== */
function V(h){var v={};ctl(h).querySelectorAll('input,select').forEach(function(i){v[i.name]=i.type==='checkbox'?i.checked:(i.tagName==='SELECT'?i.value:+i.value);});return v;}
function okRow(s,x,y,t,ok){ktxt(s,x,y,(ok?'✔ ':'✘ ')+t,{size:12.5,fill:ok?C.green:C.red,weight:'bold'});}
function bar(s,x,y,w,lab_,v,mn,mx,good,txt){ktxt(s,x,y-6,lab_,{size:12,fill:C.muted,weight:'bold'});el('rect',{x:x,y:y,width:w,height:12,rx:6,fill:'#e9edf2'},s);
  if(good)el('rect',{x:x+w*(clamp(good[0],mn,mx)-mn)/(mx-mn),y:y,width:w*(clamp(good[1],mn,mx)-clamp(good[0],mn,mx))/(mx-mn),height:12,rx:4,fill:'#d6f0dd'},s);
  var t=clamp((v-mn)/(mx-mn),0,1);el('rect',{x:x,y:y,width:w*t,height:12,rx:6,fill:C.teal,opacity:0.8},s);ktxt(s,x+w+6,y+11,txt,{size:12,fill:C.ink,weight:'bold'});}
function panelOf(h,W,H,draw){function go(){var s=svgOf(h,W,H);bg(s,W,H);var t=draw(s,V(h));out(h).innerHTML=t||'';}allIn(h,go);go();}
function dg(a){return f2(a,0)+'°';}
function partAt(y){return y>1.45?'Глаза':y>1.3?'подбородок и плечи':y>1.05?'По груди':y>0.8?'Талия':y>0.4?'колено':'Голеностоп';}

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
  return '<b>'+m.shot+'</b> · голов в кадре '+f2(m.app,1)+(m.horizon!=null?' · горизонт на уровне: '+partAt(m.cam.C[1])+' (высота)':'')+'. Персонаж не двигался. Изменились только три параметра камеры (вбок '+dg(v.yaw)+', вверх/вниз '+(v.pitch>0?'+':'')+dg(v.pitch)+', расстояние '+f2(v.dist,1)+'m).';});};

/* ---------- 1부 ---------- */
var SIX=[['subj','Тема','Haru, adult in her twenties, fixed look as attached'],['style','Выразительность','anime illustration, clean lineart, gentle smile 10%'],['comp','Кадр','full body, front view, eye level, 3.5 m'],['light','Освещение','soft front light, 5500K, ratio 1:1.5'],['bg','Фон','clean seamless white #FFFFFF'],['cons','Ограничения','adult proportions, no logos, no text']];
P.p1_six=function(h){panelOf(h,600,300,function(s,v){var n=0;var r=rng(Date.now()%997+7);
  SIX.forEach(function(q,i){var on=v[q[0]];if(on)n++;var x=20+(i%3)*190,y=20+Math.floor(i/3)*80;el('rect',{x:x,y:y,width:176,height:64,rx:10,fill:on?'#e6f4f1':'#fff4e8',stroke:on?C.teal:C.orange,'stroke-width':2,'stroke-dasharray':on?null:'6 4'},s);
    ktxt(s,x+10,y+22,(on?'✔ ':'? ')+q[1],{size:14,fill:on?C.teal:C.orange,weight:'bold'});ktxt(s,x+10,y+44,on?'Решаю я':'Выбирает инструмент (среднее)',{size:12,fill:C.muted});});
  /* 카메라: 구도 조각이 비면 컷마다 다른 자리 */
  var cy=230;ktxt(s,20,cy-24,'Положение камеры — три кадра',{size:12.5,fill:C.ink,weight:'bold'});
  for(var k=0;k<3;k++){var x=40+k*190;camMap(s,x+50,cy+16,34,v.comp?{yaw:0,dist:3.5}:{yaw:Math.round(r()*300-150),dist:1+r()*5});}
  var miss=SIX.filter(function(q){return !v[q[0]];}).map(function(q){return q[1];});
  var pr=SIX.filter(function(q){return v[q[0]];}).map(function(q){return '['+q[1]+'] '+q[2];}).join(' ');
  return '<b>Диагноз '+n+' / 6</b>'+(miss.length?' — пустые части: '+miss.join(', ')+'. Эти части инструмент заполняет средними значениями'+(v.comp?'':' (композиция не задана, и камера от кадра к кадру меняла место)')+'.':' — все части решены мной. Если рисунок неверен, нужная часть находится сразу.')+'<br><span class="hint">'+pr+'</span>';});};

var SYMFIX={busy:'bg',flat:'light',stiff:'comp',off:'cons'};var SYMN={busy:'Суетливо',flat:'Пресно',stiff:'Неестественны поза и взгляд',off:'Не похож на того же персонажа'};
P.p1_one=function(h){panelOf(h,600,260,function(s,v){var right=SYMFIX[v.sym]===v.fix,n=v.n;var know=right?1/n:0;
  ktxt(s,20,30,'Симптом: '+SYMN[v.sym],{size:14,fill:C.ink,weight:'bold'});ktxt(s,20,54,'Нужная часть: '+{bg:'Фон',light:'Освещение',comp:'Кадр',cons:'ограничения (постоянные черты)'}[SYMFIX[v.sym]]+' (рукопись 7.1.3)',{size:12.5,fill:C.muted});
  for(var i=0;i<5;i++){var on=i<n;el('rect',{x:20+i*70,y:80,width:60,height:40,rx:8,fill:on?(i===0?'#e6f4f1':'#fff4e8'):'#f2f4f7',stroke:on?(i===0?C.teal:C.orange):'#d5dbe2','stroke-width':1.6},s);ktxt(s,50+i*70,105,on?(i===0?'правка':'изменено вместе'):'без изменений',{size:11.5,anchor:'middle',fill:C.ink});}
  bar(s,20,170,300,'Насколько можно определить причину, если стало лучше',know,0,1,[0.99,1],right?f2(know*100,0)+'%':'—');
  ktxt(s,20,230,right?(n===1?'✔ Разница в результате = эффект этой части':'⚠ Стало лучше, но изменено сразу несколько частей: '+n+', и какая из них помогла, неизвестно'):'✘ Исправлена не та часть, что отвечает за симптом, и он остался',{size:13.5,fill:right&&n===1?C.green:C.red,weight:'bold'});
  return right?(n===1?'Изменена <b>только одна часть</b>, так что причина улучшения ясна. В следующем кадре достаточно этой части.':'<b>'+n+'</b> — столько частей изменено сразу, шанс определить причину 1/'+n+'('+f2(100/n,0)+'%). Оставьте только одну и попробуйте снова.'):'<b>Симптом и часть не совпадают.</b> Суетливо → фон, пресно → свет, поза и взгляд → композиция, другой персонаж → ограничения (постоянные черты).';});};

P.p1_multi=function(h){panelOf(h,600,280,function(s,v){var p=v.ref?0.95:v.p0,n=v.n,all=Math.pow(p,n),a0=Math.pow(v.p0,n),a1=Math.pow(0.95,n);
  var x0=40,y0=30,W=300,H=200;frame(s,x0,y0,W,H,{fill:'#fff',w:1.2,stroke:'#d5dbe2'});
  function curve(pp,col){var d='';for(var k=1;k<=10;k++){var x=x0+(k-1)/9*W,y=y0+H-Math.pow(pp,k)*H;d+=(k===1?'M':'L')+P2(x,y);}pth(s,d,{stroke:col,w:2.4});}
  curve(v.p0,C.orange);curve(0.95,C.teal);var mx=x0+(n-1)/9*W;el('circle',{cx:mx,cy:y0+H-all*H,r:6,fill:v.ref?C.teal:C.orange},s);
  ktxt(s,x0,y0+H+18,'1 черта',{size:11});ktxt(s,x0+W,y0+H+18,'10 черт',{size:11,anchor:'end'});ktxt(s,x0-6,y0+8,'1',{size:11,anchor:'end'});ktxt(s,x0-6,y0+H,'0',{size:11,anchor:'end'});
  ktxt(s,360,50,'оранжевый: только текст (p = '+f2(v.p0,2)+')',{size:12.5,fill:C.orange,weight:'bold'});ktxt(s,360,72,'бирюзовый: с референсом (p = 0.95)',{size:12.5,fill:C.teal,weight:'bold'});
  bar(s,360,120,160,'Сейчас: шанс, что всё совпадёт',all,0,1,null,f2(all,2));ktxt(s,360,170,'Кадров из 10 с тем же персонажем',{size:12,fill:C.muted,weight:'bold'});
  for(var i=0;i<10;i++){el('rect',{x:360+i*20,y:180,width:16,height:24,rx:3,fill:i<Math.round(all*10)?C.teal:'#e9edf2'},s);}
  return 'Постоянных черт '+n+': только текст — '+f2(v.p0,2)+'^'+n+' = <b>'+f2(a0,2)+'</b>, с референсом 0.95^'+n+' = <b>'+f2(a1,2)+'</b>. Чем больше постоянных черт, тем сильнее эффект референса (вероятности примерные).';});};

P.p1_norm=function(h){panelOf(h,600,250,function(s,v){var n=['angle','smile','light','shot'].filter(function(k){return v[k];}).length;
  var ko='персонаж-ученик, мило, снизу, чуть улыбается, красивый свет, в меру';
  var en=(v.age?'Haru, adult woman in her twenties':'Haru, student')+', '+(v.shot?'medium shot, 2 m':'(shot: ?)')+', '+(v.angle?'low angle 15° below eye level':'from below')+', '+(v.smile?'subtle smile 10%':'smile')+', '+(v.light?'5500K, key-to-fill 1:1.5':'beautiful lighting')+', seamless white #FFFFFF, no logos, no text';
  ktxt(s,20,30,'Запрос на корейском',{size:12.5,fill:C.muted,weight:'bold'});wtxt(s,20,52,ko,46,18,{size:13,fill:C.ink});
  ktxt(s,20,110,'регуляризованная инструкция на английском',{size:12.5,fill:C.muted,weight:'bold'});wtxt(s,20,132,en,72,17,{size:12,fill:C.navy});
  bar(s,380,40,130,'Насколько можно повторить',n,0,4,[3.99,4],n+' / 4');
  if(!v.age)ktxt(s,380,90,'⚠ осталось слово «ученик» — может выглядеть юно',{size:12,fill:C.red,weight:'bold'});
  return 'Частей, заменённых числами: <b>'+n+' / 4</b>. '+(n===4?'Тот же кадр можно повторить и на следующей неделе.':'Там, где остались расплывчатые слова, результат зависит от инструмента и дня.')+(v.age?'':' Одно слово «ученик» сбивает возраст (часть 9).');});};

/* ---------- 2부 ---------- */
P.p2_yaw=function(h){panelOf(h,600,320,function(s,v){var o=v.head?{yaw:0,pitch:0,dist:3.2,fov:40,th:0.95,x0:10,y0:10,W:360,H:300,mark:'sia',pose:{headTurn:v.yaw}}:{yaw:v.yaw,pitch:0,dist:3.2,fov:40,th:0.95,x0:10,y0:10,W:360,H:300,mark:'sia'};
  rig(s,o);camMap(s,490,100,72,v.head?{yaw:0,dist:3.2}:o);var a=Math.abs(v.yaw);var name=a<15?'Прямо':a<60?'3/4':a<120?'Сбоку':a<165?'сзади 3/4':'назад';
  ktxt(s,400,210,v.head?'камера остаётся спереди (0°)':'Поворот камеры вбок '+dg(v.yaw),{size:13,fill:C.navy,weight:'bold'});ktxt(s,400,234,'→ '+(v.head?'только голова '+dg(v.yaw)+' поворот':name),{size:13,fill:C.ink,weight:'bold'});
  if(v.head&&a>60)ktxt(s,400,262,'⚠ шея выглядит сломанной',{size:13,fill:C.red,weight:'bold'});
  return v.head?'<b>Поворот только головы</b>: тело анфас, лицо на '+dg(v.yaw)+'. '+(a>60?'Свыше 60° шея заламывается и выглядит неестественно. Поверните камеру.':'Малый угол допустим, но боковая линия одежды всё равно не видна.'):'<b>Камера '+dg(v.yaw)+' → '+name+'</b>. Лицо, тело и одежда видны повёрнутыми вместе. Сия стоит на месте.';});};

P.p2_width=function(h){panelOf(h,600,300,function(s,v){var c=Math.cos(rad(v.yaw)),wv=v.w*c;
  rig(s,{yaw:v.yaw,pitch:0,dist:0.9,fov:30,th:1.48,x0:10,y0:10,W:260,H:260,mark:'sia',grid:false,horizon:false,head:true});
  var x0=300,y0=40,W=260,H=160;frame(s,x0,y0,W,H,{fill:'#fff',w:1.2,stroke:'#d5dbe2'});var d='';for(var a=0;a<=90;a+=3){d+=(a?'L':'M')+P2(x0+a/90*W,y0+H-Math.cos(rad(a))*H);}pth(s,d,{stroke:C.teal,w:2.4});
  el('circle',{cx:x0+v.yaw/90*W,cy:y0+H-c*H,r:6,fill:C.orange},s);ktxt(s,x0,y0+H+16,'0°',{size:11});ktxt(s,x0+W,y0+H+16,'90°',{size:11,anchor:'end'});ktxt(s,x0+4,y0+14,'cos',{size:11,fill:C.teal,weight:'bold'});
  bar(s,x0,240,200,'Видимая ширина лица',wv,0,v.w,null,f2(wv,1)+'cm');
  return 'Поворот вбок '+dg(v.yaw)+': видимая ширина = '+v.w+' × cos '+dg(v.yaw)+' = '+v.w+' × '+f2(c,2)+' = <b>'+f2(wv,1)+'cm</b>. Дальний глаз выглядит ещё уже (лицо круглое, и на деле сжатие чуть меньше).';});};

P.p2_profile=function(h){panelOf(h,600,300,function(s,v){var sn=Math.sin(rad(v.yaw));
  rig(s,{yaw:v.yaw,pitch:0,dist:0.9,fov:30,th:1.48,x0:10,y0:10,W:260,H:260,mark:'sia',grid:false,horizon:false,head:true});
  [['выступ кончика носа',1],['угол челюсти',0.95],['объём волос (чёрных)',0.9]].forEach(function(q,i){bar(s,300,60+i*55,190,q[0],sn*q[1],0,1,[0.7,1],f2(sn*q[1],2));});
  return 'Информация о профиле ≈ sin '+dg(v.yaw)+' = <b>'+f2(sn,2)+'</b>. '+(v.yaw>=80?'Профиль чётко виден в силуэте. Утвердите этот кадр как эталон профиля.':v.yaw>=40?'3/4: видно около '+f2(sn*100,0)+'% профиля.':'Профиль пока виден плохо.')+' (sin — условная модель)';});};

P.p2_info=function(h){panelOf(h,600,280,function(s,v){var c=Math.cos(rad(v.yaw)),sn=Math.sin(rad(v.yaw)),sum=c+sn;var x0=40,y0=30,W=320,H=200;frame(s,x0,y0,W,H,{fill:'#fff',w:1.2,stroke:'#d5dbe2'});
  function cv(f,col){var d='';for(var a=0;a<=90;a+=3){d+=(a?'L':'M')+P2(x0+a/90*W,y0+H-f(rad(a))/1.5*H);}pth(s,d,{stroke:col,w:2.2});}
  cv(Math.cos,C.blue);cv(Math.sin,C.purple);cv(function(a){return Math.cos(a)+Math.sin(a);},C.orange);
  ln(s,x0+v.yaw/90*W,y0,x0+v.yaw/90*W,y0+H,{stroke:C.ink,w:1.2,dash:'4 3'});ktxt(s,x0,y0+H+16,'0°',{size:11});ktxt(s,x0+W,y0+H+16,'90°',{size:11,anchor:'end'});
  ktxt(s,390,60,'синий: вид спереди cos = '+f2(c,2),{size:12.5,fill:C.blue,weight:'bold'});ktxt(s,390,84,'фиолетовый: вид сбоку sin = '+f2(sn,2),{size:12.5,fill:C.purple,weight:'bold'});ktxt(s,390,108,'оранжевый: сумма = '+f2(sum,2),{size:12.5,fill:C.orange,weight:'bold'});
  var best={id:0,sil:90,both:45}[v.goal];var ok=Math.abs(v.yaw-best)<=10;ktxt(s,390,160,'Угол под цель: '+best+'°',{size:13,fill:C.navy,weight:'bold'});okRow(s,390,186,ok?'Текущий угол подходит цели':'не подходит цели',ok);
  return 'Вбок '+dg(v.yaw)+': спереди '+f2(c,2)+' + сбоку '+f2(sn,2)+' = <b>'+f2(sum,2)+'</b>. Сумма максимальна при 45° — 1.41. Если цель — '+{id:'узнаваемость, то 0°',sil:'для силуэта — 90°',both:'для главного кадра — 45°'}[v.goal]+'.';});};

/* ---------- 3부 ---------- */
P.p3_eye=function(h){panelOf(h,600,320,function(s,v){var o={yaw:20,pitch:v.pitch,dist:v.dist,fov:48,th:1.5,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,200,80,o);
  var ch=m.cam.C[1];ktxt(s,400,60,'Высота камеры '+f2(ch,2)+'m',{size:13,fill:C.navy,weight:'bold'});ktxt(s,400,84,'Где проходит горизонт: '+partAt(ch),{size:13,fill:C.orange,weight:'bold'});
  return 'Вверх/вниз '+(v.pitch>0?'+':'')+dg(v.pitch)+' → высота камеры '+f2(ch,2)+'m. Оранжевый пунктир (горизонт) проходит на уровне: <b>'+partAt(ch)+'</b>. '+(Math.abs(v.pitch)<3?'Камера на уровне глаз, поэтому горизонт идёт через глаза.':v.pitch<0?'Камера низко, и фигура возвышается над горизонтом.':'Камера высоко: горизонт поднимается, а фигура кажется прижатой к земле.');});};

P.p3_low=function(h){panelOf(h,600,320,function(s,v){var o={yaw:15,pitch:v.pitch,dist:v.dist,fov:50,th:1.4,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,230,80,o);
  var r=m.chinOverFore;bar(s,390,50,150,'Подбородок ÷ лоб на экране',r,0.9,1.8,[0.95,1.2],f2(r,2)+'Живот');bar(s,390,110,150,'Рост в головах',m.app,4,10,[6.5,8],f2(m.app,1));
  var heavy=r>1.2;okRow(s,390,170,heavy?'Тяжёлый подбородок — уменьшите угол':'Гордо, а лицо сохраняется',!heavy);
  return 'Вверх/вниз '+dg(v.pitch)+', расстояние '+f2(v.dist,1)+'m: отношение подбородок/лоб на экране — <b>'+f2(r,2)+'×</b> (размер на экране ∝ 1 ÷ расстояние). '+(heavy?'Чем ближе камера или чем дальше за −45°, тем сильнее подбородок и шея закрывают лицо.':'Около −15° гордая осанка сохраняется, а лицо не разваливается.');});};

P.p3_high=function(h){panelOf(h,600,320,function(s,v){var o={yaw:15,pitch:v.pitch,dist:v.dist,fov:50,th:0.85,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,230,80,o);
  bar(s,390,50,150,'Рост в головах',m.app,3,8,[6,7.5],f2(m.app,1));var young=v.pitch>35;okRow(s,390,110,young?'Риск выглядеть моложе — укажите возраст':'Дружелюбный, милый образ',!young);
  ktxt(s,390,150,v.pitch>=60?'Обзорный кадр (взгляд на пространство сверху)':'',{size:12.5,fill:C.navy,weight:'bold'});
  return 'Вверх/вниз +'+dg(v.pitch)+': рост в головах на экране <b>'+f2(m.app,1)+'</b> (на уровне глаз около 7). Голова близко, стопы далеко, и ноги кажутся короткими. '+(young?'Свыше 30° персонаж легко выглядит моложе, чем задумано.':'');});};

P.p3_worm=function(h){panelOf(h,600,320,function(s,v){var o={yaw:15,pitch:v.pitch,dist:v.dist,fov:55,th:0.85,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,230,80,o);
  var r=m.footOverHead;var hd=[0,1.5,0],C0=m.cam.C;var elev=Math.atan2(C0[1]-hd[1],Math.hypot(C0[0]-hd[0],C0[2]-hd[2]))*180/Math.PI;var eyes=elev>-62;var cross=r>2||!eyes;
  bar(s,390,50,150,'Стопы ÷ голова на экране',r,1,4,[1,2],f2(r,2)+'Живот');okRow(s,390,100,'Глаза на лице видны',eyes);okRow(s,390,124,'Стопы ÷ голова не более 2× (пример)',r<=2);
  if(cross)ktxt(s,390,170,'Перебор!',{size:20,fill:C.red,weight:'bold'});
  return 'Вверх/вниз '+dg(v.pitch)+': отношение стопы/голова на экране — <b>'+f2(r,2)+'×</b>. '+(cross?'Допустимый предел превышен. Чуть поднимите камеру или отодвиньте её.':'Эффектно, но пока понятно, кто это.');});};

/* ---------- 4부 ---------- */
function covered(d,fov){return 2*d*Math.tan(rad(fov/2));}
P.p4_frame=function(h){panelOf(h,600,320,function(s,v){var th=clamp(1.5-(v.dist-0.6)*0.25,0.85,1.5);var o={yaw:20,pitch:0,dist:v.dist,fov:v.fov,th:th,x0:10,y0:10,W:300,H:300,mark:'haru'};var m=rig(s,o);var hc=covered(v.dist,v.fov);
  bar(s,340,50,170,'Высота в кадре',hc,0,4,[1.62,2.2],f2(hc,2)+'m');ktxt(s,340,100,'План: '+m.shot,{size:16,fill:C.navy,weight:'bold'});okRow(s,340,130,'Рост 1.62m входит целиком',hc>=1.62);
  ktxt(s,340,170,'Расстояние для полного роста ≈ '+f2(1.62/(2*Math.tan(rad(v.fov/2))),2)+'m',{size:12.5,fill:C.muted,weight:'bold'});
  return 'Высота в кадре = 2 × '+f2(v.dist,1)+' × tan('+v.fov+'° ÷ 2) = <b>'+f2(hc,2)+'m</b> → '+m.shot+'. Название плана — следствие этого расстояния.';});};

P.p4_medium=function(h){panelOf(h,600,320,function(s,v){var o={yaw:20,pitch:0,dist:v.dist,fov:35,th:1.25,x0:10,y0:10,W:300,H:300,mark:'haru',pose:{arm:v.arm}};var m=rig(s,o);var hc=covered(v.dist,35);
  var hips=m.inF(m.cam.pr(m.J.pelv)),hands=m.inF(m.cam.pr(m.J.wrL))&&m.inF(m.cam.pr(m.J.wrR)),face=m.inF(m.eye);
  ktxt(s,340,50,'План: '+m.shot,{size:16,fill:C.navy,weight:'bold'});okRow(s,340,90,'Лицо видно',face);okRow(s,340,114,'Видно до пояса',hips);okRow(s,340,138,'Видны обе руки',hands);
  bar(s,340,190,170,'Высота в кадре',hc,0,2.5,[0.85,1.1],f2(hc,2)+'m');
  return 'Расстояние '+f2(v.dist,1)+'m → высота в кадре '+f2(hc,2)+'m, <b>'+m.shot+'</b>. '+(face&&hips&&hands?'Средний план: видны лицо, руки и верх одежды.':'Найдите расстояние, при котором входят лицо, пояс и обе руки (около 1.5m).');});};

P.p4_long=function(h){panelOf(h,600,320,function(s,v){var o={yaw:20,pitch:3,dist:v.dist,fov:35,th:0.9,x0:10,y0:10,W:300,H:300,mark:'moa'};var m=rig(s,o);var fr=Math.min(1,1.62/covered(v.dist,35));
  bar(s,340,50,170,'Доля фигуры в высоте кадра',fr,0,1,[0.4,1],f2(fr*100,0)+'%');var lg=fr<0.4;ktxt(s,340,110,lg?'Дальний план — главное пространство':'Полный рост — главное одежда и поза',{size:15,fill:lg?C.purple:C.teal,weight:'bold'});
  return 'Расстояние '+f2(v.dist,1)+'m: фигура занимает по высоте кадра <b>'+f2(fr*100,0)+'%</b>. '+(lg?'Меньше 40% (пример) — это дальний план. Историю рассказывает фон.':'40% и больше — это полный рост. Первым читается силуэт одежды.');});};

P.p4_ots=function(h){panelOf(h,600,320,function(s,v){var o={yaw:25,pitch:2,dist:2.2,fov:40,th:1.25,x0:10,y0:10,W:360,H:300,mark:'haru',roll:v.roll};rig(s,o);
  var g=clipTo(s,10,10,360,300);var w=v.sh*360;if(w>2){var gg=el('g',{transform:'rotate('+(-v.roll)+' 190 160)'},g);el('ellipse',{cx:10+w*0.45,cy:230,rx:w*0.75,ry:150,fill:'#2b3038',opacity:0.92},gg);el('circle',{cx:10+w*0.35,cy:60,r:Math.max(8,w*0.45),fill:'#3a3f47'},gg);}
  var rel=v.sh>=0.2&&v.sh<=0.35,un=v.roll>=10&&v.roll<=20,over=v.roll>25;
  okRow(s,390,60,'Плечо 20–35% — читаются отношения',rel);okRow(s,390,86,'Наклон 10–20° — напряжение',un);if(over)ktxt(s,390,120,'⚠ Первым виден наклон',{size:13,fill:C.red,weight:'bold'});if(v.sh>0.5)ktxt(s,390,144,'⚠ Плечо становится главным',{size:13,fill:C.red,weight:'bold'});
  return 'Плечи '+f2(v.sh*100,0)+'%, наклон '+dg(v.roll)+'. '+(v.sh<0.05?'Без плеча это кадр, где человек один. ':rel?'Появляются ощущение связи и диалога. ':'')+(over?'Свыше 25° пол будто опрокидывается.':un?'Возникает лёгкое тревожное напряжение.':v.roll<10?'Кадр почти горизонтален и потому устойчив.':'');});};

/* ---------- 5부 ---------- */
P.p5_gaze=function(h){panelOf(h,600,300,function(s,v){var d=Math.cos(rad(v.g)),r=v.shot==='cu'?110:70;face2d(s,170,160,r,{smile:15,gx:Math.sin(rad(v.g)),mark:'teacher'});
  if(v.shot==='ms'){el('path',{d:'M'+P2(170-120,300)+' Q'+P2(170,200)+' '+P2(170+120,300)+'Z',fill:'#9aa5b1',stroke:BC.line},s);}
  bar(s,330,60,180,'Прямота (пример) = cos(угла отклонения)',d,0,1,[0.8,1],f2(d,2));ktxt(s,330,120,d>0.8?'Взгляд на меня — заговаривает':d>0.45?'Полуотведённый взгляд':'Взгляд в сторону — задумчивость',{size:14,fill:C.navy,weight:'bold'});
  return 'Взгляд отведён от камеры на '+dg(v.g)+' → прямота <b>'+f2(d,2)+'</b>. '+(d>0.8?'Основа для рекламных и детальных кадров.':'Получается кадр воспоминания или сомнения. Учитывайте и место по направлению взгляда (шаг 2).');});};

P.p5_lead=function(h){panelOf(h,600,280,function(s,v){var x0=40,y0=20,W=400,H=225;frame(s,x0,y0,W,H,{fill:'#fff'});[1,2].forEach(function(k){ln(s,x0+W*k/3,y0,x0+W*k/3,y0+H,{stroke:'#e3e8ee',w:1});});
  var px=x0+v.x*W;el('circle',{cx:px,cy:y0+70,r:26,fill:'#22252d'},s);el('path',{d:'M'+P2(px-40,y0+H)+' Q'+P2(px,y0+110)+' '+P2(px+40,y0+H)+'Z',fill:'#3d3d52'},s);
  var dir=v.dir==='r'?1:-1;arrow(s,px+dir*30,y0+70,px+dir*90,y0+70,{stroke:C.orange,w:2.4});var room=dir>0?1-v.x:v.x;var ok=room>=0.55;
  bar(s,460,60,110,'Место по взгляду',room,0,1,[0.55,1],f2(room*100,0)+'%');okRow(s,460,110,ok?'Умиротворение':'Ощущение тупика',ok);
  return 'Место по взгляду <b>'+f2(room*100,0)+'%</b>. '+(ok?'Сторона взгляда открыта, и хочется узнать, что там.':'Сторона взгляда перекрыта, и кадр давит. Перенесите фигуру в противоположную 1/3.');});};

function kelvin(K){var t=K/100,r,g,b;if(t<=66){r=255;g=99.47*Math.log(t)-161.12;b=t<=19?0:138.52*Math.log(t-10)-305.04;}else{r=329.7*Math.pow(t-60,-0.1332);g=288.12*Math.pow(t-60,-0.0755);b=255;}return [clamp(r,0,255),clamp(g,0,255),clamp(b,0,255)];}
P.p5_temp=function(h){panelOf(h,600,280,function(s,v){var c=kelvin(v.k),n=kelvin(5500);var tint=[c[0]/n[0],c[1]/n[1],c[2]/n[2]].map(function(x){return clamp(x,0,1.25);});
  function T(hx){var a=hex(hx);return rgb([a[0]*tint[0],a[1]*tint[1],a[2]*tint[2]]);}
  el('rect',{x:20,y:20,width:320,height:240,rx:12,fill:T('#f3f1ec')},s);el('circle',{cx:180,cy:95,r:44,fill:T('#fff0e6'),stroke:BC.line},s);el('path',{d:'M'+P2(180,85)+' m-48,-10 q48,-60 96,0 l0,-20 q-48,-40 -96,0z',fill:T('#1f2b4d')},s);
  el('path',{d:'M110,260 Q120,150 180,150 Q240,150 250,260Z',fill:T('#ffffff'),stroke:BC.line},s);ktxt(s,180,250,'Белая блузка',{size:12,anchor:'middle',fill:C.muted});
  var mood=v.k<3800?'Тёплый вечер, фонарь':v.k<4800?'Уютный интерьер':v.k<6200?'Полдень, нейтрально (проверка цвета одежды)':v.k<7600?'Пасмурное утро, спокойствие':'Холодная синяя тень';
  el('rect',{x:370,y:40,width:60,height:60,rx:8,fill:rgb(c)},s);ktxt(s,440,64,v.k+'K',{size:16,fill:C.ink,weight:'bold'});ktxt(s,440,88,mood,{size:12.5,fill:C.navy,weight:'bold'});
  okRow(s,370,140,'Подходит для примерочного кадра (5000~6000K)',v.k>=5000&&v.k<=6000);
  return v.k+'K → <b>'+mood+'</b>. Белая блузка выглядит '+(v.k<4500?'кремовой':v.k>6800?'голубоватой':'по-прежнему белой')+' на вид. В кадрах, где важен цвет одежды, фиксируйте около 5500K.';});};

P.p5_ratio=function(h){panelOf(h,600,280,function(s,v){var stops=Math.log(v.ratio)/Math.LN2,dark=1/v.ratio;var id='g'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);
  var a=rad(v.key);var gx=50-Math.cos(a)*40,gy=50-Math.sin(a)*25;var gr=el('radialGradient',{id:id,cx:gx+'%',cy:gy+'%',r:'85%'},d);el('stop',{offset:'0%','stop-color':'#fde8da'},gr);el('stop',{offset:'100%','stop-color':shade('#f6dccb',clamp(0.35+0.65*dark,0.2,1))},gr);
  el('circle',{cx:160,cy:140,r:100,fill:'url(#'+id+')',stroke:BC.line,'stroke-width':2},s);ktxt(s,160,270,'Ключевой свет: '+dg(v.key)+' (угол)',{size:12,anchor:'middle',fill:C.muted});
  var lim={cu:2,ms:3,fs:4}[v.shot];var ok=v.ratio<=lim;
  bar(s,310,60,180,'Разница в ступенях = log₂(отн.)',stops,0,3,[0,Math.log(lim)/Math.LN2],f2(stops,2)+'Этапы');okRow(s,310,110,'Подходит для кадра (1:'+lim+' и ниже, пример)',ok);
  ktxt(s,310,150,v.ratio<1.8?'Мягко и дружелюбно':v.ratio<3?'Объём выражен чётко':'Сильно и драматично',{size:14,fill:C.navy,weight:'bold'});
  return 'Соотношение света 1:'+f2(v.ratio,1)+' → <b>'+f2(stops,2)+'EV</b> разницы. '+(ok?'Подходит для этого кадра.':'Для этого кадра тени слишком густые. Подсветите тёмную сторону отражателем.');});};

/* ---------- 6부 ---------- */
var EMO={joy:['Радость',{smile:45,lid:20}],tense:['Напряжение',{brow:-35,smile:5,open:0}],anger:['Гнев',{brow:-50,smile:-30}],fluster:['Растерянность',{brow:30,smile:10,open:15,gx:0.6}],sad:['Грусть',{lid:40,smile:-35,brow:20}],surprise:['Удивление',{wide:60,open:45,brow:45}],neutral:['Без эмоций',{}]};
P.p6_sheet=function(h){panelOf(h,600,300,function(s,v){var ks=Object.keys(EMO);ks.forEach(function(k,i){var x=40+(i%4)*70,y=60+Math.floor(i/4)*120;var p=EMO[k][1];face2d(s,x,y,26,Object.assign({mark:'haru'},p));ktxt(s,x,y+48,EMO[k][0],{size:12,anchor:'middle',fill:k===v.emo?C.orange:C.ink,weight:'bold'});
    if(k===v.emo)el('rect',{x:x-34,y:y-44,width:68,height:100,rx:8,fill:'none',stroke:C.orange,'stroke-width':2.4},s);});
  face2d(s,470,140,80,Object.assign({mark:'haru'},EMO[v.emo][1]));
  return '<b>'+EMO[v.emo][0]+'</b> — сцена из листа эмоций, снятого одной камерой при одном свете. Дальше прикладывайте этот лист и называйте эмоцию по имени.';});};

function emoName(p){if((p.wide||0)>30&&(p.open||0)>20)return 'Удивление';if(p.smile>=60)return 'Широкая улыбка';if(p.smile>=25)return 'Ясная улыбка';if(p.smile>=5&&(p.brow||0)<-20)return 'Улыбка сквозь напряжение';if(p.smile>=5)return 'Лёгкая улыбка';if((p.lid||0)>30&&p.smile<=0)return 'Истома, грусть';if((p.brow||0)<-30)return 'Хмурость';return 'Без эмоций';}
P.p6_pct=function(h){panelOf(h,600,300,function(s,v){var p={smile:v.smile,lid:v.lid,brow:v.brow,open:v.open,mark:'haru'};face2d(s,170,160,110,p);var lift=10*v.smile/100;
  bar(s,330,60,180,'Уголки губ = 10 (макс.) × '+v.smile+'%',lift,0,10,[0.5,2],f2(lift,1));ktxt(s,330,120,'Читается как: '+emoName(p),{size:15,fill:C.navy,weight:'bold'});okRow(s,330,160,'Улыбка в примерочном кадре (10~20%)',v.smile>=10&&v.smile<=20);
  return 'Улыбка '+v.smile+'% → уголки губ на <b>'+f2(lift,1)+'</b> (из максимума 10 это '+v.smile+'%). Читается как: <b>'+emoName(p)+'</b>. Эмоция та же, изменили только силу.';});};

var MAT={'up|soft':['Радость','Дружелюбный и открытый образ','smile, soft eyes',{smile:35,lid:20}],'brow|tight':['Напряжение','Тревога вместе с сосредоточенностью','tense expression',{brow:-35}],'jaw|front':['Уверенность','Твёрдо и уверенно','confident gaze',{smile:10}],
 'wide|open':['Удивление','Мгновенная реакция и напряжение','surprised expression',{wide:60,open:40,brow:40}],'down|lidDown':['Грусть','Подавленность и замкнутость','sad, lowered gaze',{smile:-35,lid:45,brow:15}],
 'up|front':['Уверенная улыбка','Взгляд прямо — активная улыбка','confident smile, gaze straight into the camera',{smile:25}],'up|tight':['Улыбка сквозь напряжение','Рот улыбается, а губы скованы','nervous smile, lips pressed',{smile:15,brow:-25}]};
P.p6_matrix=function(h){panelOf(h,600,300,function(s,v){var m=MAT[v.a+'|'+v.b];var p=m?m[3]:{smile:{up:20,down:-25}[v.a]||0,wide:v.a==='wide'?40:0,brow:v.a==='brow'?-30:0,lid:v.b==='lidDown'?35:v.b==='soft'?15:0,open:v.b==='open'?25:0};
  face2d(s,170,150,105,Object.assign({mark:'sia'},p));ktxt(s,320,70,m?m[0]:'смешанное чувство',{size:20,fill:C.navy,weight:'bold'});wtxt(s,320,100,m?m[1]:'Сочетания нет в Table 7-3 — добавьте описание сцены, иначе не прочитается',22,18,{size:13,fill:C.ink});
  if(m)ktxt(s,320,170,'Промпт: '+m[2],{size:12,fill:C.teal,weight:'bold'});
  return m?'<b>'+m[0]+'</b> = сочетание двух частей лица. Даже при одинаковых уголках губ другая эмоция читается, если вместе с ними движется другая часть (рукопись, Table 7-3).':'Этого сочетания нет в Table 7-3. Чтобы различить похожие эмоции, указывайте две части лица.';});};

P.p6_angle=function(h){panelOf(h,600,300,function(s,v){var vis=v.smile+0.3*v.pitch;var write=v.comp?v.smile-0.3*v.pitch:v.smile;var shown=write+0.3*v.pitch;
  face2d(s,170,150,105,{smile:write,tilt:v.pitch,mark:'haru'});pitchMap(s,170,295,60,{pitch:v.pitch,dist:3});
  bar(s,330,60,180,'Видимая улыбка ≈ указанная + 0.3 × угол',shown,-15,40,[v.smile-2,v.smile+2],f2(shown,0)+'%');
  ktxt(s,330,120,'Указано: улыбка '+f2(write,0)+'%',{size:14,fill:C.navy,weight:'bold'});okRow(s,330,150,'По цели ('+v.smile+'%)',Math.abs(shown-v.smile)<=2);
  return 'Вверх/вниз '+(v.pitch>0?'+':'')+dg(v.pitch)+': улыбка '+v.smile+'% выглядит как <b>'+f2(vis,0)+'%</b> (пример расчёта). '+(v.comp?'С поправкой укажите <b>'+f2(write,0)+'%</b> — получится по цели.':(v.pitch<0?'При нижнем ракурсе улыбка кажется слабее. Включите поправку.':v.pitch>0?'При верхнем ракурсе улыбка кажется сильнее.':'На уровне глаз всё выглядит так, как указано.'));});};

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
  if(v.r==='hero'&&v.t==='new')bad.push('R герой ↔ T читатель-новичок: лучше подойдёт проводник');if(v.r==='seller')bad.push('R продавец ↔ объяснение опыта в лаборатории: роль живёт отдельно от бренда');
  if(v.s!=='flat'&&v.c==='small')bad.push('S '+(v.s==='grad'?'Градиент':'Фотореалистичный стиль')+' ↔ C 64px и ч/б: при уменьшении всё сливается');if(v.c==='detail')bad.push('C тонкий мех ↔ мерч и стикеры: плохо уменьшается');if(v.c==='none')bad.push('C пусто: нет правил для проверки');if(v.s==='real'&&v.t==='kids')bad.push('S реализм ↔ T дети: меньше дружелюбия');
  var n=4-Math.min(4,bad.length);mascot(s,140,140,80,{style:v.s});ktxt(s,140,280,'Эскиз',{size:12,anchor:'middle',fill:C.muted});
  mascot(s,300,90,16,{style:v.s});ktxt(s,300,130,'64px',{size:11,anchor:'middle',fill:C.muted});mascot(s,300,200,16,{style:v.s,bw:true});ktxt(s,300,240,'Ч/б',{size:11,anchor:'middle',fill:C.muted});
  bar(s,360,50,150,'Согласованность R-T-S-C',n,0,4,[3.99,4],n+' / 4');bad.slice(0,4).forEach(function(b,i){wtxt(s,360,100+i*40,'⚠ '+b,30,15,{size:11.5,fill:C.red});});
  return n===4?'<b>Все четыре строки согласованы.</b> Цвет, мимика и костюм ведут в одну сторону. Узнаётся и в 64px, и в ч/б.':'<b>Конфликтующих строк: '+bad.length+'.</b> Исправьте их до рисования.';});};

P.p7_three=function(h){panelOf(h,600,300,function(s,v){var y=+v.yaw,p=+v.pitch;var trav=Math.sin(rad(y));var hf=p<0?1+0.02*(-p):1-0.01*p;hf=Math.round(hf*100)/100;
  var gy=250,x0=70,run=200*trav,top=gy-110*hf;ln(s,30,gy,350,gy,{stroke:'#c9d3df',w:2});
  pth(s,'M'+P2(x0,gy)+' Q'+P2(x0+run/2,top-60*hf)+' '+P2(x0+run,gy),{stroke:C.orange,w:2,dash:'6 4'});
  [[x0,gy],[x0+run/2,top],[x0+run,gy]].forEach(function(q,i){var cx=q[0],by=q[1];var hy=i===1?by-60:by-70;el('circle',{cx:cx,cy:hy-14,r:11,fill:'#fff',stroke:C.ink,'stroke-width':3},s);ln(s,cx,hy-3,cx,hy+40,{stroke:C.ink,w:4});ln(s,cx,hy+40,cx-12,hy+70,{stroke:C.ink,w:4});ln(s,cx,hy+40,cx+12,hy+70,{stroke:C.ink,w:4});});
  ln(s,330,gy,330,top,{stroke:C.green,w:3});ktxt(s,336,(gy+top)/2,'Высота ×'+hf,{size:12,fill:C.green,weight:'bold'});
  ktxt(s,390,70,'Камера: вбок '+y+'° · вверх/вниз '+p+'°',{size:14,fill:C.navy,weight:'bold'});okRow(s,390,105,'Виден путь вперёд ('+Math.round(trav*100)+'%)',trav>0.7);okRow(s,390,130,'Высота ощущается (×'+hf+')',hf>=1.1);okRow(s,390,155,'Пропорции целы (до −30°)',p>=-30);
  return 'Путь вперёд: видно <b>'+Math.round(trav*100)+'%</b>, а высота читается как <b>×'+hf+'</b>. '+(p<-30?'<b style="color:#c9302c">За −30° ноги и подбородок вытягиваются (часть 3).</b>':y<45?'Ближе к виду спереди движение вперёд пропадает, и прыжок кажется прыжком на месте.':'Сбоку видна вся линия действия.');});};

P.p7_lead=function(h){panelOf(h,600,240,function(s,v){var W=420,H=200,x0=20,y0=20,pos=+v.pos,r=v.dir==='right';var ahead=r?100-pos:pos;
  el('rect',{x:x0,y:y0,width:W,height:H,fill:'#f7f9fb',stroke:C.ink,'stroke-width':2},s);var px=x0+W*pos/100;
  var ax=r?px:x0,aw=r?x0+W-px:px-x0;el('rect',{x:ax,y:y0,width:aw,height:H,fill:C.green,opacity:0.12},s);
  [1,2].forEach(function(k){ln(s,x0+W*k/3,y0,x0+W*k/3,y0+H,{stroke:'#c9d3df',w:1,dash:'4 4'});});
  var d=r?1:-1;el('circle',{cx:px,cy:y0+70,r:13,fill:'#fff',stroke:C.ink,'stroke-width':3},s);ln(s,px,y0+83,px+d*8,y0+135,{stroke:C.ink,w:4});ln(s,px+d*8,y0+135,px+d*30,y0+175,{stroke:C.ink,w:4});ln(s,px+d*8,y0+135,px-d*18,y0+178,{stroke:C.ink,w:4});ln(s,px+d*3,y0+100,px+d*28,y0+115,{stroke:C.ink,w:4});
  ln(s,px+d*20,y0+40,px+d*60,y0+40,{stroke:C.orange,w:3});
  var ok=ahead>=60&&ahead<=75,tight=ahead<50;ktxt(s,460,70,'Место впереди '+ahead+'%',{size:18,fill:ok?C.green:tight?C.red:C.orange,weight:'bold'});
  wtxt(s,460,100,ok?'Движение выглядит непрерывным':tight?'Тесно — вот-вот врежется':ahead<60?'Тесновато':'Сзади слишком тесно',10,18,{size:12.5,fill:C.ink});
  return 'Место впереди по ходу <b>'+ahead+'%</b> — '+(ok?'В пределах 60~75%. Кажется, что Хару побежит дальше.':tight?'Меньше 50% — край кадра будто преграждает путь.':ahead<60?'Лучше сдвинуть чуть назад.':'Сзади слишком тесно, и возникает ощущение погони.');});};

function stickPose(t,bad){var K=bad?[{h:0,kn:0,arm:-10},{h:-60,kn:0,arm:170},{h:0,kn:20,arm:30}]:[{h:30,kn:70,arm:-40},{h:-60,kn:5,arm:170},{h:10,kn:40,arm:40}];
  var a=t<0.5?K[0]:K[1],b=t<0.5?K[1]:K[2],u=t<0.5?t*2:(t-0.5)*2;u=u*u*(3-2*u);return {h:lerp(a.h,b.h,u),kn:lerp(a.kn,b.kn,u),arm:lerp(a.arm,b.arm,u)};}
P.p7_stick=function(h){panelOf(h,600,300,function(s,v){var p=stickPose(v.t,v.bad);var gy=260,cx=180;ln(s,40,gy,340,gy,{stroke:'#c9d3df',w:2});
  var air=Math.max(0,-p.h);var hipY=gy-110+p.kn*0.5-air,kneeX=cx+Math.sin(rad(p.kn))*40,kneeY=hipY+50*Math.cos(rad(p.kn*0.5));var ft=[cx,Math.min(gy,kneeY+55)];
  var chest=[cx-p.kn*0.15,hipY-60],head=[chest[0],chest[1]-28];var hand=[chest[0]+Math.sin(rad(p.arm))*55,chest[1]+Math.cos(rad(p.arm))*55];
  [[[cx,hipY],[kneeX,kneeY]],[[kneeX,kneeY],ft],[[cx,hipY],chest],[chest,hand]].forEach(function(q){ln(s,q[0][0],q[0][1],q[1][0],q[1][1],{stroke:C.ink,w:5});});el('circle',{cx:head[0],cy:head[1],r:16,fill:'#fff',stroke:C.ink,'stroke-width':4},s);
  var com=[(cx+chest[0]+kneeX)/3,(hipY+chest[1]+kneeY)/3];el('circle',{cx:com[0],cy:com[1],r:6,fill:C.green},s);ln(s,com[0],com[1],com[0],gy,{stroke:C.green,w:1.2,dash:'4 3'});
  if(v.line)pth(s,'M'+P2(ft[0],ft[1])+' Q'+P2(cx-10,hipY)+' '+P2(head[0],head[1]),{stroke:C.orange,w:2,dash:'6 4'});
  var phase=v.t<0.2?'Присед (старт)':v.t<0.7?'пик':'Приземление';var bal=Math.abs(com[0]-ft[0])<30||air>5;
  ktxt(s,380,60,'Ключевая поза: '+phase,{size:16,fill:C.navy,weight:'bold'});okRow(s,380,100,'Центр тяжести над стопами (или в воздухе)',bal);okRow(s,380,124,'В начале есть присед (накопление силы)',!v.bad);
  return '<b>'+phase+'</b> · '+(v.bad?'Без приседа нет накопления силы, и кажется, будто '+'персонаж «просто взлетел».':'Присед → пик → приземление. Когда эти три кадра верны, добавляют внешность.');});};

var VERB={walk:'walk',wave:'wave',jump:'jump',nod:'nod',turn:'turn back'};var AMPK={small:'small',mid:'medium',big:'large'};
P.p7_lib=function(h){panelOf(h,600,240,function(s,v){var fps=+v.fps,n=Math.round(v.sec*fps),inb=Math.max(0,n-3);var x0=30,W=520;
  for(var i=0;i<n;i++){var x=x0+i*W/n;var key=i===0||i===n-1||i===Math.round((n-1)/2);el('rect',{x:x,y:60,width:Math.max(1,W/n-1),height:key?50:30,fill:key?C.orange:'#c9d3df'},s);}
  ktxt(s,x0,140,'Оранжевый = 3 ключевые позы · серый = промежуточные',{size:12,fill:C.muted,weight:'bold'});
  var CAMK={front:'front view, yaw 0°, eye level, medium shot',tq:'three-quarter view, yaw 30°, eye level, medium shot',side:'side view, yaw 90°, eye level, full shot'};var line=VERB[v.verb]+', '+AMPK[v.amp]+', '+v.sec+' s at '+fps+' fps — camera '+CAMK[v.cam||'tq'];wtxt(s,x0,175,line,60,18,{size:12.5,fill:C.navy,weight:'bold'});
  return 'Кадров = '+v.sec+' × '+fps+' = <b>'+n+'</b>, промежуточных '+n+' − 3 = <b>'+inb+'</b>. Строка библиотеки: <code>'+line+'</code>';});};

/* ---------- 8부 ---------- */
var SEC=[['profile','Профиль_персонажа','{"имя":"Хару","возраст":"20+","постоянные":["2 пучка","синяя прядь по центру чёлки","большие голубые глаза"]}'],['camera','Пресет_камеры','{"3/4":{"вбок":45,"вверх_вниз":0,"расстояние":2}}'],['expr','Правила_силы_эмоции','{"улыбка":{"мин":0,"макс":30,"единица":"%"}}'],['light','Пресет_света','{"цвет_темп":5500,"соотношение":1.5}'],['palette','Палитра','{"волосы":"#E08DB8","акцент":"#27428B"}'],['check','Чек-лист_референсов','["анфас","3/4","профиль","низ15","верх30"]']];
P.p8_json=function(h){panelOf(h,600,240,function(s,v){var err=[];SEC.forEach(function(q,i){var on=v[q[0]];if(!on)err.push(q[1]+' отсутствует');var x=20+(i%3)*190,y=20+Math.floor(i/3)*70;el('rect',{x:x,y:y,width:176,height:54,rx:8,fill:on?'#e6f4f1':'#fdecec',stroke:on?C.teal:C.red,'stroke-width':1.6},s);ktxt(s,x+10,y+32,(on?'✔ ':'✘ ')+q[1],{size:13,fill:on?C.teal:C.red,weight:'bold'});});
  if(v.bad&&v.expr)err.push('Правила_силы_эмоции.улыбка.макс: должно быть числом («чуть-чуть»)');
  ktxt(s,20,190,err.length?'Замечания к схеме: '+err.length+'шт.':'Схема пройдена',{size:16,fill:err.length?C.red:C.green,weight:'bold'});
  var js='{'+SEC.filter(function(q){return v[q[0]];}).map(function(q){var t=q[2];if(q[0]==='expr'&&v.bad)t=t.replace('"макс":30','"макс":"чуть-чуть"');return '"'+q[1]+'":'+t;}).join(',')+'}';
  return (err.length?'<b>Внимание</b>: '+err.join(' · '):'<b>Пройдено</b>: все шесть обязательных разделов на месте, типы значений верны.')+'<pre style="white-space:pre-wrap;font-size:12px;margin:6px 0 0">'+js.replace(/</g,'&lt;')+'</pre>';});};

P.p8_sheet=function(h){panelOf(h,600,300,function(s,v){var o={yaw:v.yaw,pitch:v.pitch,dist:v.dist,fov:40,th:0.95,x0:10,y0:10,W:280,H:280,mark:'haru'};var m=rig(s,o);
  var cols=[['Сбоку',v.yaw+'°'],['Вверх/вниз',v.pitch+'°'],['Дистанция',f2(v.dist,1)+'m'],['Кадр',m.shot],['Взгляд',{at:'Смотрит в камеру',away:'Смотрит в сторону'}[v.gaze]||''],['Цвет. темп.',v.k?v.k+'K':''],['Соотн. света',v.ratio?'1:'+v.ratio:''],['Выражения','Улыбка '+v.smile+'%']];
  var miss=cols.filter(function(c){return !c[1];}).map(function(c){return c[0];});cols.forEach(function(c,i){ktxt(s,310,40+i*28,c[0],{size:12.5,fill:C.muted,weight:'bold'});ktxt(s,380,40+i*28,c[1]||'(пусто)',{size:13,fill:c[1]?C.ink:C.red,weight:'bold'});});
  return '<b>Строка листа съёмки</b>: '+cols.map(function(c){return c[1]||'?';}).join(' | ')+(miss.length?'<br>Пустые значения '+miss.join(', ')+' — при пересъёмке эти места получатся другими.':'<br>Все восемь значений заполнены: по этой строке можно переснять тот же кадр.');});};

P.p8_name=function(h){panelOf(h,600,200,function(s,v){var parts=[v.proj,v.who,v.cut,v.type,v.ver];var ok=[/^[a-z0-9-]+$/.test(v.proj),/^[a-z0-9-]+$/.test(v.who),/^f\d+-\d+$/.test(v.cut),true,/^v\d+$/.test(v.ver)];var lab=['Выпуск','Модель','Кадр','Тип','Версия'];
  parts.forEach(function(p,i){var x=20+i*112;el('rect',{x:x,y:40,width:104,height:50,rx:8,fill:ok[i]?'#e6f4f1':'#fdecec',stroke:ok[i]?C.teal:C.red},s);ktxt(s,x+52,62,p,{size:13,anchor:'middle',fill:C.ink,weight:'bold'});ktxt(s,x+52,82,lab[i],{size:11,anchor:'middle',fill:C.muted});});
  var name=parts.join('_')+(v.type==='img'?'.webp':v.type==='spec'?'.json':'.md');var all=ok.every(Boolean);ktxt(s,20,140,name,{size:15,fill:all?C.green:C.red,weight:'bold'});
  return all?'<b>По правилам</b>: только строчные латинские буквы, цифры и дефисы, есть номера кадра и версии.':'<b>Фрагменты не по правилам</b>: '+lab.filter(function(_,i){return !ok[i];}).join(', ')+'. Пробелы, хангыль, «final» и «точно_финал» ломают поиск и сортировку.';});};

var CHKSET={a:['moa',[{},{ribbon:'R'},{noband:true}],['② Лента на правом ухе (слева от зрителя)','③ На повязке нет оборки']],b:['teacher',[{},{pencil:'R'},{hair:'#6b4a2b'}],['② Карандаш за правым ухом','③ Волосы каштановые']],c:['haru',[{},{buns:3},{nostreak:true}],['② Три пучка','③ Нет синей пряди в чёлке']]};
function chkFace(s,cx,cy,r,mark,d){var hair={haru:'#f2a7c3',moa:'#d8c7ad',teacher:'#1f2b4d'}[mark];if(d.hair)hair=d.hair;el('ellipse',{cx:cx,cy:cy-r*0.08,rx:r*1.08,ry:r*1.12,fill:hair,stroke:BC.line,'stroke-width':1.6},s);
  if(mark==='haru'){var nb=d.buns||2;for(var i=0;i<nb;i++){var xx=cx+(i-(nb-1)/2)*r*0.6;el('circle',{cx:xx,cy:cy-r*1.05,r:r*0.28,fill:hair,stroke:BC.line,'stroke-width':1.4},s);}}
  el('ellipse',{cx:cx,cy:cy+r*0.06,rx:r*0.9,ry:r,fill:BC.skin,stroke:BC.line,'stroke-width':1.6},s);el('path',{d:'M'+P2(cx-r*0.9,cy-r*0.3)+' Q'+P2(cx,cy-r*1.1)+' '+P2(cx+r*0.9,cy-r*0.3)+' L'+P2(cx+r*0.9,cy-r*0.55)+' Q'+P2(cx,cy-r*1.25)+' '+P2(cx-r*0.9,cy-r*0.55)+'Z',fill:hair},s);
  if(mark==='haru'&&!d.nostreak)ln(s,cx,cy-r*0.95,cx,cy-r*0.3,{stroke:'#26306b',w:r*0.12});
  if(mark==='moa'){if(!d.noband)el('path',{d:'M'+P2(cx-r*0.85,cy-r*0.72)+' Q'+P2(cx,cy-r*1.2)+' '+P2(cx+r*0.85,cy-r*0.72),fill:'none',stroke:'#fff','stroke-width':r*0.16},s);var sd=d.ribbon==='R'?-1:1;el('path',{d:'M'+P2(cx+sd*r*0.95,cy-r*0.3)+' l'+(r*0.3)+','+(-r*0.2)+' l0,'+(r*0.4)+'z M'+P2(cx+sd*r*0.95,cy-r*0.3)+' l'+(-r*0.3)+','+(-r*0.2)+' l0,'+(r*0.4)+'z',fill:'#fff',stroke:BC.line,'stroke-width':1.2},s);}
  if(mark==='teacher'){var ps=d.pencil==='R'?-1:1;ln(s,cx+ps*r*0.98,cy-r*0.1,cx+ps*r*0.8,cy-r*0.65,{stroke:'#e5b52a',w:r*0.1});}
  [-1,1].forEach(function(e){el('circle',{cx:cx+e*r*0.36,cy:cy,r:r*0.1,fill:'#2c3550'},s);});pth(s,'M'+P2(cx-r*0.25,cy+r*0.45)+' Q'+P2(cx,cy+r*0.55)+' '+P2(cx+r*0.25,cy+r*0.45),{stroke:'#a0505a',w:2});}
P.p8_check=function(h){panelOf(h,600,260,function(s,v){var S=CHKSET[v.set];var mark=S[0];if(v.side){S[1].forEach(function(d,i){chkFace(s,100+i*170,120,55,mark,d);ktxt(s,100+i*170,215,'Кадр '+(i+1),{size:13,anchor:'middle',fill:C.ink,weight:'bold'});});}else{chkFace(s,100,120,55,mark,S[1][1]);ktxt(s,100,215,'Только кадр 2',{size:13,anchor:'middle',fill:C.ink,weight:'bold'});ktxt(s,220,120,'По одному кадру странность заметить трудно',{size:13,fill:C.muted,weight:'bold'});}
  return v.side?'<b>Поставьте рядом и идите по чек-листу</b> (цвет волос → место украшений → одежда → значения цвета → свет): '+S[2].join(' · ')+'. Правьте только этот кадр через Change only.':'По одному всё кажется годным. Включите «Поставить рядом».';});};

/* ---------- 9부 ---------- */
var FROW=['① Камера — вбок, вверх/вниз, расстояние, наклон','② Допуск искажений — масштаб ног, лица, стоп','③ Взгляд — в камеру или в сторону','④ Свет — цвет. темп., соотношение света','⑤ Постоянные — возраст, место украшений, цвет волос'];
var FC=[['Средний план без взгляда',3,{yaw:30,pitch:0,dist:1.6,th:1.2,mark:'haru'}],['Нижний ракурс с длинными ногами',2,{yaw:15,pitch:-40,dist:1.6,th:0.85,fov:60,mark:'sia'}],['Ракурс червя с развалившимся лицом',2,{yaw:10,pitch:-75,dist:2,th:0.85,fov:60,mark:'moa'}],['Верхний ракурс, молодящий героя',5,{yaw:15,pitch:55,dist:2.4,th:0.9,fov:50,mark:'haru'}],
 ['Голландский угол с опрокинутым полом',1,{yaw:25,pitch:0,dist:2.5,th:1,roll:42,mark:'haru'}],['Крупный план с пятнами на лице',4,{yaw:20,pitch:0,dist:0.9,th:1.48,fov:30,mark:'teacher'}],['Лента не с той стороны',5,{yaw:-40,pitch:0,dist:1.2,th:1.4,fov:35,mark:'moa'}],['Поза с вывернутыми суставами',1,{yaw:0,pitch:0,dist:3,th:0.95,mark:'sia',pose:{headTurn:180}}]];
P.p9_order=function(h){var step=0,last=-1;var btn=ctl(h).querySelector('[data-next]');function draw(){var v=V(h);var k=+v.c;if(k!==last){step=0;last=k;}var F=FC[k];var s=svgOf(h,600,320,'Диагноз неудачи');bg(s,600,320);
  var o=Object.assign({x0:10,y0:10,W:280,H:300,fov:F[2].fov||40},F[2]);rig(s,o);if(k===5){var g=clipTo(s,10,10,280,300);el('rect',{x:150,y:10,width:140,height:300,fill:'#000',opacity:0.55},g);}
  if(k===6){ktxt(s,150,300,'Лента слева от зрителя',{size:12,anchor:'middle',fill:C.red,weight:'bold'});}
  FROW.forEach(function(t,i){var y=40+i*50;var done=i<step,hit=done&&i===F[1]-1;var pass=done&&i<F[1]-1;el('rect',{x:310,y:y-22,width:280,height:40,rx:8,fill:hit?'#fdecec':pass?'#e6f4f1':'#f6f8fa',stroke:hit?C.red:pass?C.teal:'#d5dbe2','stroke-width':hit?2.4:1.2},s);wtxt(s,320,y,(hit?'✘ ':pass?'✔ ':'')+t,34,14,{size:12,fill:hit?C.red:C.ink,weight:hit?'bold':'normal'});});
  var found=step>=F[1];out(h).innerHTML=found?'<b>Первая проблемная строка: '+FROW[F[1]-1]+'</b>. Правьте только этот фрагмент. Смотрите ниже карточку сбоя '+(k+1)+', там есть фрагмент для исправления.':'Сбой '+(k+1)+' · '+F[0]+' — нажмите «Проверить следующую строку» и идите сверху вниз ('+step+' / 5).';btn.disabled=found;}
  btn.addEventListener('click',function(){step++;draw();});allIn(h,draw);draw();};

P.p9_drift=function(h){panelOf(h,600,260,function(s,v){var sc=clamp(0.8-(v.word==='school'?0.35:0.15*(v.pitch>30?1:0))-0.006*v.pitch+(v.age?0.3:0)+(v.bg?0.1:0),0,1);
  var Hh=lerp(48,34,sc),T=230;var x=120;el('circle',{cx:x,cy:20+Hh*0.6,r:Hh*0.55,fill:BC.skin,stroke:BC.line,'stroke-width':2},s);capsule(s,[[x,20+Hh*1.1],[x,20+Hh*1.1+(T-Hh)*0.45]],Hh*0.7,'#c5b6e2',BC.line,1.8);
  capsule(s,[[x-10,20+Hh*1.1+(T-Hh)*0.45],[x-10,20+T]],Hh*0.25,BC.skin,BC.line,1.6);capsule(s,[[x+10,20+Hh*1.1+(T-Hh)*0.45],[x+10,20+T]],Hh*0.25,BC.skin,BC.line,1.6);
  bar(s,260,60,200,'Читается как взрослый (пример)',sc,0,1,[0.7,1],f2(sc,2));okRow(s,260,110,'Материал и крой вместо названия одежды (preppy look)',v.word==='preppy');okRow(s,260,134,'Указан взрослый возраст',v.age);okRow(s,260,158,'Верхний ракурс не более 30°',v.pitch<=30);okRow(s,260,182,'Класс как фон заменён',v.bg);
  return 'Читается как взрослый <b>'+f2(sc,2)+'</b>. '+(sc>=0.7?'Даже в наряде в школьном стиле читается взрослая модель 20+ лет.':'Название одежды, сильный верхний ракурс и пропущенный возраст вместе делают героя моложе, чем задумано.');});};

/* ---------- 선 넘었다 (요청 횟수) ---------- */
P.cross=function(h){var sp=JSON.parse(h.getAttribute('data-spec'));var n=0;var box=ctl(h);box.innerHTML='<button type="button" class="btn" data-go>Следующий запрос</button> <button type="button" class="btn" data-reset>Сначала</button>';
  var NM={haru:'Хару',sia:'Сия',moa:'Моа',teacher:'учительница рисования',fruitfly:'Режиссёр-дрозофила',jupanbot:'Оператор АбаБот'};var L=sp.reqs.length;
  function draw(){var s=svgOf(h,600,240,'Хлопушка запросов');bg(s,600,240);el('rect',{x:20,y:30,width:200,height:150,rx:10,fill:'#2b3038'},s);for(var i=0;i<6;i++)el('rect',{x:20+i*34,y:14,width:30,height:16,fill:i%2?'#fff':'#2b3038',stroke:'#2b3038'},s);
    ktxt(s,120,90,'Запрос',{size:16,anchor:'middle',fill:'#fff',weight:'bold'});ktxt(s,120,150,String(n),{size:52,anchor:'middle',fill:n>L?'#ff8a7a':'#ffffff',weight:'bold'});ktxt(s,120,205,NM[sp.model]+': лимит '+L+' ит.',{size:13,anchor:'middle',fill:C.ink,weight:'bold'});
    for(var k=0;k<Math.min(n,L+1);k++){var y=30+k*32,lineq=k>=L,cond=k===L-1;var t=lineq?sp.line:sp.reqs[k];var st=lineq?'Перебор!':cond?'Условно OK — «Это в последний раз»':'OK';
      ktxt(s,250,y+12,(k+1)+'. '+t,{size:12.5,fill:lineq?C.red:C.ink,weight:lineq?'bold':'normal'});ktxt(s,580,y+12,st,{size:12,anchor:'end',fill:lineq?C.red:cond?C.orange:C.green,weight:'bold'});}
    var o=out(h);if(n>L)o.innerHTML='<b style="color:#c9302c">'+NM[sp.model]+'</b>: '+sp.scold+'<br><b>Оператор Доктор</b>: '+sp.fix;else if(n===0)o.innerHTML=NM[sp.who]+': нажимайте запросы по одному. '+NM[sp.model]+': запросов принимается не больше '+L+'.';else o.innerHTML=n===L?'<b>'+NM[sp.model]+'</b>: Хорошо… но это в последний раз.':'<b>'+NM[sp.model]+'</b>: OK! Попробую.';
    box.querySelector('[data-go]').disabled=n>L;shots();}
  var ph=document.createElement('div');ph.className='crossshots';ph.style.cssText='display:flex;flex-wrap:wrap;gap:12px;margin:10px 12px 12px';h.parentNode.appendChild(ph);
  function pic(i,cap,red){var k=sp.imgs[i],w='<figure style="margin:0;flex:1 1 220px;max-width:300px">';
    if(sp.have&&sp.have[i]){w+='<div style="position:relative"><img src="'+sp.pre+k+'.webp" alt="'+cap+'" style="width:100%;display:block;border-radius:8px'+(red?';outline:3px solid #c9302c':'')+'">';
      if(red&&sp.marks&&sp.marks.length){w+='<svg viewBox="0 0 100 150" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">';
        sp.marks.forEach(function(m){if(m.t==='o')w+='<ellipse cx="'+m.x+'" cy="'+m.y+'" rx="'+m.r+'" ry="'+(m.r*1.0)+'" fill="none" stroke="#e0201b" stroke-width="1.4"/>';
          else if(m.t==='a')w+='<line x1="'+m.x+'" y1="'+m.y+'" x2="'+m.x2+'" y2="'+m.y2+'" stroke="#e0201b" stroke-width="1.4"/><circle cx="'+m.x2+'" cy="'+m.y2+'" r="1.6" fill="#e0201b"/>';});
        w+='</svg>';}
      w+='</div>';}
    else w+='<div class="ph-img" style="aspect-ratio:2/3;display:flex;align-items:center;justify-content:center;text-align:center;border:2px dashed #c9d1da;border-radius:8px;color:#6b7785;font-size:13px;padding:8px">Изображение готовится · '+k+'</div>';
    return w+'<figcaption style="font-size:13px;margin-top:4px'+(red?';color:#c9302c;font-weight:bold':'')+'">'+cap+'</figcaption></figure>';}
  function shots(){if(n===0){ph.innerHTML='';return;}
    if(n<=L){ph.innerHTML=pic(n-1,'Годный кадр '+n+' — '+sp.reqs[n-1]);return;}
    var notes='<div style="flex:1 1 100%;background:#fff1f0;border-left:4px solid #c9302c;padding:8px 12px;border-radius:6px;font-size:14px"><b style="color:#c9302c">Красная ручка</b> '+sp.pen.map(function(t,i){return (i+1)+'. '+t;}).join('<br>')+(sp.real?'<br><span style="color:#555">Реальный результат: '+sp.real+'</span>':'')+'</div>';
    ph.innerHTML=pic(L,'Брак — '+sp.line,true)+pic(L+1,'Исправленный кадр — камеру переставили')+notes;}
  box.querySelector('[data-go]').addEventListener('click',function(){n++;draw();});box.querySelector('[data-reset]').addEventListener('click',function(){n=0;draw();});draw();};
/* ===================== 실전 연습장 (15 카메라 앵글 편) ===================== */
function practice(){var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'set');
  setStage();guessShot();workshop();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}

/* 촬영 세트장: 목표 컷에 맞게 카메라 값을 정한다 */
var SETT={power:['Властный кадр в полный рост (Моа)','moa',function(v,m){return [['Вверх/вниз −10° ~ −25°',v.pitch<=-10&&v.pitch>=-25],['План — полный рост',m.shot==='общий план'],['Подбородок ÷ лоб не более 1.3×',m.chinOverFore<=1.3]];}],
 friendly:['Дружелюбный средний план 3/4 (Хару)','haru',function(v,m){var a=Math.abs(v.yaw);return [['Поворот вбок 30° ~ 60°',a>=30&&a<=60],['Вверх/вниз −5° ~ +15°',v.pitch>=-5&&v.pitch<=15],['План — средний',m.shot==='средний план']];}],
 profile:['Кадр с чётким профилем (Сия)','sia',function(v,m){var a=Math.abs(v.yaw);return [['Поворот вбок 80° ~ 100°',a>=80&&a<=100],['Вверх/вниз −10° ~ +10°',Math.abs(v.pitch)<=10],['План — полный рост или до колен',m.shot==='общий план'||m.shot==='по колено']];}],
 space:['Дальний план с пространством (учительница рисования)','teacher',function(v,m){return [['План — дальний',m.shot==='дальний план'],['Вверх/вниз 0° ~ +25°',v.pitch>=0&&v.pitch<=25],['Поворот вбок не более 60°',Math.abs(v.yaw)<=60]];}]};
function setStage(){var S=document.getElementById('set');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tk=q('target').value,T=SETT[tk];var v={yaw:+q('yaw').value,pitch:+q('pitch').value,dist:+q('dist').value};
    var s=sv(S,'.g1',420,330,'Кадр камеры');var m=rig(s,{yaw:v.yaw,pitch:v.pitch,dist:v.dist,fov:40,th:clamp(1.5-(v.dist-0.6)*0.25,0.85,1.5),x0:10,y0:10,W:400,H:310,mark:T[1]});
    var it=T[2](v,m);var all=it.every(function(x){return x[1];});if(all&&touched)hit[tk]=1;board(S.querySelector('.board'),it.map(function(x){return [x[0],x[1]?'Верно':'Ещё нет',x[1]];}));
    var s2=sv(S,'.g2',330,330,'Карта камеры');camMap(s2,165,100,80,v);pitchMap(s2,165,290,90,v);
    var M=[!!hit.power,!!hit.friendly,Object.keys(hit).length===4];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['fruitfly','e09','Режиссёр-дрозофила','Цель: '+T[0]+'. Совпало пунктов '+it.filter(function(x){return x[1];}).length+' / 3.'],['doctor','e10','Оператор Доктор','Сейчас изменено пунктов: '+m.shot+' · вбок '+v.yaw+'° · вверх/вниз '+v.pitch+'° · '+f2(v.dist,1)+'m.'],['x2','e16','Помощник X2',all?'Записано на хлопушке! К следующей цели.':'Настраивайте по порядку: вбок → вверх/вниз → расстояние.']]);}
  wire(S,upd);upd();}

/* 샷 감별대: 카메라 화면을 보고 샷 이름 맞히기 */
var GS={front:['Анфас, полный рост',{yaw:0,pitch:0,dist:3.4}],tq:['Средний план 3/4',{yaw:45,pitch:0,dist:1.5,th:1.25}],side:['Профиль (90°), полный рост',{yaw:90,pitch:0,dist:3.4}],back:['сзади 3/4',{yaw:150,pitch:0,dist:3.2}],
 low:['Ракурс снизу',{yaw:20,pitch:-30,dist:2.6}],high:['Высокий ракурс',{yaw:20,pitch:40,dist:3}],close:['крупный план',{yaw:15,pitch:0,dist:0.8,th:1.48,fov:30}],long:['дальний план',{yaw:20,pitch:5,dist:9}],dutch:['Голландский угол',{yaw:20,pitch:0,dist:3,roll:25}]};
var GSK=Object.keys(GS);
function guessShot(){var S=document.getElementById('guess');if(!S)return;var r=rng(Date.now()%9973+5);var cur=null,streak=0,seen={},wrong=0,right=0,touched=false;
  var box=S.querySelector('.gopts');box.innerHTML='<div class="opts erow">'+GSK.map(function(e){return '<button type="button" data-e="'+e+'">'+GS[e][0]+'</button>';}).join('')+'</div>';
  function next(){var k;do{k=GSK[Math.floor(r()*GSK.length)];}while(k===cur);cur=k;box.querySelectorAll('button').forEach(function(b){b.classList.remove('ok','no');});draw();}
  function draw(){var s=sv(S,'.g1',420,330,'Угадать план');var c=GS[cur][1];rig(s,Object.assign({fov:40,th:0.95,x0:10,y0:10,W:400,H:310,mark:['haru','sia','moa','teacher'][Math.floor(r()*4)]},c));S.querySelector('.g1').setAttribute('data-ans',cur);upd();}
  box.querySelectorAll('[data-e]').forEach(function(b){b.addEventListener('click',function(){touched=true;var ok=b.dataset.e===cur;if(ok){streak++;right++;seen[cur]=1;b.classList.add('ok');}else{streak=0;wrong++;b.classList.add('no');}upd('Ответ: '+GS[cur][0]);if(ok)setTimeout(next,600);});});
  function upd(said){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['Серия ответов',streak,streak>=3],['Угадано типов',n+' / 9',n>=6],['Угадано',right,right>=5],['Неверно',wrong,wrong===0]]);
    var M=[streak>=3,n>=6,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s2=sv(S,'.g2',330,200,'Угадано');GSK.forEach(function(e,i){var x=8+(i%3)*106,y=10+Math.floor(i/3)*62;var ok=seen[e];el('rect',{x:x,y:y,width:100,height:54,rx:7,fill:ok?'#e8f6ec':'#f2f4f7',stroke:ok?C.green:'#d5dbe2'},s2);wtxt(s2,x+6,y+22,GS[e][0],10,15,{size:11.5,fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','Оператор Доктор',said||'Смотрите по порядку: размер фигуры → горизонт → поворот лица → наклон кадра.'],['jupanbot','e16','Оператор АбаБот','Названия я выучил… а на экране путаюсь!'],['x3','e04','Помощник X3','Горизонт ниже стоп — нижний ракурс, выше головы — верхний.']]);}
  next();}

/* 샷 문장 공방 */
var WK=['yaw','pitch','shot','gaze','light','expr','age'],WN={yaw:'① Поворот вбок',pitch:'② Вверх/вниз',shot:'③ План (расстояние)',gaze:'④ Взгляд',light:'⑤ Свет',expr:'⑥ Мимика',age:'Герой и возраст'};
var WS={yaw:[['','(выбрать)'],['0','Спереди 0°'],['45','3/4 45°'],['90','Сбоку 90°']],pitch:[['','(выбрать)'],['0','Уровень глаз 0°'],['-15','Нижний −15°'],['30','Верхний +30°'],['-70','От пола −70°']],
 shot:[['','(выбрать)'],['cu','Крупный 0.8m'],['ms','Средний 1.5m'],['fs','Полный рост 3m'],['ls','Дальний 8m']],gaze:[['','(выбрать)'],['at','Смотрит в камеру'],['away','В сторону (к свободному месту)']],
 light:[['','(выбрать)'],['day','5500K · 1:1.5'],['eve','3200K · 1:2'],['drama','5500K · 1:4']],expr:[['','(выбрать)'],['s10','Улыбка 10%'],['s15','Улыбка 15%'],['s70','Улыбка 70%'],['none','smile']],age:[['','(выбрать)'],['adult','Взрослый 20+ лет, школьный стиль — preppy look'],['student','Учащийся, school uniform']]};
var WT={yaw:{'0':'front view (yaw 0°)','45':'three-quarter view (yaw 45°)','90':'side profile (yaw 90°)'},pitch:{'0':'eye level','-15':'low angle 15° below eye level','30':'high angle 30°','-70':'from the floor 70° below'},
 shot:{cu:'close-up, 0.8 m',ms:'medium shot from head to waist, 1.5 m',fs:'full body head to toe, 3 m',ls:'long shot, she fills a third of the frame, 8 m'},gaze:{at:'looking straight into the camera',away:'looking toward the open side of the frame'},
 light:{day:'5500K, key-to-fill 1:1.5',eve:'3200K warm, key-to-fill 1:2',drama:'5500K, key-to-fill 1:4'},expr:{s10:'gentle smile 10%',s15:'smile 15%',s70:'big laugh 70%',none:'smile'},age:{adult:'adult woman in her twenties, preppy look as adult fashion',student:'student in a school uniform'}};
var WG={ad:['Главный кадр для примерочной (Моа, блейзер в школьном стиле)',{yaw:['45'],pitch:['0'],shot:['fs','ms'],gaze:['at'],light:['day'],expr:['s10','s15'],age:['adult']}],memo:['Кадр воспоминания (Сия, трикотаж)',{yaw:['45','90'],pitch:['0'],shot:['ms'],gaze:['away'],light:['eve'],expr:['s10'],age:['adult']}]};
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false,done={};var box=S.querySelector('.ow');
  box.innerHTML=WK.map(function(k){return '<label>'+WN[k]+' <select name="'+k+'">'+WS[k].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select></label>';}).join('');
  function upd(e){if(e)touched=true;var g=S.querySelector('[name=goal]').value,G=WG[g];var v={};WK.forEach(function(k){v[k]=S.querySelector('[name='+k+']').value;});
    var rows=WK.map(function(k){var ok=!!v[k]&&G[1][k].indexOf(v[k])>=0;return [WN[k],!v[k]?'Пусто':ok?'Верно':'Не совпадает с целью',ok];});var warn=[];
    if(v.pitch==='-70')warn.push('От пола −70°: предел превышен, лицо разваливается');if(v.shot==='cu'&&v.light==='drama')warn.push('Крупный план + 1:4: пятна на лице');if(v.age==='student')warn.push('school uniform: выглядит моложе, чем задумано');if(v.expr==='none')warn.push('Только smile: нет силы');
    board(S.querySelector('.board'),rows);var n=rows.filter(function(r){return r[2];}).length;var all=n===7&&!warn.length;if(all&&touched)done[g]=1;
    var pre=S.querySelector('.g1 pre');if(pre)pre.textContent=(g==='ad'?'Moa':'Sia')+' (fixed look as attached). '+WK.filter(function(k){return v[k];}).map(function(k){return WT[k][v[k]];}).join('; ')+'. No logos, no text.';
    var s2=sv(S,'.g2',330,300,'Предпросмотр');var shotD={cu:0.8,ms:1.5,fs:3.2,ls:8}[v.shot]||3;rig(s2,{yaw:+(v.yaw||0),pitch:+(v.pitch||0),dist:shotD,fov:40,th:v.shot==='cu'?1.48:v.shot==='ms'?1.25:0.95,x0:10,y0:10,W:310,H:280,mark:g==='ad'?'moa':'sia'});
    var M=[n===7&&!warn.length,!!done.ad,!!done.memo];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['fruitfly','e09','Режиссёр-дрозофила','Цель: '+G[0]+'. Проверка '+n+' / 7.'],['doctor','e10','Оператор Доктор',warn.length?'⚠ '+warn.join(' · '):'Конфликтующих фрагментов нет.'],['x2','e16','Помощник X2',all?'Эту фразу я перенёс в лист съёмки как есть!':'Заполните пустые и не совпадающие с целью фрагменты.']]);}
  wire(S,upd);upd();}

/* 진단 데스크 */
var DESK_CA=['① Камера','② Допуск искажений','③ Взгляд','④ Свет','⑤ Постоянные'];
var DESK_SYM=[['Расстояние и угол верны, но герой главного кадра смотрит в пустоту',2],['Добавили только from below — ноги занимают почти весь рост',1],['Взгляд от самого пола: от лица виден только низ подбородка',1],['Добавили school uniform — выглядит намного моложе заданных 20+ лет',4],
 ['Добавили dutch angle — пол опрокинулся как горка',0],['Половина лица на крупном плане чёрная и в пятнах',3],['В кадре 3/4 лента Моа оказалась на другом ухе',4],['Повернули только голову на 180°, и шея перекрутилась',0]];
function desk(){var S=document.getElementById('desk');if(!S)return;var r=rng(Date.now()%7919+11);var cur=-1,streak=0,seen={},wrong=0,right=0,touched=false;var opts=S.querySelector('.deskopts');
  opts.innerHTML=DESK_CA.map(function(c,i){return '<button type="button" data-i="'+i+'">'+c+'</button>';}).join('');
  function next(){var k;do{k=Math.floor(r()*DESK_SYM.length);}while(k===cur);cur=k;S.querySelector('.sym').textContent='Симптом: '+DESK_SYM[k][0];opts.querySelectorAll('button').forEach(function(b){b.classList.remove('ok','no');});upd();}
  opts.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){touched=true;var ok=+b.dataset.i===DESK_SYM[cur][1];if(ok){streak++;right++;seen[cur]=1;b.classList.add('ok');}else{streak=0;wrong++;b.classList.add('no');}upd(ok?'Верно. '+DESK_CA[DESK_SYM[cur][1]]+': здесь первый сбой.':'Посмотрите ещё раз. Идите сверху вниз.');if(ok)setTimeout(next,550);});});
  function upd(said){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['Серия ответов',streak,streak>=3],['Угаданные симптомы',n+' / 8',n>=8],['Угадано',right,right>=5],['Неверно',wrong,wrong===0]]);
    var M=[streak>=3,n>=8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Оператор Доктор',said||'По порядку: ① камера → ② искажения → ③ взгляд → ④ свет → ⑤ постоянные.'],['sia','e13','Сия','Выберите только первую строку, где есть сбой.']]);}
  next();}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b)return;var box=b.parentNode;var pre=box.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){b.textContent='Скопировано';},function(){b.textContent='Выделите и скопируйте сами';});}else b.textContent='Выделите и скопируйте сами';});
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Найти понятие (напр.: кисть, головы, объектив)';inp.setAttribute('aria-label','Поиск по указателю знаний');
  var TY={Concept:'понятие',Method:'метод',Analogy:'Аналогия',Application:'Применение',OpenQuestion:'Открытые вопросы'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Рядом: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">К объяснению →</a></div>';}).join('');}
  inp.addEventListener('input',render);render();var ex=document.getElementById('export-mount');if(!ex)return;
  ex.innerHTML='<div class="exp-btns"><button class="btn" data-x="json">kg.json</button><button class="btn" data-x="ld">JSON-LD</button><button class="btn" data-x="ttl">Turtle (Protégé)</button><button class="btn" data-x="csv">CSV (Neo4j·Gephi)</button><button class="btn" data-x="bib">BibTeX</button><button class="btn" data-x="ris">RIS</button></div>';
  function dl(name,text,type){var b=new Blob([text],{type:type||'text/plain'});var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);}
  var base=K.page;var refs=JSON.parse((document.getElementById('refs-csl')||{textContent:'[]'}).textContent);
  ex.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var x=b.getAttribute('data-x');
    if(x==='json')dl(base+'.kg.json',JSON.stringify(K,null,2),'application/json');
    if(x==='ld')dl(base+'.jsonld',document.getElementById('kg-ld').textContent,'application/ld+json');
    if(x==='ttl'){var t='@prefix lab: <urn:lab:> .\n@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .\n@prefix skos: <http://www.w3.org/2004/02/skos/core#> .\n\n';K.nodes.forEach(function(n){t+='<urn:'+n.id+'> a lab:'+n.type+' ;\n  skos:prefLabel "'+n.label.ko+'"@ko , "'+n.label.en+'"@en ;\n  rdfs:comment "'+n.definition.ko.replace(/"/g,'\\"')+'"@ko .\n\n';});K.edges.forEach(function(e){t+='<urn:'+e.s+'> lab:'+e.p+' <urn:'+e.o+'> .\n';});dl(base+'.ttl',t,'text/turtle');}
    if(x==='csv'){var c='id,type,label_ko,label_en,anchor\n'+K.nodes.map(function(n){return [n.id,n.type,n.label.ko,n.label.en,n.page+n.anchor].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"';}).join(',');}).join('\n');c+='\n\nsource,relation,target\n'+K.edges.map(function(e){return [e.s,e.p,e.o].join(',');}).join('\n');dl(base+'.csv',c,'text/csv');}
    if(x==='bib')dl(base+'.bib',refs.map(function(r){return '@misc{'+r.id+',\n  title = {'+r.title+'},\n  author = {'+r.author+'},\n  note = {'+(r.note||'')+'},\n  year = {'+r.year+'}\n}';}).join('\n\n'));
    if(x==='ris')dl(base+'.ris',refs.map(function(r){return 'TY  - GEN\nTI  - '+r.title+'\nAU  - '+r.author+'\nPY  - '+r.year+'\nN1  - '+(r.note||'')+'\nER  - ';}).join('\n'));});});}

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Не удалось загрузить опыт.';if(window.console)console.warn(k,e);}}});
  document.querySelectorAll('.quiz').forEach(quiz);kg();practice();
  var pr=document.getElementById('prog');if(pr)window.addEventListener('scroll',function(){var d=document.documentElement;pr.style.width=(100*d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight))+'%';},{passive:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* ---------- 외국어판: 그림 안 글자가 상자·옆 글자·그림 밖으로 넘치면 글자 크기만 줄인다 ---------- */
(function(){
  var T=0;
  function bb(e){try{return e.getBBox();}catch(x){return null;}}
  function shrink(t,k){var b=+t.dataset.fs0||parseFloat(getComputedStyle(t).fontSize)||12;t.dataset.fs0=b;var c=parseFloat(t.style.fontSize)||b;t.style.fontSize=Math.max(b*0.55,c*k).toFixed(2)+'px';}
  function one(svg){
    var vb=svg.viewBox&&svg.viewBox.baseVal;if(!vb||!vb.width||!svg.getClientRects().length)return;
    var ts=[].slice.call(svg.querySelectorAll('text')).filter(function(t){return !t.closest('[transform],defs')&&t.textContent.trim().length>1;});if(!ts.length)return;
    var rs=[].slice.call(svg.querySelectorAll('rect')).filter(function(r){return !r.closest('[transform],defs');}).map(bb).filter(function(r){return r&&r.width>24&&r.height>12&&r.height<90&&r.width<vb.width*0.8;});
    ts.forEach(function(t){t.style.fontSize='';
      var b=bb(t);if(!b||!b.width)return;
      var L=vb.x+2,R=vb.x+vb.width-2,an=getComputedStyle(t).textAnchor,x=an==='middle'?b.x+b.width/2:an==='end'?b.x+b.width:b.x;
      var room=an==='middle'?2*Math.min(x-L,R-x):an==='end'?x-L:R-x;if(room>20&&b.width>room)shrink(t,room/b.width);
      b=bb(t);var cy=b.y+b.height/2;
      rs.forEach(function(r){if(cy<r.y||cy>r.y+r.height||x<r.x-1||x>r.x+r.width+1)return;if(an!=='middle'&&b.width>r.width*2.2)return;
        var w=an==='middle'?2*Math.min(x-r.x,r.x+r.width-x)-4:an==='end'?x-r.x-3:r.x+r.width-x-3;
        if(w>r.width*0.5&&b.width>w){shrink(t,w/b.width);b=bb(t);}});
    });
    for(var n=0;n<3;n++){var B=ts.map(bb),hit=false;
      for(var i=0;i<ts.length;i++)for(var j=i+1;j<ts.length;j++){var p=B[i],q=B[j];if(!p||!q)continue;
        var oy=Math.min(p.y+p.height,q.y+q.height)-Math.max(p.y,q.y),ox=Math.min(p.x+p.width,q.x+q.width)-Math.max(p.x,q.x);
        if(oy>Math.min(p.height,q.height)*0.5&&ox>-4&&ox<Math.min(p.width,q.width)*0.9){var k=Math.max(0.7,1-(ox+6)/(p.width+q.width));shrink(ts[i],k);shrink(ts[j],k);B[i]=bb(ts[i]);B[j]=bb(ts[j]);hit=true;}}
      if(!hit)break;}
  }
  function run(){T=0;document.querySelectorAll('svg[viewBox]').forEach(function(s){if(s.querySelector('text'))one(s);});}
  function ask(){if(!T)T=requestAnimationFrame(run);}
  ['input','change','click'].forEach(function(e){document.addEventListener(e,ask);});
  window.addEventListener('load',function(){ask();setTimeout(ask,400);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ask);
  if('IntersectionObserver' in window)document.addEventListener('DOMContentLoaded',function(){var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;}))ask();});document.querySelectorAll('.panel,.scene').forEach(function(p){o.observe(p);});});
})();
