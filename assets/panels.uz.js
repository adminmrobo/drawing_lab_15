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
function svgOf(h,W,H,label){h.innerHTML='';return el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':'Tajriba rasmi: '+(label||noteOf(h))},h);}
function noteOf(h){var n=h.parentNode&&h.parentNode.querySelector('.ph small');return n?n.textContent:'';}
function canvasOf(h,W,H,mw){h.innerHTML='';var c=document.createElement('canvas');c.width=W;c.height=H;c.style.width='100%';c.style.maxWidth=(mw||W*1.2)+'px';c.style.margin='0 auto';c.style.height='auto';c.style.display='block';c.style.borderRadius='10px';c.setAttribute('role','img');c.setAttribute('aria-label','Tajriba rasmi: '+noteOf(h));h.appendChild(c);return c;}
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
  var shot;if(inF(ft)&&inF(top)){shot=figPx<0.42*H?'Uzoq plan':'Toʻliq boʻy';}else if(inF(kn)&&inF(top))shot='Tizzagacha plan';else if(inF(pl)&&inF(eye))shot='Oʻrta plan';else if(inF(ch)&&inF(eye))shot='Koʻkrakkacha plan';else if(inF(chin)&&inF(eye))shot='Yirik plan';else shot='Oʻta yirik plan';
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
function camTag(s,x,y,o){ktxt(s,x,y,'Yon '+f2(o.yaw||0,0)+'° · yuqori/past '+(o.pitch>0?'+':'')+f2(o.pitch||0,0)+'° · masofa '+f2(o.dist,1)+'m'+(o.roll?' · qiyalik '+f2(o.roll,0)+'°':''),{size:11.5,fill:C.navy,weight:'bold'});}
/* 작은 카메라 지도: 위에서 본 인물과 카메라 */
function camMap(s,x,y,R,o){el('circle',{cx:x,cy:y,r:R,fill:'#f6f8fa',stroke:'#d5dbe2'},s);el('circle',{cx:x,cy:y,r:6,fill:C.ink},s);ln(s,x,y,x,y+12,{stroke:C.ink,w:2});
  var a=rad(o.yaw||0),k=clamp((o.dist||3)/6,0.15,1);var cx=x+Math.sin(a)*R*k,cy=y+Math.cos(a)*R*k;el('rect',{x:cx-7,y:cy-5,width:14,height:10,rx:2,fill:C.orange,transform:'rotate('+(-(o.yaw||0))+' '+cx+' '+cy+')'},s);ln(s,cx,cy,x,y,{stroke:C.orange,w:1.2,dash:'4 3'});
  ktxt(s,x,y+R+14,'Kamera oʻrni (tepadan)',{size:11,anchor:'middle',fill:C.muted});}
/* 카메라 옆모습 지도: 높이(피치) */
function pitchMap(s,x,y,R,o){ln(s,x-R,y,x+R,y,{stroke:'#d5dbe2',w:1.4});ln(s,x,y,x,y-50,{stroke:C.ink,w:4});el('circle',{cx:x,cy:y-56,r:7,fill:C.ink},s);
  var p=rad(o.pitch||0),k=clamp((o.dist||3)/6,0.2,1);var cx=x+Math.cos(p)*R*k,cy=y-30-Math.sin(p)*R*k;el('rect',{x:cx-7,y:cy-5,width:14,height:10,rx:2,fill:C.orange},s);ln(s,cx,cy,x,y-30,{stroke:C.orange,w:1.2,dash:'4 3'});
  ktxt(s,x,y+16,'Kamera balandligi (yondan)',{size:11,anchor:'middle',fill:C.muted});}
/* ===================== 실험 패널 (15 카메라 앵글 편) ===================== */
function V(h){var v={};ctl(h).querySelectorAll('input,select').forEach(function(i){v[i.name]=i.type==='checkbox'?i.checked:(i.tagName==='SELECT'?i.value:+i.value);});return v;}
function okRow(s,x,y,t,ok){ktxt(s,x,y,(ok?'✔ ':'✘ ')+t,{size:12.5,fill:ok?C.green:C.red,weight:'bold'});}
function bar(s,x,y,w,lab_,v,mn,mx,good,txt){ktxt(s,x,y-6,lab_,{size:12,fill:C.muted,weight:'bold'});el('rect',{x:x,y:y,width:w,height:12,rx:6,fill:'#e9edf2'},s);
  if(good)el('rect',{x:x+w*(clamp(good[0],mn,mx)-mn)/(mx-mn),y:y,width:w*(clamp(good[1],mn,mx)-clamp(good[0],mn,mx))/(mx-mn),height:12,rx:4,fill:'#d6f0dd'},s);
  var t=clamp((v-mn)/(mx-mn),0,1);el('rect',{x:x,y:y,width:w*t,height:12,rx:6,fill:C.teal,opacity:0.8},s);ktxt(s,x+w+6,y+11,txt,{size:12,fill:C.ink,weight:'bold'});}
function panelOf(h,W,H,draw){function go(){var s=svgOf(h,W,H);bg(s,W,H);var t=draw(s,V(h));out(h).innerHTML=t||'';}allIn(h,go);go();}
function dg(a){return f2(a,0)+'°';}
function partAt(y){return y>1.45?'Koʻz':y>1.3?'Iyak·yelka':y>1.05?'Koʻkragidan':y>0.8?'Bel':y>0.4?'Tizza':'Toʻpiq';}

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
  return '<b>'+m.shot+'</b> · ekrandagi bosh nisbati '+f2(m.app,1)+(m.horizon!=null?' · ufq '+partAt(m.cam.C[1])+' balandligida':'')+'. Qahramon qimirlamadi. Faqat uchta kamera qiymati oʻzgardi (yon '+dg(v.yaw)+', yuqori/past '+(v.pitch>0?'+':'')+dg(v.pitch)+', masofa '+f2(v.dist,1)+'m).';});};

/* ---------- 1부 ---------- */
var SIX=[['subj','Mavzu','Haru, adult in her twenties, fixed look as attached'],['style','Ifoda','anime illustration, clean lineart, gentle smile 10%'],['comp','Kompozitsiya','full body, front view, eye level, 3.5 m'],['light','Yoritish','soft front light, 5500K, ratio 1:1.5'],['bg','Fon','clean seamless white #FFFFFF'],['cons','Cheklovlar','adult proportions, no logos, no text']];
P.p1_six=function(h){panelOf(h,600,300,function(s,v){var n=0;var r=rng(Date.now()%997+7);
  SIX.forEach(function(q,i){var on=v[q[0]];if(on)n++;var x=20+(i%3)*190,y=20+Math.floor(i/3)*80;el('rect',{x:x,y:y,width:176,height:64,rx:10,fill:on?'#e6f4f1':'#fff4e8',stroke:on?C.teal:C.orange,'stroke-width':2,'stroke-dasharray':on?null:'6 4'},s);
    ktxt(s,x+10,y+22,(on?'✔ ':'? ')+q[1],{size:14,fill:on?C.teal:C.orange,weight:'bold'});ktxt(s,x+10,y+44,on?'Men belgilayman':'Vosita tanlaydi (oʻrtacha)',{size:12,fill:C.muted});});
  /* 카메라: 구도 조각이 비면 컷마다 다른 자리 */
  var cy=230;ktxt(s,20,cy-24,'Kamera oʻrni — uch kadr',{size:12.5,fill:C.ink,weight:'bold'});
  for(var k=0;k<3;k++){var x=40+k*190;camMap(s,x+50,cy+16,34,v.comp?{yaw:0,dist:3.5}:{yaw:Math.round(r()*300-150),dist:1+r()*5});}
  var miss=SIX.filter(function(q){return !v[q[0]];}).map(function(q){return q[1];});
  var pr=SIX.filter(function(q){return v[q[0]];}).map(function(q){return '['+q[1]+'] '+q[2];}).join(' ');
  return '<b>Tashxis '+n+' / 6</b>'+(miss.length?' — boʻsh boʻlaklar: '+miss.join(', ')+'. Bu boʻlakni vosita oʻrtacha qiymat bilan toʻldiradi'+(v.comp?'':' (kompozitsiya boʻsh, kamera oʻrni har kadrda har xil chiqdi)')+'.':' — hamma boʻlakni oʻzingiz belgiladingiz. Rasm xato boʻlsa, tuzatiladigan boʻlakni darrov topasiz.')+'<br><span class="hint">'+pr+'</span>';});};

var SYMFIX={busy:'bg',flat:'light',stiff:'comp',off:'cons'};var SYMN={busy:'Chalgʻituvchi',flat:'Zerikarli',stiff:'Poza·nigoh gʻalati',off:'Oʻsha qahramonga oʻxshamaydi'};
P.p1_one=function(h){panelOf(h,600,260,function(s,v){var right=SYMFIX[v.sym]===v.fix,n=v.n;var know=right?1/n:0;
  ktxt(s,20,30,'Alomat: '+SYMN[v.sym],{size:14,fill:C.ink,weight:'bold'});ktxt(s,20,54,'Mos boʻlak: '+{bg:'Fon',light:'Yoritish',comp:'Kompozitsiya',cons:'Cheklovlar (doimiy qiymat)'}[SYMFIX[v.sym]]+' (qoʻlyozma 7.1.3)',{size:12.5,fill:C.muted});
  for(var i=0;i<5;i++){var on=i<n;el('rect',{x:20+i*70,y:80,width:60,height:40,rx:8,fill:on?(i===0?'#e6f4f1':'#fff4e8'):'#f2f4f7',stroke:on?(i===0?C.teal:C.orange):'#d5dbe2','stroke-width':1.6},s);ktxt(s,50+i*70,105,on?(i===0?'Tuzatilgan boʻlak':'Birga oʻzgartirilgan'):'Oʻzgarishsiz',{size:11.5,anchor:'middle',fill:C.ink});}
  bar(s,20,170,300,'Yaxshilansa, sababni ajratish darajasi',know,0,1,[0.99,1],right?f2(know*100,0)+'%':'—');
  ktxt(s,20,230,right?(n===1?'✔ Natija farqi = oʻsha boʻlak taʼsiri':'⚠ Yaxshilandi, lekin sababi '+n+'tadan qaysi biri ekani nomaʼlum'):'✘ Belgiga mos boʻlmagan boʻlak tuzatildi, muammo qoldi',{size:13.5,fill:right&&n===1?C.green:C.red,weight:'bold'});
  return right?(n===1?'<b>Faqat bitta boʻlak</b> oʻzgardi, shuning uchun yaxshilanish sababi aniq. Keyingi kadrda ham shu boʻlakni ishlatsangiz boʻldi.':'<b>'+n+'ta boʻlak</b>ni birga oʻzgartirdingiz, sababni ajratish ehtimoli 1/'+n+'('+f2(100/n,0)+'%). Bittasini qoldirib, qayta urinib koʻring.'):'<b>Belgi va boʻlak mos emas.</b> Chalgʻituvchi → fon, zerikarli → yoritish, poza·nigoh → kompozitsiya, qahramon oʻzgarsa → cheklovlar (doimiy qiymat).';});};

P.p1_multi=function(h){panelOf(h,600,280,function(s,v){var p=v.ref?0.95:v.p0,n=v.n,all=Math.pow(p,n),a0=Math.pow(v.p0,n),a1=Math.pow(0.95,n);
  var x0=40,y0=30,W=300,H=200;frame(s,x0,y0,W,H,{fill:'#fff',w:1.2,stroke:'#d5dbe2'});
  function curve(pp,col){var d='';for(var k=1;k<=10;k++){var x=x0+(k-1)/9*W,y=y0+H-Math.pow(pp,k)*H;d+=(k===1?'M':'L')+P2(x,y);}pth(s,d,{stroke:col,w:2.4});}
  curve(v.p0,C.orange);curve(0.95,C.teal);var mx=x0+(n-1)/9*W;el('circle',{cx:mx,cy:y0+H-all*H,r:6,fill:v.ref?C.teal:C.orange},s);
  ktxt(s,x0,y0+H+18,'1 ta doimiy qiymat',{size:11});ktxt(s,x0+W,y0+H+18,'10 ta',{size:11,anchor:'end'});ktxt(s,x0-6,y0+8,'1',{size:11,anchor:'end'});ktxt(s,x0-6,y0+H,'0',{size:11,anchor:'end'});
  ktxt(s,360,50,'Toʻq sariq: faqat matn (p = '+f2(v.p0,2)+')',{size:12.5,fill:C.orange,weight:'bold'});ktxt(s,360,72,'Zangori: namuna rasm qoʻshilgan (p = 0.95)',{size:12.5,fill:C.teal,weight:'bold'});
  bar(s,360,120,160,'Hozir: hammasi toʻgʻri chiqish ehtimoli',all,0,1,null,f2(all,2));ktxt(s,360,170,'10 kadrdan oʻsha qahramonga oʻxshaydiganlari',{size:12,fill:C.muted,weight:'bold'});
  for(var i=0;i<10;i++){el('rect',{x:360+i*20,y:180,width:16,height:24,rx:3,fill:i<Math.round(all*10)?C.teal:'#e9edf2'},s);}
  return 'Doimiy qiymat '+n+'ta: faqat matn boʻlsa '+f2(v.p0,2)+'^'+n+' = <b>'+f2(a0,2)+'</b>, namuna rasm qoʻshilsa 0.95^'+n+' = <b>'+f2(a1,2)+'</b>. Doimiy qiymat qancha koʻp boʻlsa, namuna rasm taʼsiri shuncha katta (ehtimollar — misol).';});};

P.p1_norm=function(h){panelOf(h,600,250,function(s,v){var n=['angle','smile','light','shot'].filter(function(k){return v[k];}).length;
  var ko='Talaba qahramonni yoqimtoy, pastdan, biroz kuldirib, chiroyli yorugʻlikda, meʼyorida';
  var en=(v.age?'Haru, adult woman in her twenties':'Haru, student')+', '+(v.shot?'medium shot, 2 m':'(shot: ?)')+', '+(v.angle?'low angle 15° below eye level':'from below')+', '+(v.smile?'subtle smile 10%':'smile')+', '+(v.light?'5500K, key-to-fill 1:1.5':'beautiful lighting')+', seamless white #FFFFFF, no logos, no text';
  ktxt(s,20,30,'Koreyscha soʻrov',{size:12.5,fill:C.muted,weight:'bold'});wtxt(s,20,52,ko,46,18,{size:13,fill:C.ink});
  ktxt(s,20,110,'Regulyarizatsiya qilingan inglizcha koʻrsatma',{size:12.5,fill:C.muted,weight:'bold'});wtxt(s,20,132,en,72,17,{size:12,fill:C.navy});
  bar(s,380,40,130,'Qayta yasash mumkinlik darajasi',n,0,4,[3.99,4],n+' / 4');
  if(!v.age)ktxt(s,380,90,'⚠ “Talaba” soʻzi qolgani uchun yosh koʻrinishi mumkin',{size:12,fill:C.red,weight:'bold'});
  return 'Songa aylantirilgan boʻlaklar <b>'+n+' / 4</b>. '+(n===4?'Keyingi haftada ham oʻsha kadrni qayta yasash mumkin.':'Noaniq soʻz qolgan joy vosita va kunga qarab har xil oʻqiladi.')+(v.age?'':' Bitta “talaba” soʻzi yoshni chalkashtiradi (9-qism).');});};

/* ---------- 2부 ---------- */
P.p2_yaw=function(h){panelOf(h,600,320,function(s,v){var o=v.head?{yaw:0,pitch:0,dist:3.2,fov:40,th:0.95,x0:10,y0:10,W:360,H:300,mark:'sia',pose:{headTurn:v.yaw}}:{yaw:v.yaw,pitch:0,dist:3.2,fov:40,th:0.95,x0:10,y0:10,W:360,H:300,mark:'sia'};
  rig(s,o);camMap(s,490,100,72,v.head?{yaw:0,dist:3.2}:o);var a=Math.abs(v.yaw);var name=a<15?'Toʻgʻriga':a<60?'3/4':a<120?'Yon':a<165?'Orqa 3/4':'orqada';
  ktxt(s,400,210,v.head?'Kamera old tomonda (0°) qoladi':'Kamera yonga aylanishi '+dg(v.yaw),{size:13,fill:C.navy,weight:'bold'});ktxt(s,400,234,'→ '+(v.head?'Faqat bosh '+dg(v.yaw)+' burildi':name),{size:13,fill:C.ink,weight:'bold'});
  if(v.head&&a>60)ktxt(s,400,262,'⚠ Boʻyin singandek koʻrinadi',{size:13,fill:C.red,weight:'bold'});
  return v.head?'<b>Faqat boshni burish</b>: tana old tomonga, faqat yuz '+dg(v.yaw)+'. '+(a>60?'60° dan oshsa, boʻyin singandek gʻalati. Kamerani aylantiring.':'Kichik burchak boʻlaveradi, lekin kiyimning yon chizigʻi baribir koʻrinmaydi.'):'<b>Kamera '+dg(v.yaw)+' → '+name+'</b>. Yuz, tana va kiyim birga aylanib koʻrinadi. Sia joyida turibdi.';});};

P.p2_width=function(h){panelOf(h,600,300,function(s,v){var c=Math.cos(rad(v.yaw)),wv=v.w*c;
  rig(s,{yaw:v.yaw,pitch:0,dist:0.9,fov:30,th:1.48,x0:10,y0:10,W:260,H:260,mark:'sia',grid:false,horizon:false,head:true});
  var x0=300,y0=40,W=260,H=160;frame(s,x0,y0,W,H,{fill:'#fff',w:1.2,stroke:'#d5dbe2'});var d='';for(var a=0;a<=90;a+=3){d+=(a?'L':'M')+P2(x0+a/90*W,y0+H-Math.cos(rad(a))*H);}pth(s,d,{stroke:C.teal,w:2.4});
  el('circle',{cx:x0+v.yaw/90*W,cy:y0+H-c*H,r:6,fill:C.orange},s);ktxt(s,x0,y0+H+16,'0°',{size:11});ktxt(s,x0+W,y0+H+16,'90°',{size:11,anchor:'end'});ktxt(s,x0+4,y0+14,'cos',{size:11,fill:C.teal,weight:'bold'});
  bar(s,x0,240,200,'Koʻrinadigan yuz kengligi',wv,0,v.w,null,f2(wv,1)+'cm');
  return 'Yonga aylanish '+dg(v.yaw)+': koʻrinadigan kenglik = '+v.w+' × cos '+dg(v.yaw)+' = '+v.w+' × '+f2(c,2)+' = <b>'+f2(wv,1)+'cm</b>. Uzoqdagi koʻz yanada tor koʻrinadi (yuz yumaloq boʻlgani uchun amalda biroz kamroq qisqaradi).';});};

P.p2_profile=function(h){panelOf(h,600,300,function(s,v){var sn=Math.sin(rad(v.yaw));
  rig(s,{yaw:v.yaw,pitch:0,dist:0.9,fov:30,th:1.48,x0:10,y0:10,W:260,H:260,mark:'sia',grid:false,horizon:false,head:true});
  [['Burun uchi balandligi',1],['Jagʻ chizigʻi burchagi',0.95],['Soch hajmi (qora soch)',0.9]].forEach(function(q,i){bar(s,300,60+i*55,190,q[0],sn*q[1],0,1,[0.7,1],f2(sn*q[1],2));});
  return 'Yon chiziq maʼlumoti ≈ sin '+dg(v.yaw)+' = <b>'+f2(sn,2)+'</b>. '+(v.yaw>=80?'Yon chiziq siluetda aniq. Shu kadrni yon koʻrinish asosi qilib tasdiqlang.':v.yaw>=40?'3/4: yon chiziqning '+f2(sn*100,0)+'% qismi koʻrinadi.':'Yon chiziq hali yaxshi koʻrinmaydi.')+' (sin — misol model)';});};

P.p2_info=function(h){panelOf(h,600,280,function(s,v){var c=Math.cos(rad(v.yaw)),sn=Math.sin(rad(v.yaw)),sum=c+sn;var x0=40,y0=30,W=320,H=200;frame(s,x0,y0,W,H,{fill:'#fff',w:1.2,stroke:'#d5dbe2'});
  function cv(f,col){var d='';for(var a=0;a<=90;a+=3){d+=(a?'L':'M')+P2(x0+a/90*W,y0+H-f(rad(a))/1.5*H);}pth(s,d,{stroke:col,w:2.2});}
  cv(Math.cos,C.blue);cv(Math.sin,C.purple);cv(function(a){return Math.cos(a)+Math.sin(a);},C.orange);
  ln(s,x0+v.yaw/90*W,y0,x0+v.yaw/90*W,y0+H,{stroke:C.ink,w:1.2,dash:'4 3'});ktxt(s,x0,y0+H+16,'0°',{size:11});ktxt(s,x0+W,y0+H+16,'90°',{size:11,anchor:'end'});
  ktxt(s,390,60,'Koʻk: old maʼlumot cos = '+f2(c,2),{size:12.5,fill:C.blue,weight:'bold'});ktxt(s,390,84,'Binafsha: yon maʼlumot sin = '+f2(sn,2),{size:12.5,fill:C.purple,weight:'bold'});ktxt(s,390,108,'Toʻq sariq: yigʻindi = '+f2(sum,2),{size:12.5,fill:C.orange,weight:'bold'});
  var best={id:0,sil:90,both:45}[v.goal];var ok=Math.abs(v.yaw-best)<=10;ktxt(s,390,160,'Maqsadga mos burchak: '+best+'°',{size:13,fill:C.navy,weight:'bold'});okRow(s,390,186,ok?'Hozirgi burchak maqsadga mos':'Maqsaddan farqli',ok);
  return 'Yon '+dg(v.yaw)+': old '+f2(c,2)+' + yon '+f2(sn,2)+' = <b>'+f2(sum,2)+'</b>. Yigʻindi 45° da 1.41 bilan eng katta. Maqsad '+{id:'oʻziga xoslik boʻlsa 0°',sil:'siluet boʻlsa 90°',both:'asosiy kadr boʻlsa 45°'}[v.goal]+'— shu mos.';});};

/* ---------- 3부 ---------- */
P.p3_eye=function(h){panelOf(h,600,320,function(s,v){var o={yaw:20,pitch:v.pitch,dist:v.dist,fov:48,th:1.5,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,200,80,o);
  var ch=m.cam.C[1];ktxt(s,400,60,'Kamera balandligi '+f2(ch,2)+'m',{size:13,fill:C.navy,weight:'bold'});ktxt(s,400,84,'Ufq oʻtadigan joy: '+partAt(ch),{size:13,fill:C.orange,weight:'bold'});
  return 'Yuqori/past '+(v.pitch>0?'+':'')+dg(v.pitch)+' → kamera balandligi '+f2(ch,2)+'m. Toʻq sariq punktir (ufq) <b>'+partAt(ch)+'</b> balandligidan oʻtadi. '+(Math.abs(v.pitch)<3?'Kamera koʻz balandligida, shuning uchun ufq koʻzdan oʻtadi.':v.pitch<0?'Kamera past, shuning uchun personaj ufqdan yuqoriga koʻtarilib koʻrinadi.':'Kamera baland, shuning uchun ufq koʻtariladi va personaj yerga yopishgandek koʻrinadi.');});};

P.p3_low=function(h){panelOf(h,600,320,function(s,v){var o={yaw:15,pitch:v.pitch,dist:v.dist,fov:50,th:1.4,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,230,80,o);
  var r=m.chinOverFore;bar(s,390,50,150,'Ekranda iyak ÷ peshona nisbati',r,0.9,1.8,[0.95,1.2],f2(r,2)+'Qorin');bar(s,390,110,150,'Ekrandagi bosh nisbati',m.app,4,10,[6.5,8],f2(m.app,1));
  var heavy=r>1.2;okRow(s,390,170,heavy?'Iyak ogʻir — burchakni kamaytiring':'Magʻrur, lekin yuz saqlanadi',!heavy);
  return 'Yuqori/past '+dg(v.pitch)+', masofa '+f2(v.dist,1)+'m: iyak peshonadan <b>'+f2(r,2)+'×</b> koʻrinadi (ekrandagi oʻlcham ∝ 1 ÷ masofa). '+(heavy?'−45° dan oshsa yoki yaqinlashgan sari iyak bilan boʻyin yuzni toʻsadi.':'−15° atrofida magʻrurlik qoladi va yuz buzilmaydi.');});};

P.p3_high=function(h){panelOf(h,600,320,function(s,v){var o={yaw:15,pitch:v.pitch,dist:v.dist,fov:50,th:0.85,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,230,80,o);
  bar(s,390,50,150,'Ekrandagi bosh nisbati',m.app,3,8,[6,7.5],f2(m.app,1));var young=v.pitch>35;okRow(s,390,110,young?'Yosh koʻrinishga ogʻish xavfi — yoshni yozing':'Samimiy va yoqimtoy taassurot',!young);
  ktxt(s,390,150,v.pitch>=60?'Manzara kadri (makonga yuqoridan qarash)':'',{size:12.5,fill:C.navy,weight:'bold'});
  return 'Yuqori/past +'+dg(v.pitch)+': ekrandagi bosh nisbati <b>'+f2(m.app,1)+'</b> (koʻz balandligida taxminan 7). Bosh yaqin, oyoq uzoq, shu sababli oyoqlar kalta koʻrinadi. '+(young?'30° dan oshsa, belgilangan yoshdan kichik koʻrinishi oson.':'');});};

P.p3_worm=function(h){panelOf(h,600,320,function(s,v){var o={yaw:15,pitch:v.pitch,dist:v.dist,fov:55,th:0.85,x0:10,y0:10,W:360,H:300,mark:'moa'};var m=rig(s,o);pitchMap(s,490,230,80,o);
  var r=m.footOverHead;var hd=[0,1.5,0],C0=m.cam.C;var elev=Math.atan2(C0[1]-hd[1],Math.hypot(C0[0]-hd[0],C0[2]-hd[2]))*180/Math.PI;var eyes=elev>-62;var cross=r>2||!eyes;
  bar(s,390,50,150,'Ekranda oyoq ÷ bosh nisbati',r,1,4,[1,2],f2(r,2)+'Qorin');okRow(s,390,100,'Yuzda koʻzlar koʻrinadi',eyes);okRow(s,390,124,'Oyoq ÷ bosh 2 baravargacha (misol mezon)',r<=2);
  if(cross)ktxt(s,390,170,'Chegaradan oshdi!',{size:20,fill:C.red,weight:'bold'});
  return 'Yuqori/past '+dg(v.pitch)+': oyoq boshdan <b>'+f2(r,2)+'×</b> koʻrinadi. '+(cross?'Ruxsat etilgan chegaradan oshdi. Kamerani biroz koʻtaring yoki uzoqroqqa qoʻying.':'Taʼsirli, lekin kimligi hali oʻqiladi.');});};

/* ---------- 4부 ---------- */
function covered(d,fov){return 2*d*Math.tan(rad(fov/2));}
P.p4_frame=function(h){panelOf(h,600,320,function(s,v){var th=clamp(1.5-(v.dist-0.6)*0.25,0.85,1.5);var o={yaw:20,pitch:0,dist:v.dist,fov:v.fov,th:th,x0:10,y0:10,W:300,H:300,mark:'haru'};var m=rig(s,o);var hc=covered(v.dist,v.fov);
  bar(s,340,50,170,'Kadrga sigʻadigan balandlik',hc,0,4,[1.62,2.2],f2(hc,2)+'m');ktxt(s,340,100,'Plan: '+m.shot,{size:16,fill:C.navy,weight:'bold'});okRow(s,340,130,'1.62m boʻy toʻliq sigʻadi',hc>=1.62);
  ktxt(s,340,170,'Butun gavda uchun masofa ≈ '+f2(1.62/(2*Math.tan(rad(v.fov/2))),2)+'m',{size:12.5,fill:C.muted,weight:'bold'});
  return 'Sigʻadigan balandlik = 2 × '+f2(v.dist,1)+' × tan('+v.fov+'° ÷ 2) = <b>'+f2(hc,2)+'m</b> → '+m.shot+'. Plan nomi shu masofaning natijasi.';});};

P.p4_medium=function(h){panelOf(h,600,320,function(s,v){var o={yaw:20,pitch:0,dist:v.dist,fov:35,th:1.25,x0:10,y0:10,W:300,H:300,mark:'haru',pose:{arm:v.arm}};var m=rig(s,o);var hc=covered(v.dist,35);
  var hips=m.inF(m.cam.pr(m.J.pelv)),hands=m.inF(m.cam.pr(m.J.wrL))&&m.inF(m.cam.pr(m.J.wrR)),face=m.inF(m.eye);
  ktxt(s,340,50,'Plan: '+m.shot,{size:16,fill:C.navy,weight:'bold'});okRow(s,340,90,'Yuz koʻrinadi',face);okRow(s,340,114,'Belgacha sigʻadi',hips);okRow(s,340,138,'Ikki qoʻl ham koʻrinadi',hands);
  bar(s,340,190,170,'Sigʻadigan balandlik',hc,0,2.5,[0.85,1.1],f2(hc,2)+'m');
  return 'masofa '+f2(v.dist,1)+'m → sigʻadigan balandlik '+f2(hc,2)+'m, <b>'+m.shot+'</b>. '+(face&&hips&&hands?'Yuz, qoʻllar va ust kiyim birga koʻrinadigan oʻrta plan.':'Yuz, bel va ikki qoʻl ham sigʻadigan masofani toping (taxminan 1.5m).');});};

P.p4_long=function(h){panelOf(h,600,320,function(s,v){var o={yaw:20,pitch:3,dist:v.dist,fov:35,th:0.9,x0:10,y0:10,W:300,H:300,mark:'moa'};var m=rig(s,o);var fr=Math.min(1,1.62/covered(v.dist,35));
  bar(s,340,50,170,'Personajning ekran balandligidagi ulushi',fr,0,1,[0.4,1],f2(fr*100,0)+'%');var lg=fr<0.4;ktxt(s,340,110,lg?'Uzoq plan — bosh qahramon makon':'Toʻliq plan — bosh qahramon kiyim va holat',{size:15,fill:lg?C.purple:C.teal,weight:'bold'});
  return 'masofa '+f2(v.dist,1)+'m: personaj ekran balandligining <b>'+f2(fr*100,0)+'%</b>. '+(lg?'40% (misol mezon) dan kichik, shuning uchun uzoq plan. Hikoyani fon aytadi.':'40% va undan katta, shuning uchun toʻliq plan. Avval kiyim silueti oʻqiladi.');});};

P.p4_ots=function(h){panelOf(h,600,320,function(s,v){var o={yaw:25,pitch:2,dist:2.2,fov:40,th:1.25,x0:10,y0:10,W:360,H:300,mark:'haru',roll:v.roll};rig(s,o);
  var g=clipTo(s,10,10,360,300);var w=v.sh*360;if(w>2){var gg=el('g',{transform:'rotate('+(-v.roll)+' 190 160)'},g);el('ellipse',{cx:10+w*0.45,cy:230,rx:w*0.75,ry:150,fill:'#2b3038',opacity:0.92},gg);el('circle',{cx:10+w*0.35,cy:60,r:Math.max(8,w*0.45),fill:'#3a3f47'},gg);}
  var rel=v.sh>=0.2&&v.sh<=0.35,un=v.roll>=10&&v.roll<=20,over=v.roll>25;
  okRow(s,390,60,'Yelka 20~35% — munosabat oʻqiladi',rel);okRow(s,390,86,'Qiyalik 10~20° — taranglik',un);if(over)ktxt(s,390,120,'⚠ Avval qiyalik koʻzga tashlanadi',{size:13,fill:C.red,weight:'bold'});if(v.sh>0.5)ktxt(s,390,144,'⚠ Yelka bosh qahramonga aylandi',{size:13,fill:C.red,weight:'bold'});
  return 'Yelka '+f2(v.sh*100,0)+'%, qiyalik '+dg(v.roll)+'. '+(v.sh<0.05?'Yelka boʻlmasa, bu yolgʻiz odam kadri. ':rel?'Munosabat va suhbat hissi paydo boʻladi. ':'')+(over?'25° dan oshib, pol toʻkilib tushayotgandek koʻrinadi.':un?'Biroz bezovta taranglik seziladi.':v.roll<10?'Ekran deyarli gorizontal, shuning uchun barqaror.':'');});};

/* ---------- 5부 ---------- */
P.p5_gaze=function(h){panelOf(h,600,300,function(s,v){var d=Math.cos(rad(v.g)),r=v.shot==='cu'?110:70;face2d(s,170,160,r,{smile:15,gx:Math.sin(rad(v.g)),mark:'teacher'});
  if(v.shot==='ms'){el('path',{d:'M'+P2(170-120,300)+' Q'+P2(170,200)+' '+P2(170+120,300)+'Z',fill:'#9aa5b1',stroke:BC.line},s);}
  bar(s,330,60,180,'Bevositalik (misol) = cos(chetlashish burchagi)',d,0,1,[0.8,1],f2(d,2));ktxt(s,330,120,d>0.8?'Menga qaragan koʻz — gap qotadi':d>0.45?'Yarim chetga qaragan':'Chetga qaragan koʻz — oʻyga choʻmgan',{size:14,fill:C.navy,weight:'bold'});
  return 'Nigoh kameradan '+dg(v.g)+' chetda → bevositalik <b>'+f2(d,2)+'</b>. '+(d>0.8?'Reklama va tafsilot kadrlarining asosi.':'Xotirlash yoki ikkilanish kadriga aylanadi. Nigoh tomonidagi boʻsh joyga ham qarang (2-bosqich).');});};

P.p5_lead=function(h){panelOf(h,600,280,function(s,v){var x0=40,y0=20,W=400,H=225;frame(s,x0,y0,W,H,{fill:'#fff'});[1,2].forEach(function(k){ln(s,x0+W*k/3,y0,x0+W*k/3,y0+H,{stroke:'#e3e8ee',w:1});});
  var px=x0+v.x*W;el('circle',{cx:px,cy:y0+70,r:26,fill:'#22252d'},s);el('path',{d:'M'+P2(px-40,y0+H)+' Q'+P2(px,y0+110)+' '+P2(px+40,y0+H)+'Z',fill:'#3d3d52'},s);
  var dir=v.dir==='r'?1:-1;arrow(s,px+dir*30,y0+70,px+dir*90,y0+70,{stroke:C.orange,w:2.4});var room=dir>0?1-v.x:v.x;var ok=room>=0.55;
  bar(s,460,60,110,'Nigoh tomonidagi boʻsh joy',room,0,1,[0.55,1],f2(room*100,0)+'%');okRow(s,460,110,ok?'Orom':'Toʻsilgandek his',ok);
  return 'Nigoh tomonidagi boʻsh joy <b>'+f2(room*100,0)+'%</b>. '+(ok?'Qaragan tomoni ochiq, shuning uchun nimaga qarayotgani qiziqtiradi.':'Qaragan tomoni toʻsiq, siqilgan his beradi. Personajni qarama-qarshi 1/3 qismga suring.');});};

function kelvin(K){var t=K/100,r,g,b;if(t<=66){r=255;g=99.47*Math.log(t)-161.12;b=t<=19?0:138.52*Math.log(t-10)-305.04;}else{r=329.7*Math.pow(t-60,-0.1332);g=288.12*Math.pow(t-60,-0.0755);b=255;}return [clamp(r,0,255),clamp(g,0,255),clamp(b,0,255)];}
P.p5_temp=function(h){panelOf(h,600,280,function(s,v){var c=kelvin(v.k),n=kelvin(5500);var tint=[c[0]/n[0],c[1]/n[1],c[2]/n[2]].map(function(x){return clamp(x,0,1.25);});
  function T(hx){var a=hex(hx);return rgb([a[0]*tint[0],a[1]*tint[1],a[2]*tint[2]]);}
  el('rect',{x:20,y:20,width:320,height:240,rx:12,fill:T('#f3f1ec')},s);el('circle',{cx:180,cy:95,r:44,fill:T('#fff0e6'),stroke:BC.line},s);el('path',{d:'M'+P2(180,85)+' m-48,-10 q48,-60 96,0 l0,-20 q-48,-40 -96,0z',fill:T('#1f2b4d')},s);
  el('path',{d:'M110,260 Q120,150 180,150 Q240,150 250,260Z',fill:T('#ffffff'),stroke:BC.line},s);ktxt(s,180,250,'Oq bluzka',{size:12,anchor:'middle',fill:C.muted});
  var mood=v.k<3800?'Iliq oqshom, chiroq':v.k<4800?'Shinam xona':v.k<6200?'Tush, neytral (kiyim rangini tekshirish)':v.k<7600?'Bulutli tong, sokinlik':'Sovuq koʻkimtir soya';
  el('rect',{x:370,y:40,width:60,height:60,rx:8,fill:rgb(c)},s);ktxt(s,440,64,v.k+'K',{size:16,fill:C.ink,weight:'bold'});ktxt(s,440,88,mood,{size:12.5,fill:C.navy,weight:'bold'});
  okRow(s,370,140,'Kiyim namoyishi kadriga mos (5000~6000K)',v.k>=5000&&v.k<=6000);
  return v.k+'K → <b>'+mood+'</b>. Oq bluzka '+(v.k<4500?'qaymoqrang boʻlib':v.k>6800?'havorang boʻlib':'oqligicha')+' koʻrinadi. Kiyim rangi muhim kadrda 5500K atrofida qoldiriladi.';});};

P.p5_ratio=function(h){panelOf(h,600,280,function(s,v){var stops=Math.log(v.ratio)/Math.LN2,dark=1/v.ratio;var id='g'+Math.floor(Math.random()*1e6);var d=el('defs',{},s);
  var a=rad(v.key);var gx=50-Math.cos(a)*40,gy=50-Math.sin(a)*25;var gr=el('radialGradient',{id:id,cx:gx+'%',cy:gy+'%',r:'85%'},d);el('stop',{offset:'0%','stop-color':'#fde8da'},gr);el('stop',{offset:'100%','stop-color':shade('#f6dccb',clamp(0.35+0.65*dark,0.2,1))},gr);
  el('circle',{cx:160,cy:140,r:100,fill:'url(#'+id+')',stroke:BC.line,'stroke-width':2},s);ktxt(s,160,270,'Asosiy yorugʻlik '+dg(v.key)+'da',{size:12,anchor:'middle',fill:C.muted});
  var lim={cu:2,ms:3,fs:4}[v.shot];var ok=v.ratio<=lim;
  bar(s,310,60,180,'Ekspozitsiya bosqichi farqi = log₂(nisbat)',stops,0,3,[0,Math.log(lim)/Math.LN2],f2(stops,2)+'Bosqichlar');okRow(s,310,110,'Shu planga mos (1:'+lim+' gacha, misol)',ok);
  ktxt(s,310,150,v.ratio<1.8?'Yumshoq va samimiy':v.ratio<3?'Hajm aniq seziladi':'Kuchli va taʼsirli',{size:14,fill:C.navy,weight:'bold'});
  return 'Yorugʻlik nisbati 1:'+f2(v.ratio,1)+' → <b>'+f2(stops,2)+'EV</b> farq. '+(ok?'Shu planga mos.':'Bu plan uchun soya juda quyuq. Qorongʻi tomonni reflektor bilan yoriting.');});};

/* ---------- 6부 ---------- */
var EMO={joy:['quvonch',{smile:45,lid:20}],tense:['Taranglik',{brow:-35,smile:5,open:0}],anger:['gʻazab',{brow:-50,smile:-30}],fluster:['Sarosima',{brow:30,smile:10,open:15,gx:0.6}],sad:['qaygʻu',{lid:40,smile:-35,brow:20}],surprise:['hayrat',{wide:60,open:45,brow:45}],neutral:['ifodasiz',{}]};
P.p6_sheet=function(h){panelOf(h,600,300,function(s,v){var ks=Object.keys(EMO);ks.forEach(function(k,i){var x=40+(i%4)*70,y=60+Math.floor(i/4)*120;var p=EMO[k][1];face2d(s,x,y,26,Object.assign({mark:'haru'},p));ktxt(s,x,y+48,EMO[k][0],{size:12,anchor:'middle',fill:k===v.emo?C.orange:C.ink,weight:'bold'});
    if(k===v.emo)el('rect',{x:x-34,y:y-44,width:68,height:100,rx:8,fill:'none',stroke:C.orange,'stroke-width':2.4},s);});
  face2d(s,470,140,80,Object.assign({mark:'haru'},EMO[v.emo][1]));
  return '<b>'+EMO[v.emo][0]+'</b> — bir xil kamera va yorugʻlikda yigʻilgan hissiyot varagʻidan bir sahna. Keyingi sahnalarda shu varaqni ilova qilib, hissiyot nomi bilan chaqiriladi.';});};

function emoName(p){if((p.wide||0)>30&&(p.open||0)>20)return 'hayrat';if(p.smile>=60)return 'Keng kulgi';if(p.smile>=25)return 'Yaqqol tabassum';if(p.smile>=5&&(p.brow||0)<-20)return 'Tarang tabassum';if(p.smile>=5)return 'Yengil tabassum';if((p.lid||0)>30&&p.smile<=0)return 'Lanjlik, qaygʻu';if((p.brow||0)<-30)return 'Qovoq solish';return 'ifodasiz';}
P.p6_pct=function(h){panelOf(h,600,300,function(s,v){var p={smile:v.smile,lid:v.lid,brow:v.brow,open:v.open,mark:'haru'};face2d(s,170,160,110,p);var lift=10*v.smile/100;
  bar(s,330,60,180,'Lab chetlari = 10 (maks.) × '+v.smile+'%',lift,0,10,[0.5,2],f2(lift,1));ktxt(s,330,120,'Oʻqiladigan ifoda: '+emoName(p),{size:15,fill:C.navy,weight:'bold'});okRow(s,330,160,'Kiyim namoyishi kadridagi tabassum oraligʻi (10~20%)',v.smile>=10&&v.smile<=20);
  return 'Tabassum '+v.smile+'% → lab chetlari <b>'+f2(lift,1)+'</b> (eng koʻp 10 ning '+v.smile+'%). Oʻqiladigan ifoda: <b>'+emoName(p)+'</b>. Hissiyot oʻsha, faqat kuchi oʻzgardi.';});};

var MAT={'up|soft':['quvonch','Samimiy va ochiq taassurot','smile, soft eyes',{smile:35,lid:20}],'brow|tight':['Taranglik','Xavotir va diqqat birga','tense expression',{brow:-35}],'jaw|front':['Ishonch','Qatʼiy va tashabbuskor','confident gaze',{smile:10}],
 'wide|open':['hayrat','Darhol javob va taranglik','surprised expression',{wide:60,open:40,brow:40}],'down|lidDown':['qaygʻu','Choʻkkan kayfiyat va bukchayish','sad, lowered gaze',{smile:-35,lid:45,brow:15}],
 'up|front':['Oʻziga ishongan tabassum','Nigoh toʻgʻri, shuning uchun tashabbuskor tabassum','confident smile, gaze straight into the camera',{smile:25}],'up|tight':['Tarang tabassum','Ogʻiz kuladi, lekin lab qotgan','nervous smile, lips pressed',{smile:15,brow:-25}]};
P.p6_matrix=function(h){panelOf(h,600,300,function(s,v){var m=MAT[v.a+'|'+v.b];var p=m?m[3]:{smile:{up:20,down:-25}[v.a]||0,wide:v.a==='wide'?40:0,brow:v.a==='brow'?-30:0,lid:v.b==='lidDown'?35:v.b==='soft'?15:0,open:v.b==='open'?25:0};
  face2d(s,170,150,105,Object.assign({mark:'sia'},p));ktxt(s,320,70,m?m[0]:'Aralash his',{size:20,fill:C.navy,weight:'bold'});wtxt(s,320,100,m?m[1]:'7-3-jadvalda yoʻq birikma — oʻqilishi uchun sahna tavsifini ham yozish kerak',22,18,{size:13,fill:C.ink});
  if(m)ktxt(s,320,170,'Prompt: '+m[2],{size:12,fill:C.teal,weight:'bold'});
  return m?'<b>'+m[0]+'</b> = ikki qism birikmasi. Lab chetlari bir xil boʻlsa ham, birga harakatlanadigan qism boshqa boʻlsa, boshqa hissiyot boʻlib oʻqiladi (qoʻlyozma, 7-3-jadval).':'Bu birikma 7-3-jadvalda yoʻq. Oʻxshash hissiyotlarni ajratishda ikki qismni birga yozing.';});};

P.p6_angle=function(h){panelOf(h,600,300,function(s,v){var vis=v.smile+0.3*v.pitch;var write=v.comp?v.smile-0.3*v.pitch:v.smile;var shown=write+0.3*v.pitch;
  face2d(s,170,150,105,{smile:write,tilt:v.pitch,mark:'haru'});pitchMap(s,170,295,60,{pitch:v.pitch,dist:3});
  bar(s,330,60,180,'Koʻrinadigan tabassum ≈ yozilgan tabassum + 0.3 × burchak',shown,-15,40,[v.smile-2,v.smile+2],f2(shown,0)+'%');
  ktxt(s,330,120,'Yozilgani: tabassum '+f2(write,0)+'%',{size:14,fill:C.navy,weight:'bold'});okRow(s,330,150,'Maqsad ('+v.smile+'%) dek koʻrinadi',Math.abs(shown-v.smile)<=2);
  return 'Yuqori/past '+(v.pitch>0?'+':'')+dg(v.pitch)+': tabassum '+v.smile+'% → <b>'+f2(vis,0)+'%</b> boʻlib koʻrinadi (misol hisob). '+(v.comp?'Tuzatib <b>'+f2(write,0)+'%</b> yozsangiz, maqsaddagidek koʻrinadi.':(v.pitch<0?'Past rakursda kamroq kulayotgandek koʻrinadi. Tuzatishni yoqib koʻring.':v.pitch>0?'Yuqori rakursda koʻproq kulayotgandek koʻrinadi.':'Koʻz balandligida yozilgandek koʻrinadi.'));});};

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
  if(v.r==='hero'&&v.t==='new')bad.push('R qahramon ↔ T ilk oʻrganayotgan oʻquvchi: yoʻl koʻrsatuvchi mosroq');if(v.r==='seller')bad.push('R sotuvchi ↔ laboratoriyaning tajriba izohi: rol brenddan ajralib qolgan');
  if(v.s!=='flat'&&v.c==='small')bad.push('S '+(v.s==='grad'?'Gradiyent':'Real uslub')+' ↔ C 64px va oq-qora: kichraytirilsa chaplashadi');if(v.c==='detail')bad.push('C mayda tuklar ↔ suvenir va stikerda ishlatish: kichraytirishga chidamsiz');if(v.c==='none')bad.push('C boʻsh: tekshiriladigan qoida yoʻq');if(v.s==='real'&&v.t==='kids')bad.push('S realistik uslub ↔ T bolalar: samimiylik kamayadi');
  var n=4-Math.min(4,bad.length);mascot(s,140,140,80,{style:v.s});ktxt(s,140,280,'Eskiz',{size:12,anchor:'middle',fill:C.muted});
  mascot(s,300,90,16,{style:v.s});ktxt(s,300,130,'64px',{size:11,anchor:'middle',fill:C.muted});mascot(s,300,200,16,{style:v.s,bw:true});ktxt(s,300,240,'Oq-qora',{size:11,anchor:'middle',fill:C.muted});
  bar(s,360,50,150,'R-T-S-C muvofiqligi',n,0,4,[3.99,4],n+' / 4');bad.slice(0,4).forEach(function(b,i){wtxt(s,360,100+i*40,'⚠ '+b,30,15,{size:11.5,fill:C.red});});
  return n===4?'<b>Toʻrt qator bir-biriga mos.</b> Rang, ifoda va kiyim bir yoʻnalishga yigʻiladi. 64px va oq-qorada ham tanib olsa boʻladi.':'<b>Toʻqnashayotgan qator: '+bad.length+'ta.</b> Chizishdan oldin oʻsha qatorni tuzatamiz.';});};

P.p7_three=function(h){panelOf(h,600,300,function(s,v){var y=+v.yaw,p=+v.pitch;var trav=Math.sin(rad(y));var hf=p<0?1+0.02*(-p):1-0.01*p;hf=Math.round(hf*100)/100;
  var gy=250,x0=70,run=200*trav,top=gy-110*hf;ln(s,30,gy,350,gy,{stroke:'#c9d3df',w:2});
  pth(s,'M'+P2(x0,gy)+' Q'+P2(x0+run/2,top-60*hf)+' '+P2(x0+run,gy),{stroke:C.orange,w:2,dash:'6 4'});
  [[x0,gy],[x0+run/2,top],[x0+run,gy]].forEach(function(q,i){var cx=q[0],by=q[1];var hy=i===1?by-60:by-70;el('circle',{cx:cx,cy:hy-14,r:11,fill:'#fff',stroke:C.ink,'stroke-width':3},s);ln(s,cx,hy-3,cx,hy+40,{stroke:C.ink,w:4});ln(s,cx,hy+40,cx-12,hy+70,{stroke:C.ink,w:4});ln(s,cx,hy+40,cx+12,hy+70,{stroke:C.ink,w:4});});
  ln(s,330,gy,330,top,{stroke:C.green,w:3});ktxt(s,336,(gy+top)/2,'Balandlik ×'+hf,{size:12,fill:C.green,weight:'bold'});
  ktxt(s,390,70,'Kamera: yon '+y+'° · yuqori/past '+p+'°',{size:14,fill:C.navy,weight:'bold'});okRow(s,390,105,'Oldinga bosilgan masofa koʻrinadi ('+Math.round(trav*100)+'%)',trav>0.7);okRow(s,390,130,'Balandlik jonli koʻrinadi (×'+hf+')',hf>=1.1);okRow(s,390,155,'Proporsiya buzilmaydi (−30° gacha)',p>=-30);
  return 'Oldinga bosilgan masofaning <b>'+Math.round(trav*100)+'%</b> qismi koʻrinadi, balandlik esa <b>'+hf+'×</b> boʻlib oʻqiladi. '+(p<-30?'<b style="color:#c9302c">−30° dan oshib, oyoq va iyak choʻziladi (3-qism).</b>':y<45?'Old tomonga yaqin boʻlsa, oldinga-orqaga siljish yoʻqolib, joyida sakragandek koʻrinadi.':'Yondan qaralsa, harakat chizigʻi toʻliq koʻrinadi.');});};

P.p7_lead=function(h){panelOf(h,600,240,function(s,v){var W=420,H=200,x0=20,y0=20,pos=+v.pos,r=v.dir==='right';var ahead=r?100-pos:pos;
  el('rect',{x:x0,y:y0,width:W,height:H,fill:'#f7f9fb',stroke:C.ink,'stroke-width':2},s);var px=x0+W*pos/100;
  var ax=r?px:x0,aw=r?x0+W-px:px-x0;el('rect',{x:ax,y:y0,width:aw,height:H,fill:C.green,opacity:0.12},s);
  [1,2].forEach(function(k){ln(s,x0+W*k/3,y0,x0+W*k/3,y0+H,{stroke:'#c9d3df',w:1,dash:'4 4'});});
  var d=r?1:-1;el('circle',{cx:px,cy:y0+70,r:13,fill:'#fff',stroke:C.ink,'stroke-width':3},s);ln(s,px,y0+83,px+d*8,y0+135,{stroke:C.ink,w:4});ln(s,px+d*8,y0+135,px+d*30,y0+175,{stroke:C.ink,w:4});ln(s,px+d*8,y0+135,px-d*18,y0+178,{stroke:C.ink,w:4});ln(s,px+d*3,y0+100,px+d*28,y0+115,{stroke:C.ink,w:4});
  ln(s,px+d*20,y0+40,px+d*60,y0+40,{stroke:C.orange,w:3});
  var ok=ahead>=60&&ahead<=75,tight=ahead<50;ktxt(s,460,70,'Oldingi boʻsh joy '+ahead+'%',{size:18,fill:ok?C.green:tight?C.red:C.orange,weight:'bold'});
  wtxt(s,460,100,ok?'Harakat davom etayotgandek':tight?'Siqiq — hozir urilib ketadigandek':ahead<60?'Biroz tor':'Orqasi juda tor',10,18,{size:12.5,fill:C.ink});
  return 'Harakat tomonidagi boʻsh joy <b>'+ahead+'%</b> — '+(ok?'60~75% ichida. Haru yugurishda davom etadigandek koʻrinadi.':tight?'50% dan kam, ekran chetiga taqalib qolgandek.':ahead<60?'Yana biroz orqaga sursangiz yaxshi boʻladi.':'Orqa tomon juda tor, quvilayotgandek his beradi.');});};

function stickPose(t,bad){var K=bad?[{h:0,kn:0,arm:-10},{h:-60,kn:0,arm:170},{h:0,kn:20,arm:30}]:[{h:30,kn:70,arm:-40},{h:-60,kn:5,arm:170},{h:10,kn:40,arm:40}];
  var a=t<0.5?K[0]:K[1],b=t<0.5?K[1]:K[2],u=t<0.5?t*2:(t-0.5)*2;u=u*u*(3-2*u);return {h:lerp(a.h,b.h,u),kn:lerp(a.kn,b.kn,u),arm:lerp(a.arm,b.arm,u)};}
P.p7_stick=function(h){panelOf(h,600,300,function(s,v){var p=stickPose(v.t,v.bad);var gy=260,cx=180;ln(s,40,gy,340,gy,{stroke:'#c9d3df',w:2});
  var air=Math.max(0,-p.h);var hipY=gy-110+p.kn*0.5-air,kneeX=cx+Math.sin(rad(p.kn))*40,kneeY=hipY+50*Math.cos(rad(p.kn*0.5));var ft=[cx,Math.min(gy,kneeY+55)];
  var chest=[cx-p.kn*0.15,hipY-60],head=[chest[0],chest[1]-28];var hand=[chest[0]+Math.sin(rad(p.arm))*55,chest[1]+Math.cos(rad(p.arm))*55];
  [[[cx,hipY],[kneeX,kneeY]],[[kneeX,kneeY],ft],[[cx,hipY],chest],[chest,hand]].forEach(function(q){ln(s,q[0][0],q[0][1],q[1][0],q[1][1],{stroke:C.ink,w:5});});el('circle',{cx:head[0],cy:head[1],r:16,fill:'#fff',stroke:C.ink,'stroke-width':4},s);
  var com=[(cx+chest[0]+kneeX)/3,(hipY+chest[1]+kneeY)/3];el('circle',{cx:com[0],cy:com[1],r:6,fill:C.green},s);ln(s,com[0],com[1],com[0],gy,{stroke:C.green,w:1.2,dash:'4 3'});
  if(v.line)pth(s,'M'+P2(ft[0],ft[1])+' Q'+P2(cx-10,hipY)+' '+P2(head[0],head[1]),{stroke:C.orange,w:2,dash:'6 4'});
  var phase=v.t<0.2?'Choʻnqayish (boshlanish)':v.t<0.7?'Choʻqqi':'Qoʻnish';var bal=Math.abs(com[0]-ft[0])<30||air>5;
  ktxt(s,380,60,'Kalit holat: '+phase,{size:16,fill:C.navy,weight:'bold'});okRow(s,380,100,'Ogʻirlik markazi oyoq ustida (yoki havoda)',bal);okRow(s,380,124,'Boshida choʻnqayish bor (kuch yigʻadi)',!v.bad);
  return '<b>'+phase+'</b> · '+(v.bad?'Choʻnqaymasdan sakralsa, kuch yigʻish harakati boʻlmaydi va '+'«shunchaki koʻtarilib qolgan»dek koʻrinadi.':'Choʻnqayish → choʻqqi → qoʻnish. Shu uchtasi toʻgʻri boʻlsa, tashqi koʻrinish kiydiriladi.');});};

var VERB={walk:'walk',wave:'wave',jump:'jump',nod:'nod',turn:'turn back'};var AMPK={small:'small',mid:'medium',big:'large'};
P.p7_lib=function(h){panelOf(h,600,240,function(s,v){var fps=+v.fps,n=Math.round(v.sec*fps),inb=Math.max(0,n-3);var x0=30,W=520;
  for(var i=0;i<n;i++){var x=x0+i*W/n;var key=i===0||i===n-1||i===Math.round((n-1)/2);el('rect',{x:x,y:60,width:Math.max(1,W/n-1),height:key?50:30,fill:key?C.orange:'#c9d3df'},s);}
  ktxt(s,x0,140,'Toʻq sariq = 3 ta kalit holat · kulrang = oraliq rasmlar',{size:12,fill:C.muted,weight:'bold'});
  var CAMK={front:'front view, yaw 0°, eye level, medium shot',tq:'three-quarter view, yaw 30°, eye level, medium shot',side:'side view, yaw 90°, eye level, full shot'};var line=VERB[v.verb]+', '+AMPK[v.amp]+', '+v.sec+' s at '+fps+' fps — camera '+CAMK[v.cam||'tq'];wtxt(s,x0,175,line,60,18,{size:12.5,fill:C.navy,weight:'bold'});
  return 'Kadrlar soni = '+v.sec+' × '+fps+' = <b>'+n+'ta</b>, oraliq rasm '+n+' − 3 = <b>'+inb+'ta</b>. Kutubxonadagi bitta qator: <code>'+line+'</code>';});};

/* ---------- 8부 ---------- */
var SEC=[['profile','Personaj_profili','{"ism":"Haru","yosh_guruhi":"20 yoshlarda","doimiy_belgilar":["2 ta soch tuguni","kokil oʻrtasida toʻq koʻk chiziq","katta koʻk koʻzlar"]}'],['camera','Kamera_andozasi','{"3/4":{"yon":45,"yuqori_past":0,"masofa":2}}'],['expr','ifoda_kuchi_qoidasi','{"tabassum":{"min":0,"maks":30,"birlik":"%"}}'],['light','Yoritish_andozasi','{"rang_harorati":5500,"yoruglik_nisbati":1.5}'],['palette','Ranglar_palitrasi','{"soch":"#E08DB8","urgu":"#27428B"}'],['check','Maʼlumot_varagʻi_nazorat_roʻyxati','["old","3/4","yon","past15","yuqori30"]']];
P.p8_json=function(h){panelOf(h,600,240,function(s,v){var err=[];SEC.forEach(function(q,i){var on=v[q[0]];if(!on)err.push(q[1]+' yetishmaydi');var x=20+(i%3)*190,y=20+Math.floor(i/3)*70;el('rect',{x:x,y:y,width:176,height:54,rx:8,fill:on?'#e6f4f1':'#fdecec',stroke:on?C.teal:C.red,'stroke-width':1.6},s);ktxt(s,x+10,y+32,(on?'✔ ':'✘ ')+q[1],{size:13,fill:on?C.teal:C.red,weight:'bold'});});
  if(v.bad&&v.expr)err.push('ifoda_kuchi_qoidasi.tabassum.maks: son boʻlishi kerak ("ozgina")');
  ktxt(s,20,190,err.length?'Sxema ogohlantirishi '+err.length+'ta':'Sxemadan oʻtdi',{size:16,fill:err.length?C.red:C.green,weight:'bold'});
  var js='{'+SEC.filter(function(q){return v[q[0]];}).map(function(q){var t=q[2];if(q[0]==='expr'&&v.bad)t=t.replace('"maks":30','"maks":"ozgina"');return '"'+q[1]+'":'+t;}).join(',')+'}';
  return (err.length?'<b>Ogohlantirish</b>: '+err.join(' · '):'<b>Oʻtdi</b>: oltita majburiy boʻlimning hammasi bor va qiymat turlari ham toʻgʻri.')+'<pre style="white-space:pre-wrap;font-size:12px;margin:6px 0 0">'+js.replace(/</g,'&lt;')+'</pre>';});};

P.p8_sheet=function(h){panelOf(h,600,300,function(s,v){var o={yaw:v.yaw,pitch:v.pitch,dist:v.dist,fov:40,th:0.95,x0:10,y0:10,W:280,H:280,mark:'haru'};var m=rig(s,o);
  var cols=[['Yon',v.yaw+'°'],['Yuqori/past',v.pitch+'°'],['Masofa',f2(v.dist,1)+'m'],['Kadr',m.shot],['Nigoh',{at:'Kameraga qaraydi',away:'Chetga qaraydi'}[v.gaze]||''],['Rang harorati',v.k?v.k+'K':''],['Yorugʻlik nisbati',v.ratio?'1:'+v.ratio:''],['Ifoda','Tabassum '+v.smile+'%']];
  var miss=cols.filter(function(c){return !c[1];}).map(function(c){return c[0];});cols.forEach(function(c,i){ktxt(s,310,40+i*28,c[0],{size:12.5,fill:C.muted,weight:'bold'});ktxt(s,380,40+i*28,c[1]||'(bo‘sh)',{size:13,fill:c[1]?C.ink:C.red,weight:'bold'});});
  return '<b>Plan varagʻidagi bir qator</b>: '+cols.map(function(c){return c[1]||'?';}).join(' | ')+(miss.length?'<br>Boʻsh qiymat '+miss.join(', ')+' — qayta suratga olganda shu joy boshqacha chiqadi.':'<br>Sakkizta qiymatning hammasi bor, bu qator bilan oʻsha kadrni qayta olish mumkin.');});};

P.p8_name=function(h){panelOf(h,600,200,function(s,v){var parts=[v.proj,v.who,v.cut,v.type,v.ver];var ok=[/^[a-z0-9-]+$/.test(v.proj),/^[a-z0-9-]+$/.test(v.who),/^f\d+-\d+$/.test(v.cut),true,/^v\d+$/.test(v.ver)];var lab=['qism','Model','kadr','Tur','versiya'];
  parts.forEach(function(p,i){var x=20+i*112;el('rect',{x:x,y:40,width:104,height:50,rx:8,fill:ok[i]?'#e6f4f1':'#fdecec',stroke:ok[i]?C.teal:C.red},s);ktxt(s,x+52,62,p,{size:13,anchor:'middle',fill:C.ink,weight:'bold'});ktxt(s,x+52,82,lab[i],{size:11,anchor:'middle',fill:C.muted});});
  var name=parts.join('_')+(v.type==='img'?'.webp':v.type==='spec'?'.json':'.md');var all=ok.every(Boolean);ktxt(s,20,140,name,{size:15,fill:all?C.green:C.red,weight:'bold'});
  return all?'<b>Qoidaga mos</b>: faqat kichik lotin harflari, raqamlar va defis, kadr raqami va versiya raqami bor.':'<b>Qoidaga zid boʻlak</b>: '+lab.filter(function(_,i){return !ok[i];}).join(', ')+'. Probel, koreys harflari, «final» va «eng oxirgisi» qidiruv bilan saralashni buzadi.';});};

var CHKSET={a:['moa',[{},{ribbon:'R'},{noband:true}],['② Lenta oʻng quloqda (qarayotganning chapida)','③ Soch tasmasida burma yoʻq']],b:['teacher',[{},{pencil:'R'},{hair:'#6b4a2b'}],['② Qalam oʻng quloqda','③ Soch rangi jigarrang']],c:['haru',[{},{buns:3},{nostreak:true}],['② Soch tuguni uchta','③ Kokilda toʻq koʻk chiziq yoʻq']]};
function chkFace(s,cx,cy,r,mark,d){var hair={haru:'#f2a7c3',moa:'#d8c7ad',teacher:'#1f2b4d'}[mark];if(d.hair)hair=d.hair;el('ellipse',{cx:cx,cy:cy-r*0.08,rx:r*1.08,ry:r*1.12,fill:hair,stroke:BC.line,'stroke-width':1.6},s);
  if(mark==='haru'){var nb=d.buns||2;for(var i=0;i<nb;i++){var xx=cx+(i-(nb-1)/2)*r*0.6;el('circle',{cx:xx,cy:cy-r*1.05,r:r*0.28,fill:hair,stroke:BC.line,'stroke-width':1.4},s);}}
  el('ellipse',{cx:cx,cy:cy+r*0.06,rx:r*0.9,ry:r,fill:BC.skin,stroke:BC.line,'stroke-width':1.6},s);el('path',{d:'M'+P2(cx-r*0.9,cy-r*0.3)+' Q'+P2(cx,cy-r*1.1)+' '+P2(cx+r*0.9,cy-r*0.3)+' L'+P2(cx+r*0.9,cy-r*0.55)+' Q'+P2(cx,cy-r*1.25)+' '+P2(cx-r*0.9,cy-r*0.55)+'Z',fill:hair},s);
  if(mark==='haru'&&!d.nostreak)ln(s,cx,cy-r*0.95,cx,cy-r*0.3,{stroke:'#26306b',w:r*0.12});
  if(mark==='moa'){if(!d.noband)el('path',{d:'M'+P2(cx-r*0.85,cy-r*0.72)+' Q'+P2(cx,cy-r*1.2)+' '+P2(cx+r*0.85,cy-r*0.72),fill:'none',stroke:'#fff','stroke-width':r*0.16},s);var sd=d.ribbon==='R'?-1:1;el('path',{d:'M'+P2(cx+sd*r*0.95,cy-r*0.3)+' l'+(r*0.3)+','+(-r*0.2)+' l0,'+(r*0.4)+'z M'+P2(cx+sd*r*0.95,cy-r*0.3)+' l'+(-r*0.3)+','+(-r*0.2)+' l0,'+(r*0.4)+'z',fill:'#fff',stroke:BC.line,'stroke-width':1.2},s);}
  if(mark==='teacher'){var ps=d.pencil==='R'?-1:1;ln(s,cx+ps*r*0.98,cy-r*0.1,cx+ps*r*0.8,cy-r*0.65,{stroke:'#e5b52a',w:r*0.1});}
  [-1,1].forEach(function(e){el('circle',{cx:cx+e*r*0.36,cy:cy,r:r*0.1,fill:'#2c3550'},s);});pth(s,'M'+P2(cx-r*0.25,cy+r*0.45)+' Q'+P2(cx,cy+r*0.55)+' '+P2(cx+r*0.25,cy+r*0.45),{stroke:'#a0505a',w:2});}
P.p8_check=function(h){panelOf(h,600,260,function(s,v){var S=CHKSET[v.set];var mark=S[0];if(v.side){S[1].forEach(function(d,i){chkFace(s,100+i*170,120,55,mark,d);ktxt(s,100+i*170,215,'kadr '+(i+1),{size:13,anchor:'middle',fill:C.ink,weight:'bold'});});}else{chkFace(s,100,120,55,mark,S[1][1]);ktxt(s,100,215,'Faqat 2-kadrni alohida koʻrish',{size:13,anchor:'middle',fill:C.ink,weight:'bold'});ktxt(s,220,120,'Bittasiga qarab gʻalatilikni sezish qiyin',{size:13,fill:C.muted,weight:'bold'});}
  return v.side?'<b>Yonma-yon qoʻyib, nazorat roʻyxati tartibida</b> (soch rangi → doimiy bezak oʻrni → kiyim → rang qiymati → yorugʻlik): '+S[2].join(' · ')+'. Faqat oʻsha kadr Change only bilan tuzatiladi.':'Bittalab qaralsa, oʻtgandek koʻrinadi. «Yonma-yon qoʻyish»ni yoqib koʻring.';});};

/* ---------- 9부 ---------- */
var FROW=['① Kamera qiymati — yon, yuqori/past, masofa, qiyalik','② Ruxsat etilgan oʻzgarish — oyoq, yuz, oyoq panjasi nisbati','③ Nigoh — kameraga qaraydimi yoki chetgami','④ Yorugʻlik — rang harorati, yorugʻlik nisbati','⑤ Doimiy qiymat — yosh, bezak oʻrni, soch rangi'];
var FC=[['Nigohi yoʻqolgan oʻrta plan',3,{yaw:30,pitch:0,dist:1.6,th:1.2,mark:'haru'}],['Oyogʻi uzayib ketgan past rakurs',2,{yaw:15,pitch:-40,dist:1.6,th:0.85,fov:60,mark:'sia'}],['Yuzi buzilgan qurt nigohi',2,{yaw:10,pitch:-75,dist:2,th:0.85,fov:60,mark:'moa'}],['Yosh koʻrinadigan yuqori rakurs',5,{yaw:15,pitch:55,dist:2.4,th:0.9,fov:50,mark:'haru'}],
 ['Poli toʻkilgan Dutch burchagi',1,{yaw:25,pitch:0,dist:2.5,th:1,roll:42,mark:'haru'}],['Yuzi dogʻli yirik plan',4,{yaw:20,pitch:0,dist:0.9,th:1.48,fov:30,mark:'teacher'}],['Chap-oʻngi almashgan lenta',5,{yaw:-40,pitch:0,dist:1.2,th:1.4,fov:35,mark:'moa'}],['Boʻgʻimi singan holat',1,{yaw:0,pitch:0,dist:3,th:0.95,mark:'sia',pose:{headTurn:180}}]];
P.p9_order=function(h){var step=0,last=-1;var btn=ctl(h).querySelector('[data-next]');function draw(){var v=V(h);var k=+v.c;if(k!==last){step=0;last=k;}var F=FC[k];var s=svgOf(h,600,320,'Xato tashxisi');bg(s,600,320);
  var o=Object.assign({x0:10,y0:10,W:280,H:300,fov:F[2].fov||40},F[2]);rig(s,o);if(k===5){var g=clipTo(s,10,10,280,300);el('rect',{x:150,y:10,width:140,height:300,fill:'#000',opacity:0.55},g);}
  if(k===6){ktxt(s,150,300,'Lenta qarayotganning chapida',{size:12,anchor:'middle',fill:C.red,weight:'bold'});}
  FROW.forEach(function(t,i){var y=40+i*50;var done=i<step,hit=done&&i===F[1]-1;var pass=done&&i<F[1]-1;el('rect',{x:310,y:y-22,width:280,height:40,rx:8,fill:hit?'#fdecec':pass?'#e6f4f1':'#f6f8fa',stroke:hit?C.red:pass?C.teal:'#d5dbe2','stroke-width':hit?2.4:1.2},s);wtxt(s,320,y,(hit?'✘ ':pass?'✔ ':'')+t,34,14,{size:12,fill:hit?C.red:C.ink,weight:hit?'bold':'normal'});});
  var found=step>=F[1];out(h).innerHTML=found?'<b>Birinchi toʻxtagan qator: '+FROW[F[1]-1]+'</b>. Faqat shu bitta boʻlak tuzatiladi. Quyidagi xato kartasi '+(k+1)+' — undagi tuzatuvchi jumla boʻlagini koʻring.':'Xato '+(k+1)+' · '+F[0]+' — «Keyingi qatorni tekshirish»ni bosib, yuqoridan boshlab tekshiring ('+step+' / 5).';btn.disabled=found;}
  btn.addEventListener('click',function(){step++;draw();});allIn(h,draw);draw();};

P.p9_drift=function(h){panelOf(h,600,260,function(s,v){var sc=clamp(0.8-(v.word==='school'?0.35:0.15*(v.pitch>30?1:0))-0.006*v.pitch+(v.age?0.3:0)+(v.bg?0.1:0),0,1);
  var Hh=lerp(48,34,sc),T=230;var x=120;el('circle',{cx:x,cy:20+Hh*0.6,r:Hh*0.55,fill:BC.skin,stroke:BC.line,'stroke-width':2},s);capsule(s,[[x,20+Hh*1.1],[x,20+Hh*1.1+(T-Hh)*0.45]],Hh*0.7,'#c5b6e2',BC.line,1.8);
  capsule(s,[[x-10,20+Hh*1.1+(T-Hh)*0.45],[x-10,20+T]],Hh*0.25,BC.skin,BC.line,1.6);capsule(s,[[x+10,20+Hh*1.1+(T-Hh)*0.45],[x+10,20+T]],Hh*0.25,BC.skin,BC.line,1.6);
  bar(s,260,60,200,'Katta yoshli boʻlib oʻqiladi (misol)',sc,0,1,[0.7,1],f2(sc,2));okRow(s,260,110,'Kiyim nomi oʻrniga mato va shakl (preppy look)',v.word==='preppy');okRow(s,260,134,'Katta yosh yozilgan',v.age);okRow(s,260,158,'Yuqori rakurs 30° gacha',v.pitch<=30);okRow(s,260,182,'Sinfxona foni almashtirildi',v.bg);
  return 'Katta yoshli boʻlib oʻqiladi <b>'+f2(sc,2)+'</b>. '+(sc>=0.7?'Maktab formasiga oʻxshash kiyimda ham 20 yoshlardagi katta yoshli model boʻlib oʻqiladi.':'Kiyim nomi, katta yuqori rakurs va yosh tushib qolgani qoʻshilib, belgilangandan yosh koʻrinadi.');});};

/* ---------- 선 넘었다 (요청 횟수) ---------- */
P.cross=function(h){var sp=JSON.parse(h.getAttribute('data-spec'));var n=0;var box=ctl(h);box.innerHTML='<button type="button" class="btn" data-go>Keyingi soʻrov</button> <button type="button" class="btn" data-reset>Boshidan</button>';
  var NM={haru:'Haru',sia:'Sia',moa:'Moa',teacher:'Rasm ustozi',fruitfly:'Rejissor Meva pashshasi',jupanbot:'Operator AbaBot'};var L=sp.reqs.length;
  function draw(){var s=svgOf(h,600,240,'Soʻrovlar soni taxtachasi');bg(s,600,240);el('rect',{x:20,y:30,width:200,height:150,rx:10,fill:'#2b3038'},s);for(var i=0;i<6;i++)el('rect',{x:20+i*34,y:14,width:30,height:16,fill:i%2?'#fff':'#2b3038',stroke:'#2b3038'},s);
    ktxt(s,120,90,'Soʻrov',{size:16,anchor:'middle',fill:'#fff',weight:'bold'});ktxt(s,120,150,String(n),{size:52,anchor:'middle',fill:n>L?'#ff8a7a':'#ffffff',weight:'bold'});ktxt(s,120,205,NM[sp.model]+'ning ruxsati '+L+'-marta',{size:13,anchor:'middle',fill:C.ink,weight:'bold'});
    for(var k=0;k<Math.min(n,L+1);k++){var y=30+k*32,lineq=k>=L,cond=k===L-1;var t=lineq?sp.line:sp.reqs[k];var st=lineq?'Chegaradan oshdi!':cond?'Shartli OK — «Bu oxirgi marta»':'OK';
      ktxt(s,250,y+12,(k+1)+'. '+t,{size:12.5,fill:lineq?C.red:C.ink,weight:lineq?'bold':'normal'});ktxt(s,580,y+12,st,{size:12,anchor:'end',fill:lineq?C.red:cond?C.orange:C.green,weight:'bold'});}
    var o=out(h);if(n>L)o.innerHTML='<b style="color:#c9302c">'+NM[sp.model]+'</b>: '+sp.scold+'<br><b>Operator Doktor</b>: '+sp.fix;else if(n===0)o.innerHTML=NM[sp.who]+'ning soʻrovlarini birma-bir bosib koʻring. '+NM[sp.model]+' koʻpi bilan '+L+'-martagacha qabul qiladi.';else o.innerHTML=n===L?'<b>'+NM[sp.model]+'</b>: Xoʻp… bu oxirgi marta.':'<b>'+NM[sp.model]+'</b>: OK! Qilib koʻraman.';
    box.querySelector('[data-go]').disabled=n>L;shots();}
  var ph=document.createElement('div');ph.className='crossshots';ph.style.cssText='display:flex;flex-wrap:wrap;gap:12px;margin:10px 12px 12px';h.parentNode.appendChild(ph);
  function pic(i,cap,red){var k=sp.imgs[i],w='<figure style="margin:0;flex:1 1 220px;max-width:300px">';
    if(sp.have&&sp.have[i]){w+='<div style="position:relative"><img src="'+sp.pre+k+'.webp" alt="'+cap+'" style="width:100%;display:block;border-radius:8px'+(red?';outline:3px solid #c9302c':'')+'">';
      if(red&&sp.marks&&sp.marks.length){w+='<svg viewBox="0 0 100 150" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">';
        sp.marks.forEach(function(m){if(m.t==='o')w+='<ellipse cx="'+m.x+'" cy="'+m.y+'" rx="'+m.r+'" ry="'+(m.r*1.0)+'" fill="none" stroke="#e0201b" stroke-width="1.4"/>';
          else if(m.t==='a')w+='<line x1="'+m.x+'" y1="'+m.y+'" x2="'+m.x2+'" y2="'+m.y2+'" stroke="#e0201b" stroke-width="1.4"/><circle cx="'+m.x2+'" cy="'+m.y2+'" r="1.6" fill="#e0201b"/>';});
        w+='</svg>';}
      w+='</div>';}
    else w+='<div class="ph-img" style="aspect-ratio:2/3;display:flex;align-items:center;justify-content:center;text-align:center;border:2px dashed #c9d1da;border-radius:8px;color:#6b7785;font-size:13px;padding:8px">Rasm tayyorlanmoqda · '+k+'</div>';
    return w+'<figcaption style="font-size:13px;margin-top:4px'+(red?';color:#c9302c;font-weight:bold':'')+'">'+cap+'</figcaption></figure>';}
  function shots(){if(n===0){ph.innerHTML='';return;}
    if(n<=L){ph.innerHTML=pic(n-1,'OK kadr '+n+' — '+sp.reqs[n-1]);return;}
    var notes='<div style="flex:1 1 100%;background:#fff1f0;border-left:4px solid #c9302c;padding:8px 12px;border-radius:6px;font-size:14px"><b style="color:#c9302c">Qizil ruchka</b> '+sp.pen.map(function(t,i){return (i+1)+'. '+t;}).join('<br>')+(sp.real?'<br><span style="color:#555">Haqiqiy natija: '+sp.real+'</span>':'')+'</div>';
    ph.innerHTML=pic(L,'NG kadr — '+sp.line,true)+pic(L+1,'Tuzatilgan kadr — kamerani surib qayta')+notes;}
  box.querySelector('[data-go]').addEventListener('click',function(){n++;draw();});box.querySelector('[data-reset]').addEventListener('click',function(){n=0;draw();});draw();};
/* ===================== 실전 연습장 (15 카메라 앵글 편) ===================== */
function practice(){var root=document.getElementById('practice');if(!root)return;var tabs=root.querySelectorAll('.tabs button'),scenes=root.querySelectorAll('.scene');
  function show(id){tabs.forEach(function(b){b.classList.toggle('on',b.dataset.t===id);});scenes.forEach(function(s){s.classList.toggle('on',s.id===id);});if(history.replaceState)history.replaceState(null,'','#'+id);}
  tabs.forEach(function(b){b.addEventListener('click',function(){show(b.dataset.t);});});var hsh=(location.hash||'').slice(1);show([].some.call(scenes,function(s){return s.id===hsh;})?hsh:'set');
  setStage();guessShot();workshop();desk();}
function wire(S,f){S.querySelectorAll('.ctrl input,.ctrl select').forEach(function(i){i.addEventListener(i.tagName==='SELECT'||i.type==='checkbox'?'change':'input',f);});}
function sv(S,cls,W,H,label){var s=el('svg',{viewBox:'0 0 '+W+' '+H,role:'img','aria-label':label});var g=S.querySelector(cls);g.innerHTML='';g.appendChild(s);el('rect',{x:0,y:0,width:W,height:H,fill:'#fbfcfd'},s);return s;}

/* 촬영 세트장: 목표 컷에 맞게 카메라 값을 정한다 */
var SETT={power:['Salobatli toʻliq plan (Moa)','moa',function(v,m){return [['Yuqori/past −10° ~ −25°',v.pitch<=-10&&v.pitch>=-25],['Plan — toʻliq plan',m.shot==='Toʻliq boʻy'],['Iyak ÷ peshona 1.3 baravargacha',m.chinOverFore<=1.3]];}],
 friendly:['Samimiy 3/4 oʻrta plan (Haru)','haru',function(v,m){var a=Math.abs(v.yaw);return [['Yonga aylanish 30° ~ 60°',a>=30&&a<=60],['Yuqori/past −5° ~ +15°',v.pitch>=-5&&v.pitch<=15],['Plan — oʻrta plan',m.shot==='Oʻrta plan']];}],
 profile:['Yon chizigʻi aniq kadr (Sia)','sia',function(v,m){var a=Math.abs(v.yaw);return [['Yonga aylanish 80° ~ 100°',a>=80&&a<=100],['Yuqori/past −10° ~ +10°',Math.abs(v.pitch)<=10],['Plan — toʻliq yoki tizzagacha',m.shot==='Toʻliq boʻy'||m.shot==='Tizzagacha plan']];}],
 space:['Makonni koʻrsatuvchi uzoq plan (Rasm ustozi)','teacher',function(v,m){return [['Plan — uzoq plan',m.shot==='Uzoq plan'],['Yuqori/past 0° ~ +25°',v.pitch>=0&&v.pitch<=25],['Yonga aylanish 60° gacha',Math.abs(v.yaw)<=60]];}]};
function setStage(){var S=document.getElementById('set');if(!S)return;var q=function(n){return S.querySelector('[name='+n+']');};var touched=false,hit={};
  function upd(e){if(e)touched=true;var tk=q('target').value,T=SETT[tk];var v={yaw:+q('yaw').value,pitch:+q('pitch').value,dist:+q('dist').value};
    var s=sv(S,'.g1',420,330,'Kamera ekrani');var m=rig(s,{yaw:v.yaw,pitch:v.pitch,dist:v.dist,fov:40,th:clamp(1.5-(v.dist-0.6)*0.25,0.85,1.5),x0:10,y0:10,W:400,H:310,mark:T[1]});
    var it=T[2](v,m);var all=it.every(function(x){return x[1];});if(all&&touched)hit[tk]=1;board(S.querySelector('.board'),it.map(function(x){return [x[0],x[1]?'Toʻgʻri':'Hali',x[1]];}));
    var s2=sv(S,'.g2',330,330,'Kamera xaritasi');camMap(s2,165,100,80,v);pitchMap(s2,165,290,90,v);
    var M=[!!hit.power,!!hit.friendly,Object.keys(hit).length===4];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['fruitfly','e09','Rejissor Meva pashshasi','Maqsad: '+T[0]+'. Mos bandlar '+it.filter(function(x){return x[1];}).length+' / 3.'],['doctor','e10','Operator Doktor','Hozir '+m.shot+' · yon '+v.yaw+'° · yuqori/past '+v.pitch+'° · '+f2(v.dist,1)+'m.'],['x2','e16','Xodim X2',all?'Taxtachaga yozib qoʻydim! Keyingi maqsadga.':'Yon → yuqori/past → masofa tartibida moslab koʻring.']]);}
  wire(S,upd);upd();}

/* 샷 감별대: 카메라 화면을 보고 샷 이름 맞히기 */
var GS={front:['Old tomondan toʻliq plan',{yaw:0,pitch:0,dist:3.4}],tq:['3/4 oʻrta plan',{yaw:45,pitch:0,dist:1.5,th:1.25}],side:['Yondan (90°) toʻliq plan',{yaw:90,pitch:0,dist:3.4}],back:['Orqa 3/4',{yaw:150,pitch:0,dist:3.2}],
 low:['Pastki rakurs',{yaw:20,pitch:-30,dist:2.6}],high:['Yuqori rakurs',{yaw:20,pitch:40,dist:3}],close:['Yirik plan',{yaw:15,pitch:0,dist:0.8,th:1.48,fov:30}],long:['Uzoq plan',{yaw:20,pitch:5,dist:9}],dutch:['Dutch burchagi',{yaw:20,pitch:0,dist:3,roll:25}]};
var GSK=Object.keys(GS);
function guessShot(){var S=document.getElementById('guess');if(!S)return;var r=rng(Date.now()%9973+5);var cur=null,streak=0,seen={},wrong=0,right=0,touched=false;
  var box=S.querySelector('.gopts');box.innerHTML='<div class="opts erow">'+GSK.map(function(e){return '<button type="button" data-e="'+e+'">'+GS[e][0]+'</button>';}).join('')+'</div>';
  function next(){var k;do{k=GSK[Math.floor(r()*GSK.length)];}while(k===cur);cur=k;box.querySelectorAll('button').forEach(function(b){b.classList.remove('ok','no');});draw();}
  function draw(){var s=sv(S,'.g1',420,330,'Topiladigan plan');var c=GS[cur][1];rig(s,Object.assign({fov:40,th:0.95,x0:10,y0:10,W:400,H:310,mark:['haru','sia','moa','teacher'][Math.floor(r()*4)]},c));S.querySelector('.g1').setAttribute('data-ans',cur);upd();}
  box.querySelectorAll('[data-e]').forEach(function(b){b.addEventListener('click',function(){touched=true;var ok=b.dataset.e===cur;if(ok){streak++;right++;seen[cur]=1;b.classList.add('ok');}else{streak=0;wrong++;b.classList.add('no');}upd('Javob: '+GS[cur][0]);if(ok)setTimeout(next,600);});});
  function upd(said){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['Ketma-ket toʻgʻri',streak,streak>=3],['Topilgan turlar',n+' / 9',n>=6],['Topildi',right,right>=5],['Xato',wrong,wrong===0]]);
    var M=[streak>=3,n>=6,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    var s2=sv(S,'.g2',330,200,'Topilgan plan');GSK.forEach(function(e,i){var x=8+(i%3)*106,y=10+Math.floor(i/3)*62;var ok=seen[e];el('rect',{x:x,y:y,width:100,height:54,rx:7,fill:ok?'#e8f6ec':'#f2f4f7',stroke:ok?C.green:'#d5dbe2'},s2);wtxt(s2,x+6,y+22,GS[e][0],10,15,{size:11.5,fill:C.ink});});
    say(S.querySelector('.talk'),[['doctor','e10','Operator Doktor',said||'Personaj oʻlchami → ufq → yuz yoʻnalishi → ekran qiyaligi tartibida qarang.'],['jupanbot','e16','Operator AbaBot','Nomlarini yodlagandim… ekranda koʻrsam, adashib ketyapman!'],['x3','e04','Xodim X3','Ufq oyoqdan pastda boʻlsa past rakurs, boshdan yuqorida boʻlsa yuqori rakurs.']]);}
  next();}

/* 샷 문장 공방 */
var WK=['yaw','pitch','shot','gaze','light','expr','age'],WN={yaw:'① Yonga aylanish',pitch:'② Yuqori/past',shot:'③ Plan (masofa)',gaze:'④ Nigoh',light:'⑤ Yorugʻlik',expr:'⑥ Ifoda',age:'Personaj, yosh'};
var WS={yaw:[['','(tanlang)'],['0','Old tomon 0°'],['45','3/4 45°'],['90','Yon 90°']],pitch:[['','(tanlang)'],['0','Koʻz balandligi 0°'],['-15','Pastdan −15°'],['30','Yuqoridan +30°'],['-70','Yerdan −70°']],
 shot:[['','(tanlang)'],['cu','Yirik plan 0.8m'],['ms','Oʻrta plan 1.5m'],['fs','Toʻliq plan 3m'],['ls','Uzoq plan 8m']],gaze:[['','(tanlang)'],['at','Kameraga qaraydi'],['away','Chetga qaraydi (boʻsh joy tomon)']],
 light:[['','(tanlang)'],['day','5500K · 1:1.5'],['eve','3200K · 1:2'],['drama','5500K · 1:4']],expr:[['','(tanlang)'],['s10','Tabassum 10%'],['s15','Tabassum 15%'],['s70','Tabassum 70%'],['none','smile']],age:[['','(tanlang)'],['adult','20 yoshlardagi katta yosh, forma uslubi — preppy look'],['student','Oʻquvchi, school uniform']]};
var WT={yaw:{'0':'front view (yaw 0°)','45':'three-quarter view (yaw 45°)','90':'side profile (yaw 90°)'},pitch:{'0':'eye level','-15':'low angle 15° below eye level','30':'high angle 30°','-70':'from the floor 70° below'},
 shot:{cu:'close-up, 0.8 m',ms:'medium shot from head to waist, 1.5 m',fs:'full body head to toe, 3 m',ls:'long shot, she fills a third of the frame, 8 m'},gaze:{at:'looking straight into the camera',away:'looking toward the open side of the frame'},
 light:{day:'5500K, key-to-fill 1:1.5',eve:'3200K warm, key-to-fill 1:2',drama:'5500K, key-to-fill 1:4'},expr:{s10:'gentle smile 10%',s15:'smile 15%',s70:'big laugh 70%',none:'smile'},age:{adult:'adult woman in her twenties, preppy look as adult fashion',student:'student in a school uniform'}};
var WG={ad:['Kiyim doʻkonining asosiy kadri (Moa, forma uslubidagi blazer)',{yaw:['45'],pitch:['0'],shot:['fs','ms'],gaze:['at'],light:['day'],expr:['s10','s15'],age:['adult']}],memo:['Xotirlash kadri (Sia, trikotaj)',{yaw:['45','90'],pitch:['0'],shot:['ms'],gaze:['away'],light:['eve'],expr:['s10'],age:['adult']}]};
function workshop(){var S=document.getElementById('workshop');if(!S)return;var touched=false,done={};var box=S.querySelector('.ow');
  box.innerHTML=WK.map(function(k){return '<label>'+WN[k]+' <select name="'+k+'">'+WS[k].map(function(o){return '<option value="'+o[0]+'">'+o[1]+'</option>';}).join('')+'</select></label>';}).join('');
  function upd(e){if(e)touched=true;var g=S.querySelector('[name=goal]').value,G=WG[g];var v={};WK.forEach(function(k){v[k]=S.querySelector('[name='+k+']').value;});
    var rows=WK.map(function(k){var ok=!!v[k]&&G[1][k].indexOf(v[k])>=0;return [WN[k],!v[k]?'Bo‘sh':ok?'Toʻgʻri':'Maqsaddan farqli',ok];});var warn=[];
    if(v.pitch==='-70')warn.push('Yerdan −70°: ruxsat etilgan chegaradan oshib, yuz buziladi');if(v.shot==='cu'&&v.light==='drama')warn.push('Yirik plan + 1:4: yuz dogʻli boʻladi');if(v.age==='student')warn.push('school uniform: belgilangandan yosh koʻrinadi');if(v.expr==='none')warn.push('Faqat smile: kuchi yoʻq');
    board(S.querySelector('.board'),rows);var n=rows.filter(function(r){return r[2];}).length;var all=n===7&&!warn.length;if(all&&touched)done[g]=1;
    var pre=S.querySelector('.g1 pre');if(pre)pre.textContent=(g==='ad'?'Moa':'Sia')+' (fixed look as attached). '+WK.filter(function(k){return v[k];}).map(function(k){return WT[k][v[k]];}).join('; ')+'. No logos, no text.';
    var s2=sv(S,'.g2',330,300,'Oldindan koʻrish');var shotD={cu:0.8,ms:1.5,fs:3.2,ls:8}[v.shot]||3;rig(s2,{yaw:+(v.yaw||0),pitch:+(v.pitch||0),dist:shotD,fov:40,th:v.shot==='cu'?1.48:v.shot==='ms'?1.25:0.95,x0:10,y0:10,W:310,H:280,mark:g==='ad'?'moa':'sia'});
    var M=[n===7&&!warn.length,!!done.ad,!!done.memo];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['fruitfly','e09','Rejissor Meva pashshasi','Maqsad: '+G[0]+'. Tekshiruv '+n+' / 7.'],['doctor','e10','Operator Doktor',warn.length?'⚠ '+warn.join(' · '):'Toʻqnashayotgan boʻlak yoʻq.'],['x2','e16','Xodim X2',all?'Bu jumlani oʻzgarishsiz plan varagʻiga koʻchirdim!':'Boʻsh boʻlaklar va maqsaddan farqli boʻlaklarni toʻldirib koʻring.']]);}
  wire(S,upd);upd();}

/* 진단 데스크 */
var DESK_CA=['① Kamera qiymati','② Ruxsat etilgan oʻzgarish','③ Nigoh','④ Yorugʻlik','⑤ Doimiy qiymat'];
var DESK_SYM=[['Masofa va burchak toʻgʻri, lekin asosiy kadrdagi personaj boʻshliqqa qarayapti',2],['Faqat from below qoʻshilgandi, oyoqlar boʻyning katta qismini egallab oldi',1],['Poldan yuqoriga qaralib, yuzdan faqat iyak osti koʻrinyapti',1],['school uniform qoʻshilgandi, 20 yoshlik sozlamadan ancha yosh koʻrinyapti',4],
 ['dutch angle qoʻshilgandi, pol sirpangʻichdek toʻkilib tushyapti',0],['Yirik planda yuzning yarmi qop-qora va dogʻli',3],['3/4 kadrda Moaning lentasi narigi quloqda',4],['Faqat bosh 180° burilib, boʻyin buralib qolgan',0]];
function desk(){var S=document.getElementById('desk');if(!S)return;var r=rng(Date.now()%7919+11);var cur=-1,streak=0,seen={},wrong=0,right=0,touched=false;var opts=S.querySelector('.deskopts');
  opts.innerHTML=DESK_CA.map(function(c,i){return '<button type="button" data-i="'+i+'">'+c+'</button>';}).join('');
  function next(){var k;do{k=Math.floor(r()*DESK_SYM.length);}while(k===cur);cur=k;S.querySelector('.sym').textContent='Alomat: '+DESK_SYM[k][0];opts.querySelectorAll('button').forEach(function(b){b.classList.remove('ok','no');});upd();}
  opts.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){touched=true;var ok=+b.dataset.i===DESK_SYM[cur][1];if(ok){streak++;right++;seen[cur]=1;b.classList.add('ok');}else{streak=0;wrong++;b.classList.add('no');}upd(ok?'Toʻgʻri. '+DESK_CA[DESK_SYM[cur][1]]+'da birinchi marta toʻxtaydi.':'Qayta qarang. Yuqoridan tartib bilan.');if(ok)setTimeout(next,550);});});
  function upd(said){var n=Object.keys(seen).length;board(S.querySelector('.board'),[['Ketma-ket toʻgʻri',streak,streak>=3],['Topilgan belgilar',n+' / 8',n>=8],['Topildi',right,right>=5],['Xato',wrong,wrong===0]]);
    var M=[streak>=3,n>=8,right>=5&&wrong===0];if(touched)missions(S.querySelector('.missions'),M,true);
    say(S.querySelector('.talk'),[['doctor','e10','Operator Doktor',said||'① Kamera qiymati → ② oʻzgarish → ③ nigoh → ④ yorugʻlik → ⑤ doimiy qiymat tartibida.'],['sia','e13','Sia','Birinchi toʻxtaydigan bitta qatorni tanlang.']]);}
  next();}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.promptbox .copy');if(!b)return;var box=b.parentNode;var pre=box.querySelector('pre');if(!pre)return;var t=pre.textContent;
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(function(){b.textContent='Nusxa olindi';},function(){b.textContent='Oʻzingiz belgilab nusxa oling';});}else b.textContent='Oʻzingiz belgilab nusxa oling';});
/* ===================== 퀴즈·지식 색인·꾸러미 ===================== */
function quiz(q){var ans=+q.getAttribute('data-ans');var fb=q.querySelector('.fb');var OK=q.querySelector('.qok'),NO=q.querySelector('.qno');q.querySelectorAll('.opts button').forEach(function(b,i){b.addEventListener('click',function(){q.querySelectorAll('.opts button').forEach(function(x){x.classList.remove('ok','no');});b.classList.add(i===ans?'ok':'no');fb.innerHTML=i===ans?'⭕ '+OK.innerHTML:'❌ '+NO.innerHTML;});});}
function kg(){var raw=document.getElementById('kg-raw');var mount=document.getElementById('kg-mount');if(!raw||!mount)return;var K=JSON.parse(raw.textContent);var LG=(document.documentElement.lang||'ko').slice(0,2);function tx(o){o=o||{};return o[LG]||o.en||o.ko||'';}
  mount.innerHTML='<input class="kg-search" type="search"><div class="kg-list"></div>';var list=mount.querySelector('.kg-list'),inp=mount.querySelector('input');inp.placeholder='Tushuncha qidirish (masalan: qoʻl, bosh nisbati, linza)';inp.setAttribute('aria-label','Bilimlar indeksida qidirish');
  var TY={Concept:'Tushuncha',Method:'Usul',Analogy:'Oʻxshatish',Application:'Qoʻllanishi',OpenQuestion:'Ochiq savollar'};var pre=document.body.getAttribute('data-root')||'';
  function render(){var qv=inp.value.trim().toLowerCase();list.innerHTML=K.nodes.filter(function(n){return !qv||(n.label.ko+' '+n.label.en+' '+tx(n.label)+' '+tx(n.definition)).toLowerCase().indexOf(qv)>=0;}).map(function(n){
    var nb=K.edges.filter(function(e){return e.s===n.id||e.o===n.id;}).map(function(e){var o=e.s===n.id?e.o:e.s;var m=K.nodes.filter(function(x){return x.id===o;})[0];return m?tx(m.label):'';}).filter(Boolean);
    return '<div class="kg-item"><span class="t">'+(TY[n.type]||n.type)+'</span><b>'+tx(n.label)+'</b><span class="muted">'+(tx(n.label)===n.label.en?'':n.label.en)+'</span><div>'+tx(n.definition)+'</div>'+(nb.length?'<div class="muted" style="font-size:12.5px">Qoʻshni: '+nb.join(', ')+'</div>':'')+'<a href="'+pre+n.page+n.anchor+'">Izohni koʻrish →</a></div>';}).join('');}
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

function boot(){document.querySelectorAll('[data-panel]').forEach(function(h){var k=h.getAttribute('data-panel');if(P[k]){try{P[k](h);}catch(e){h.textContent='Tajribani yuklab boʻlmadi.';if(window.console)console.warn(k,e);}}});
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
