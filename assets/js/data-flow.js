// Optical signal transport: a pulse has one physical length and velocity in
// screen pixels, regardless of the measured SVG path, selected branch or size.
const system=document.querySelector('.gtm-system');
const media=matchMedia('(prefers-reduced-motion: reduce)');
const mobile=matchMedia('(max-width: 760px)');
const workflow=[...system.querySelectorAll('.gtm-workflow')];
const direction=system.querySelector('.gtm-direction');
const context=system.querySelector('.gtm-context');
const workflows=system.querySelector('.gtm-workflows');
const result=system.querySelector('.gtm-result');
const deliverable=system.querySelector('.gtm-deliverable');
const feedback=system.querySelector('.gtm-feedback');
const continuous=true;
const VELOCITY=continuous?74:142, PULSE_LENGTH=38, DWELL=.18;
const PACKET_LENGTH=19, PACKET_INTERVAL=100;
const targets=[context,workflows,result,feedback,direction];
let paths=[],cycle=1,time=0,previous=0,raf=0,visible=false,resizeRAF=0;
const allPaths=()=>[...system.querySelectorAll('.gtm-path-motion,.gtm-circuit-motion')];
function measure(path){
 if(!path || !path.getAttribute('d'))return null;
 const length=path.getTotalLength(),matrix=path.getScreenCTM();
 if(!(length>0)||!matrix)return null;
 // SVGs use matching viewBoxes; measuring screen distances also accounts
 // for smaller arrow viewports and any scale introduced by the preview.
 let screenLength=0,last=path.getPointAtLength(0).matrixTransform(matrix);
 const steps=Math.max(2,Math.ceil(length/4));
 const distances=[0];
 for(let i=1;i<=steps;i++){
   const p=path.getPointAtLength(length*i/steps).matrixTransform(matrix);
   screenLength+=Math.hypot(p.x-last.x,p.y-last.y);
   distances.push(screenLength);last=p;
 }
 if(!(screenLength>0))return null;
 path.removeAttribute('pathLength');
 return {path,length,screenLength,distances,steps};
}
function screenToPath(seg,d){
 if(d<=0)return d*seg.length/seg.screenLength;
 if(d>=seg.screenLength)return seg.length+(d-seg.screenLength)*seg.length/seg.screenLength;
 let lo=0,hi=seg.steps;
 while(hi-lo>1){const mid=(hi+lo)>>1;if(seg.distances[mid]<=d)lo=mid;else hi=mid;}
 const a=seg.distances[lo],b=seg.distances[hi];
 return (lo+(b>a?(d-a)/(b-a):0))*seg.length/seg.steps;
}
function collect(){
 const vertical=[...system.querySelectorAll('.gtm-mobile-link.gtm-path-motion')];
 const nodes=[
  mobile.matches?vertical[0]:system.querySelector('.gtm-arrow .gtm-path-motion'),
  mobile.matches?vertical[1]:system.querySelector('.gtm-branch .gtm-path-motion'),
  system.querySelector('#execution-motion'),system.querySelector('#signal-motion'),
  system.querySelector('#return-motion')
 ];
 let cursor=.20, cumulative=0;
 paths=nodes.map((path,i)=>{
  const seg=measure(path);
  if(!seg)return null;
  const duration=(seg.screenLength+PULSE_LENGTH)/VELOCITY;
  const entry={...seg,index:i,start:cursor,end:cursor+duration,phase:cumulative};
  cumulative+=seg.screenLength+45;
  cursor=entry.end+DWELL;
  return entry;
 }).filter(Boolean);
 cycle=continuous?PACKET_INTERVAL/VELOCITY:Math.max(1,cursor+.15);
 time%=cycle;
}
function setGlow(el,n){if(el)el.style.setProperty('--optic-energy',Math.max(0,Math.min(1,n)).toFixed(3));}
function draw(t){
 const glow=new Map();
 if(continuous){
  for(const path of allPaths())path.style.opacity='0';
  if(t>=0){
   for(const seg of paths){
    // All connectors use uniform SVG view-box scale. A shared screen-space
    // packet interval keeps the same physical length and rate on every route.
    const scale=seg.length/seg.screenLength;
    const phase=((t*VELOCITY-seg.phase)%PACKET_INTERVAL+PACKET_INTERVAL)%PACKET_INTERVAL;
    seg.path.style.strokeDasharray=(PACKET_LENGTH*scale)+' '+((PACKET_INTERVAL-PACKET_LENGTH)*scale);
    seg.path.style.strokeDashoffset=String(-phase*scale);
    seg.path.style.opacity=seg.index===4?'.68':'1';
    const arrival=((phase-seg.screenLength)%PACKET_INTERVAL+PACKET_INTERVAL)%PACKET_INTERVAL;
    glow.set(targets[seg.index],Math.max(0,1-Math.min(arrival,PACKET_INTERVAL-arrival)/35)*.65);
   }
  }
  for(const el of [direction,context,workflows,result,feedback])setGlow(el,glow.get(el)||0);
  setGlow(deliverable,glow.get(result)||0);
  workflow.forEach(b=>setGlow(b,b.getAttribute('aria-pressed')==='true'?(glow.get(workflows)||0):0));
  return;
 }
 for(const path of allPaths())path.style.opacity='0';
 for(const seg of paths){
  const {path,start,end,index,length}=seg;
  if(t>=start&&t<=end){
   const distance=(t-start)*VELOCITY;
   const a=screenToPath(seg,distance-PULSE_LENGTH),b=screenToPath(seg,distance);
   const dash=Math.max(.1,b-a);
   path.style.strokeDasharray=dash+' '+(length+dash*3+10);
   path.style.strokeDashoffset=String(-a);
   path.style.opacity='1';
  }
  const arrival=start+seg.screenLength/VELOCITY;
  const phase=t-arrival;
  if(phase>=-.22&&phase<=.52){
   const n=Math.max(0,1-Math.abs(phase-.08)/.44);
   glow.set(targets[index],n);
  }
 }
 for(const el of [direction,context,workflows,result,feedback])setGlow(el,glow.get(el)||0);
 setGlow(deliverable,glow.get(result)||0);
 workflow.forEach(b=>setGlow(b,b.getAttribute('aria-pressed')==='true'?(glow.get(workflows)||0):0));
}
function allowed(){return visible&&!document.hidden&&!media.matches&&!system.classList.contains('gtm-motion-paused')&&!system.classList.contains('gtm-motion-reduced');}
function stop(){if(raf)cancelAnimationFrame(raf);raf=0;previous=0;}
function start(){if(allowed()&&!raf)raf=requestAnimationFrame(tick);}
function tick(ms){
 raf=0;if(!allowed())return;
 const dt=previous?Math.min(.08,(ms-previous)/1000):0;previous=ms;
 time=(time+dt)%cycle;draw(time);start();
}
function update(){
 if(allowed())start();
 else{stop();if(media.matches)draw(-1);}
}
function refresh(reset=false){
 if(resizeRAF)cancelAnimationFrame(resizeRAF);
 resizeRAF=requestAnimationFrame(()=>{resizeRAF=0;collect();if(reset)time=0;draw(allowed()?time:-1);update();});
}
workflow.forEach(b=>b.addEventListener('click',()=>refresh(!continuous)));
new ResizeObserver(()=>refresh()).observe(system);
new MutationObserver(()=>refresh()).observe(system,{subtree:true,attributes:true,attributeFilter:['d']});
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()},{threshold:.015}).observe(system);
new MutationObserver(update).observe(system,{attributes:true,attributeFilter:['class']});
media.addEventListener('change',update);
mobile.addEventListener('change',()=>refresh(true));
document.addEventListener('visibilitychange',update);
document.fonts?.ready.then(()=>refresh());
collect();draw(-1);update();
