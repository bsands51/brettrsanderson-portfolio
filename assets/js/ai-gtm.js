/* AI GTM system: approved v11. */
(() => {
if (!document.querySelector('#ai-system .gtm-system')) return;

const opticalDiamond=true;

function roundedRoute(points, radius=6) {
  const clean=points.filter((p,i)=>i===0 ||
    p[0]!==points[i-1][0] || p[1]!==points[i-1][1]);

  let path=`M${clean[0][0]} ${clean[0][1]}`;

  for(let i=1;i<clean.length-1;i++){
    const [ax,ay]=clean[i-1];
    const [bx,by]=clean[i];
    const [cx,cy]=clean[i+1];

    const incoming=Math.hypot(bx-ax,by-ay);
    const outgoing=Math.hypot(cx-bx,cy-by);
    const bend=Math.min(radius,incoming/2,outgoing/2);

    const beforeX=bx+(ax-bx)*bend/incoming;
    const beforeY=by+(ay-by)*bend/incoming;
    const afterX=bx+(cx-bx)*bend/outgoing;
    const afterY=by+(cy-by)*bend/outgoing;

    path+=`L${beforeX} ${beforeY}Q${bx} ${by} ${afterX} ${afterY}`;
  }

  const last=clean[clean.length-1];
  return path+`L${last[0]} ${last[1]}`;
}
const examples=[{title:'Turn competitive intelligence into actionable insight.',copy:'Evaluate market trends, buyer needs and competitive evidence against the product’s approved positioning so sellers and product teams can make better-informed decisions.',asset:'Competitive battlecard',items:['Competitive landscape and buyer alternatives','Differentiation and comparison criteria','Evidence gaps and claims requiring validation']},{title:'Equip sellers with a consistent story.',copy:'Translate the approved product narrative into practical resources that help commercial teams explain value, qualify opportunities and respond to buyer questions.',asset:'Sales enablement brief',items:['Buyer challenges and qualification questions','Product value proposition and differentiators','Objection handling and supporting proof points']},{title:'Turn strategic insight into compelling thought leadership.',copy:'Use audience intelligence, market research and approved positioning to develop original perspectives that educate buyers, build credibility and reinforce the brand’s point of view.',asset:'Thought leadership ebook',items:['Audience-relevant thesis and editorial narrative','Research-backed insights and practical takeaways','Brand-aligned messaging and validated supporting evidence']},{title:'Turn launch strategy into coordinated execution.',copy:'Use common objectives and context to organize readiness across product, marketing and commercial teams.',asset:'Launch readiness plan',items:['Audience, positioning and launch priorities','Deliverables, dependencies and responsible teams','Readiness criteria and feedback checkpoints']}];const buttons=[...document.querySelectorAll('.gtm-workflow')];function select(i){const x=examples[i];buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));document.querySelector('#out-title').textContent=x.title;document.querySelector('#out-copy').textContent=x.copy;document.querySelector('#asset-title').textContent=x.asset;const list=document.querySelector('#asset-list');list.replaceChildren(...x.items.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));drawBranches(i)}buttons.forEach((b,i)=>b.addEventListener('click',()=>select(i)));function drawBranches(i=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true')){const svg=document.querySelector('.gtm-branch'),r=svg.getBoundingClientRect();if(!r.width||!r.height)return;const ctx=document.querySelector('.gtm-context').getBoundingClientRect(),y=ctx.top+ctx.height/2-r.top,ys=buttons.map(b=>{const t=b.getBoundingClientRect();return t.top+t.height/2-r.top}),x=(buttons[0].getBoundingClientRect().left-r.left)*.5;svg.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);if(opticalDiamond && matchMedia('(max-width: 760px)').matches){document.querySelector('#branch-path').setAttribute('d','');document.querySelector('#active-path').setAttribute('d','');return;}const branchEnd=buttons[0].getBoundingClientRect().left-r.left;
const branchRoute=v=>roundedRoute([
  [0,y],
  [x,y],
  [x,v],
  [branchEnd,v]
],6);

document.querySelector('#branch-path').setAttribute('d',
  ys.map(branchRoute).join('')
);

document.querySelector('#active-path').setAttribute('d',
  branchRoute(ys[Math.max(i,0)])
);const dot=document.querySelector('#branch-dot');dot.setAttribute('cx',x);dot.setAttribute('cy',y)};new ResizeObserver(()=>drawBranches()).observe(document.querySelector('.gtm-architecture'));drawBranches();

const feedbackExamples=[
['Buyer objections, win/loss insights and changes in the competitive landscape.','Human review informs updated differentiation, evidence and research priorities in the shared foundation.'],
['Seller feedback, recurring buyer questions and resource adoption.','Refine approved messaging, objection handling and enablement priorities.'],
['Audience engagement, qualitative feedback and content performance.','Refine editorial priorities, audience understanding and the evidence behind the point of view.'],
['Readiness gaps, stakeholder feedback and early market response.','Reassess launch priorities, dependencies and the shared positioning for the next iteration.']
];
const cycle=document.querySelector('.gtm-cycle'), circuit=document.querySelector('.gtm-circuit'), system=document.querySelector('.gtm-system');
// Use real SVG signal paths in the vertical mobile layout, not text arrows.
const mobileLinks = [
  ['.gtm-direction', '.gtm-context'],
  ['.gtm-context', '.gtm-workflows']
].map(([from, to]) => {
  const base = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  const motion = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  base.setAttribute('class', 'gtm-circuit-base gtm-mobile-link');
  base.setAttribute('marker-end', 'url(#return-arrow)');
  motion.setAttribute('class', 'gtm-path-motion gtm-mobile-link');
  circuit.append(base, motion);
  return { from, to, base, motion };
});
function drawMobileLinks(r) {
  const mobile = matchMedia('(max-width: 760px)').matches;
  mobileLinks.forEach(({from, to, base, motion}) => {
    let path = '';
    if (mobile) {
      const a = cycle.querySelector(from).getBoundingClientRect();
      const b = cycle.querySelector(to).getBoundingClientRect();
      const x = b.left + b.width / 2 - r.left;
      const startY = a.bottom - r.top + 2;
      const endY = b.top - r.top - 3;
      path = `M${x} ${startY}V${endY}`;
    }
    base.setAttribute('d', path);
    motion.setAttribute('d', path);
  });
}

function drawReturn(){
 const r=cycle.getBoundingClientRect(), d=document.querySelector('.gtm-direction').getBoundingClientRect(), f=document.querySelector('.gtm-feedback').getBoundingClientRect(), a=document.querySelector('.gtm-deliverable').getBoundingClientRect();
 const dx=d.left-r.left, fy=f.top+f.height/2-r.top, dy=d.top+d.height/2-r.top, gutter=Math.max(5,dx*.32), fx=f.left-r.left;
 const ret=roundedRoute([
  [fx,fy],
  [gutter,fy],
  [gutter,dy],
  [dx-2,dy]
],6);
 const ax=a.left+a.width/2-r.left, ay=a.bottom-r.top, ft=f.top-r.top;
 // Route reviewed execution back into the market-feedback stage through a visible transfer lane.
 const target=f.left+f.width*.25-r.left;
 const end=ft-2, mid=(ay+end)/2, bend=Math.min(12,(end-ay)/4);
 const isNarrow=matchMedia('(max-width: 760px)').matches;
 const sig=isNarrow || Math.abs(ax-target)<2*bend ? `M${ax} ${ay}V${end}` : (()=>{
   const dir=Math.sign(target-ax);
   return `M${ax} ${ay}V${mid-bend}Q${ax} ${mid} ${ax+dir*bend} ${mid}H${target-dir*bend}Q${target} ${mid} ${target} ${mid+bend}V${end}`;
 })();
 circuit.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`);
 drawMobileLinks(r);

  
  if(opticalDiamond && isNarrow){
   // Preserve the simplified vertical routing on mobile.
   const w=cycle.querySelector('.gtm-workflows').getBoundingClientRect();
   const out=cycle.querySelector('.gtm-result').getBoundingClientRect();
   const wx=w.left+w.width/2-r.left;
   const ox=out.left+out.width/2-r.left;
   const start=w.bottom-r.top+2;
   const end=out.top-r.top-3;
   const elbow=(start+end)/2;
   const execution=Math.abs(wx-ox)<2?`M${wx} ${start}V${end}`:`M${wx} ${start}V${elbow}H${ox}V${end}`;
   const loop=roundedRoute([
  [fx,fy],
  [gutter,fy],
  [gutter,dy],
  [dx-3,dy]
],6);
   const signal=sig;
   document.getElementById('execution-branches').setAttribute('d','');
   for(const [ids,path] of [[['return-base','return-motion'],loop],[['signal-base','signal-motion'],signal],[['execution-base','execution-motion'],execution]]){
      for(const id of ids)document.getElementById(id).setAttribute('d',path);
   }
   return;
 }


  
 for(const id of ['return-base','return-motion'])document.getElementById(id).setAttribute('d',ret);
 for(const id of ['signal-base','signal-motion'])document.getElementById(id).setAttribute('d',sig);
 // The workflow exits converge on a shared execution route, with the selected branch emphasized.
 const selected=Math.max(0,buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true'));
 const boxes=buttons.map(b=>b.getBoundingClientRect());
 const ys=boxes.map(b=>b.top+b.height/2-r.top);
 const xs=boxes.map(b=>b.right-r.left);
 const mobile=matchMedia('(max-width: 760px)').matches;
 const result=document.querySelector('.gtm-result').getBoundingClientRect();
 const trunk=Math.max(...xs)+16;
 const endX=mobile?result.left+result.width/2-r.left:ax;
 const endY=(mobile?result.top:a.top)-r.top-2;
 const turnY=result.top-r.top-22;
const executionRoute=i=>roundedRoute([
  [xs[i],ys[i]],
  [trunk,ys[i]],
  [trunk,turnY],
  [endX,turnY],
  [endX,endY]
],6);

document.getElementById('execution-branches').setAttribute('d',
  boxes.map((b,i)=>executionRoute(i)).join('')
);

let active=executionRoute(selected);
 if(mobile){
   const left=Math.min(...boxes.map(b=>b.left-r.left)), right=Math.max(...xs);
   const rails=[left-7,right+7];
   const exits=boxes.map((b,i)=>i%2===0?b.left-r.left:b.right-r.left);
   const route=i=>`M${exits[i]} ${ys[i]}H${rails[i%2]}V${turnY}H${endX}V${endY}`;
   document.getElementById('execution-branches').setAttribute('d',boxes.map((b,i)=>route(i)).join(''));
   active=route(selected);
 }
 for(const id of ['execution-base','execution-motion'])document.getElementById(id).setAttribute('d',active);

}
function addMotion(svg, path){const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('class','gtm-path-motion');p.setAttribute('d',path.getAttribute('d'));svg.append(p);return p;}
const branchMotion=addMotion(document.querySelector('.gtm-branch'),document.querySelector('#active-path'));
const arrowSvg=document.querySelector('.gtm-arrow');
const arrowPath=arrowSvg.querySelector('path');
const arrowMotion=addMotion(arrowSvg,arrowPath);

function drawForwardArrow(){
  const width=arrowSvg.getBoundingClientRect().width;
  if(!width)return;

  arrowSvg.setAttribute('viewBox',`0 0 ${width} 28`);

const end=width-3;
const path=`M0 14H${end}`;

arrowPath.setAttribute('d',
  `${path}M${end-6} 8L${end} 14L${end-6} 20`
);

arrowMotion.setAttribute('d',path);
}

new ResizeObserver(drawForwardArrow).observe(arrowSvg);
drawForwardArrow();
const syncMotion=()=>branchMotion.setAttribute('d',document.querySelector('#active-path').getAttribute('d'));
new MutationObserver(syncMotion).observe(document.querySelector('#active-path'),{attributes:true,attributeFilter:['d']});
new ResizeObserver(drawReturn).observe(cycle);new ResizeObserver(drawReturn).observe(document.querySelector('.gtm-deliverable'));
buttons.forEach((b,i)=>b.addEventListener('click',()=>{document.getElementById('feedback-signal').textContent=feedbackExamples[i][0];document.getElementById('feedback-next').textContent=feedbackExamples[i][1];drawReturn();requestAnimationFrame(drawReturn);}));
// Loop while visible; pause/resume without resetting the selected workflow or phase.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let userPaused=reducedMotion.matches, inView=true;
system.classList.add('gtm-motion-active');
function syncSystemMotion(){
 const paused=userPaused || !inView || document.hidden;
 system.classList.toggle('gtm-motion-paused',paused);
 system.classList.toggle('gtm-motion-reduced',reducedMotion.matches && userPaused);
}
reducedMotion.addEventListener('change',e=>{userPaused=e.matches;syncSystemMotion();});
document.addEventListener('visibilitychange',syncSystemMotion);
if('IntersectionObserver' in window){
 new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;syncSystemMotion();},{threshold:0}).observe(system);
}
syncSystemMotion();
drawReturn();syncMotion();document.fonts?.ready.then(()=>{drawBranches();drawReturn();syncMotion()});

})();

