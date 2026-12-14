import {useEffect, useRef} from 'react';
import {shapeTargets} from './shapes.js';

// Canvas field: seeded particles flow from a loose fan through thirteen ordered lanes.
// When `shape` is set, two thirds of the particles leave the flow and assemble into that silhouette;
// clearing it sends them back into their lanes.
export default function ParticleField({host, shape = null, label = '', compact = false}) {
 const ref=useRef(null), want=useRef({shape,label});
 useEffect(()=>{want.current={shape,label};},[shape,label]);
 useEffect(()=>{
  const canvas=ref.current, context=canvas.getContext('2d'), section=host.current;
  let seed=4242;
  const random=()=>{seed=(seed+0x6D2B79F5)|0;let a=Math.imul(seed^seed>>>15,1|seed);a^=a+Math.imul(a^a>>>7,61|a);return ((a^a>>>14)>>>0)/4294967296;};
  const points=Array.from({length:3800},()=>({progress:random(),lane:Math.floor(random()*13)/6-1,scatter:Math.max(-1.15,Math.min(1.15,(random()+random()+random()-1.5)/1.5*1.3)),phase:random()*6.283,speed:.022+random()*.02}));
  let width=0,height=0,dpr=1,time=0,last=performance.now(),frameId;
  const mouse={x:-10000,y:-10000,sx:-10000,sy:-10000,px:-10000,py:-10000,spx:-10000,spy:-10000,inside:false,strength:0};
  const media=matchMedia('(prefers-reduced-motion: reduce)');

  // morph state — particle i takes part when i%3 !== 0; slot[i] is its index among the shape's target points
  const N=points.length, slot=new Int32Array(N).fill(-1);let slots=0;
  for(let i=0;i<N;i++)if(i%3!==0)slot[i]=slots++;
  const owner=new Int32Array(slots);for(let i=0;i<N;i++)if(slot[i]>=0)owner[slot[i]]=i;
  const drawX=new Float32Array(N),drawY=new Float32Array(N);
  const curX=new Float32Array(N),curY=new Float32Array(N),fromX=new Float32Array(N),fromY=new Float32Array(N),mt=new Float32Array(N).fill(1),dur=new Float32Array(N),delay=new Float32Array(N),bend=new Float32Array(N);
  for(let i=0;i<N;i++){const h=((i*2654435761)>>>0)/4294967296,k=((i*2246822519)>>>0)/4294967296;dur[i]=.85+h*.75;delay[i]=k*.35;bend[i]=(((i*3266489917)>>>0)/4294967296)*2-1;}
  let current=null,targets=null,amount=0,shownLabel='',labelH=0,fresh=true;
  const ease=(t)=>t<.5?4*t*t*t:1-(-2*t+2)**3/2;

  function geometry(){let mobile=width<=767,scale=Math.min(1,width/1440);if(mobile)scale=Math.min(width/800,.45,Math.max(0,(height*.42-16)/511.2));let end=width-36*scale,pinch=end-511.2*scale,pinchY=mobile?height*.02+511.2*scale:height*.42;return {mobile,scale,end,pinch,pinchY,start:mobile?pinch-(height+40-pinchY):-72*scale,cy:height*.44};}
  // where the silhouette sits: the lane area on desktop, the top band above the headline on mobile
  // (compact = the shorter inner-page hero)
  function box(g){if(g.mobile){const w=Math.min(width*.9,compact?340:420);return {cx:width*.5,cy:height*.02+(compact?120:140),w,h:Math.min(w*.7,compact?210:250)};}const w=540*g.scale*(compact?.8:1);return {cx:g.end-255.6*g.scale,cy:g.cy,w,h:w*.65};}
  function resize(){const b=section.getBoundingClientRect();width=b.width;height=b.height;dpr=Math.min(2,devicePixelRatio||1);canvas.width=width*dpr;canvas.height=height*dpr;}
  const observer=new ResizeObserver(resize);observer.observe(section);resize();
  function move(e){let b=canvas.getBoundingClientRect(),g=geometry(),x=e.clientX-b.left,y=e.clientY-b.top;mouse.x=g.mobile?g.pinch+g.pinchY-y:x;mouse.y=g.mobile?g.cy+x-width*.5:y;mouse.px=x;mouse.py=y;mouse.inside=true;}
  function leave(){mouse.inside=false;}
  section.addEventListener('pointermove',move);section.addEventListener('pointerleave',leave);
  function draw(now){let dt=Math.min(.05,(now-last)/1000);last=now;let reduced=media.matches;if(!reduced)time+=dt;
   const g=geometry(),s=g.scale,dot=Math.max(s,.6),spread=463.02375*s,radius=149.3625*s;
   mouse.strength+=((mouse.inside?1:0)-mouse.strength)*Math.min(1,dt*4);
   if(mouse.inside){if(mouse.sx<-1000){mouse.sx=mouse.x;mouse.sy=mouse.y;mouse.spx=mouse.px;mouse.spy=mouse.py;}let k=Math.min(1,dt*7);mouse.sx+=(mouse.x-mouse.sx)*k;mouse.sy+=(mouse.y-mouse.sy)*k;mouse.spx+=(mouse.px-mouse.spx)*k;mouse.spy+=(mouse.py-mouse.spy)*k;}

   // a new shape (or none): every taking-part particle starts a fresh trip from wherever it is drawn now
   const next=want.current.shape;
   if(current&&next===current)shownLabel=want.current.label;
   if(next!==current&&!fresh){current=next;targets=next?shapeTargets(next,slots):null;if(next)shownLabel=want.current.label;
    for(let i=0;i<N;i++)if(slot[i]>=0){fromX[i]=curX[i];fromY[i]=curY[i];mt[i]=reduced?1:-delay[i];}}
   amount+=((current?1:0)-amount)*(reduced?1:Math.min(1,dt*3));
   const B=box(g),fit=targets?Math.min(B.w/targets.w,B.h/targets.h):1,repel=70*dot,hide=amount*100;

   context.setTransform(dpr,0,0,dpr,0,0);context.clearRect(0,0,width,height);
   const paths=Array.from({length:8},()=>new Path2D()),lensRadius=Math.min(width,height)*.26;
   points.forEach((p,i)=>{
    if(!reduced)p.progress=(p.progress+p.speed*dt)%1;
    let entry=.67/1.125,exit=1.025/1.125,x=p.progress<entry?g.start+p.progress/entry*(g.pinch-g.start):p.progress<exit?g.pinch+(p.progress-entry)/(exit-entry)*(g.end-g.pinch):g.end+(p.progress-exit)/(1-exit)*144*s;
    let y,layer=0,r=1.25*dot,wob=Math.sin(time*.7+p.phase)*.14,loose=(i*7919)%100<7;
    if(x<g.pinch){let u=(g.pinch-x)/(g.pinch-g.start),a=u**.75;y=g.cy+spread*u**.85*((1-a)*p.lane+a*(p.scatter+wob));}
    else if(x<g.end){let q=(x-g.pinch)/(g.end-g.pinch),bulge=Math.sin(Math.PI*q)**.92;y=g.cy+radius*p.lane*bulge+(p.scatter*.35+wob)*(1.2+2.6*bulge)*s;if(loose)y+=p.scatter*radius*.28*bulge;layer=loose?0:1;r=1.35*dot;}
    else {let d=(x-g.end)/(144*s);y=g.cy+((p.scatter+wob)*(4+70*d*d)+p.lane*6*d)*s;layer=2;r=1.2*dot;}
    let f=0;if(!reduced&&mouse.strength>.01){let distance=(x-mouse.sx)**2+(y-mouse.sy)**2;if(distance<lensRadius*lensRadius*3.2){f=Math.exp(-distance/(lensRadius*lensRadius))*mouse.strength;if(x<g.pinch){let sp=spread*((g.pinch-x)/(g.pinch-g.start))**.85;y+=(g.cy+sp*p.lane-y)*Math.min(1,f*1.5);}}}
    const culled=x>=g.pinch&&((i*2654435761)>>>0)%100>=66;
    let px=g.mobile?width*.5+y-g.cy:x,py=g.mobile?g.pinchY-(x-g.pinch):y;
    const k=slot[i];
    if(k>=0&&(targets||mt[i]<1)){
     // in a silhouette, or on the way to / back from one
     let tx=px,ty=py,edge=0;
     if(targets){edge=targets.edge[k];const ph=edge?k*.09:p.phase,amp=(edge?.8:1.1)*dot;tx=B.cx+targets.pts[2*k]*fit+Math.sin(time*1.3+ph)*amp;ty=B.cy+targets.pts[2*k+1]*fit+Math.cos(time*1.1+ph*1.3)*amp;}
     if(mt[i]<1)mt[i]=reduced?1:Math.min(1,mt[i]+dt/dur[i]);
     let e=ease(Math.max(0,mt[i])),dx=tx-fromX[i],dy=ty-fromY[i],len=Math.hypot(dx,dy)||1,arc=Math.sin(Math.PI*e)*bend[i]*Math.min(len*.28,110*dot);
     let ox=fromX[i]+dx*e-dy/len*arc,oy=fromY[i]+dy*e+dx/len*arc;
     if(!targets&&mt[i]>=1){curX[i]=px;curY[i]=py;}
     else{
      curX[i]=ox;curY[i]=oy;
      if(targets&&!reduced&&mouse.strength>.01){let mx=ox-mouse.spx,my=oy-mouse.spy,d=Math.hypot(mx,my);if(d<repel&&d>.01){let push=(1-d/repel)**2*26*dot*mouse.strength;ox+=mx/d*push;oy+=my/d*push;}}
      drawX[i]=ox;drawY[i]=oy;
      let rr=targets?(edge?1.25:1.05)*dot:r*(culled?1-e:1);
      if(rr>.05){const L=targets?(edge?7:4):1;paths[L].moveTo(ox+rr,oy);paths[L].arc(ox,oy,rr,0,Math.PI*2);}
      return;
     }
    }
    curX[i]=px;curY[i]=py;
    if(culled)return;
    // free particles thin out where the silhouette stands, so it reads cleanly
    if(hide>.5&&x>=g.pinch-40*s&&((i*40503)>>>0)%100<hide)return;
    if(f>.06){layer=3+Math.min(4,Math.floor((f-.06)/.94*5));r+=f*.35*dot;}
    paths[layer].moveTo(px+r,py);paths[layer].arc(px,py,r,0,Math.PI*2);
   });
   fresh=false;
   // join neighbouring outline dots once both have landed, so the silhouette closes into a continuous contour
   if(targets&&targets.next&&amount>.02){const links=new Path2D(),far=(26+40*mouse.strength)*dot;
    for(let k=0;k<slots;k++){const j=targets.next[k];if(j<0)continue;const a=owner[k],b=owner[j];
     if(mt[a]<1||mt[b]<1)continue;const dx=drawX[b]-drawX[a],dy=drawY[b]-drawY[a];if(dx*dx+dy*dy>far*far)continue;
     links.moveTo(drawX[a],drawY[a]);links.lineTo(drawX[b],drawY[b]);}
    context.strokeStyle='#A7D1EE';context.globalAlpha=.5*amount;context.lineWidth=Math.max(.8,dot*.9);context.lineCap='round';context.stroke(links);}
   const colors=['#66A6D4','#66A6D4','#66A6D4','#6FAAD6','#82B8DF','#95C5E7','#A7D1EE','#B8DCF4'],alphas=[.46,.8,.32,.55,.62,.68,.74,.8];
   paths.forEach((path,i)=>{context.fillStyle=colors[i];context.globalAlpha=alphas[i];context.fill(path);});
   // caption under the silhouette
   if(targets)labelH=targets.h*fit;
   if(amount>.02&&shownLabel){const size=Math.round(12*Math.max(s,.9)),spaced='letterSpacing' in context;
    context.globalAlpha=amount*.9;context.fillStyle='#7fc8ff';context.font=`400 ${size}px "JetBrains Mono", ui-monospace, monospace`;context.textAlign='center';context.textBaseline='top';
    if(spaced)context.letterSpacing='2px';
    context.fillText(shownLabel.toUpperCase(),B.cx,B.cy+labelH/2+22*Math.max(s,.8));
    if(spaced)context.letterSpacing='0px';}
   context.globalAlpha=1;
   frameId=requestAnimationFrame(draw);
  }
  frameId=requestAnimationFrame(draw);
  return ()=>{cancelAnimationFrame(frameId);observer.disconnect();section.removeEventListener('pointermove',move);section.removeEventListener('pointerleave',leave);};
 },[host]);
 return <canvas aria-hidden="true" ref={ref} className="particle-field"/>;
}
