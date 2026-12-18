/* Native horizontal publication carousels. */
(function(){
      const root=document.getElementById('bs-pub-carousel');
      if(!root)return;
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      root.querySelectorAll('[data-carousel]').forEach(section=>{
        const rail=section.querySelector('.rail');
        const entries=Array.from(rail.querySelectorAll('.publication'));
        const previous=section.querySelector('[data-prev]');
        const next=section.querySelector('[data-next]');
        const selectors=Array.from(section.querySelectorAll('[data-publisher]'));
        const progress=section.querySelector('.rail-progress span');
        const max=()=>Math.max(0,rail.scrollWidth-rail.clientWidth);
        const position=entry=>entry.getBoundingClientRect().left-rail.getBoundingClientRect().left+rail.scrollLeft;
        const setPublisher=key=>selectors.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.publisher===key)));
        let requested=null;
        const update=()=>{
          if(!rail.clientWidth)return;
          previous.disabled=rail.scrollLeft<=3;
          next.disabled=rail.scrollLeft>=max()-3;
          const ratio=rail.scrollWidth?rail.clientWidth/rail.scrollWidth:1;
          progress.style.width=(100*ratio)+'%';
          progress.style.left=(max()>0?(1-ratio)*100*rail.scrollLeft/max():0)+'%';
          if(requested){setPublisher(requested);}
          else {
            const first=entries.reduce((best,item)=>Math.abs(position(item)-rail.scrollLeft)<Math.abs(position(best)-rail.scrollLeft)?item:best,entries[0]);
            const id=next.disabled?entries[entries.length-1].dataset.group:first.dataset.group;
            if(id)setPublisher(id.split(' ')[0]);
          }
        };
        const jump=entry=>rail.scrollTo({left:Math.min(max(),Math.max(0,position(entry)-1)),behavior:reduced?'auto':'smooth'});
        selectors.forEach(button=>button.addEventListener('click',()=>{
          const key=button.dataset.publisher;
          const entry=entries.find(x=>x.dataset.group.split(' ').includes(key));
          if(entry){requested=key;setPublisher(key);jump(entry);}
        }));
        const move=direction=>{
          requested=null;
          const x=rail.scrollLeft;
          const targets=entries.map(position);
          const target=direction>0?targets.find(y=>y>x+8):targets.filter(y=>y<x-8).at(-1);
          rail.scrollTo({left:target==null?(direction>0?max():0):Math.min(max(),Math.max(0,target-1)),behavior:reduced?'auto':'smooth'});
        };
        previous.addEventListener('click',()=>move(-1));
        next.addEventListener('click',()=>move(1));
        rail.addEventListener('scroll',update,{passive:true});
        rail.addEventListener('pointerdown',()=>{requested=null;});
        rail.addEventListener('wheel',()=>{requested=null;},{passive:true});
        if(typeof ResizeObserver !== 'undefined')new ResizeObserver(update).observe(rail);
        window.addEventListener('resize',update,{passive:true});
        root.closest('details')?.addEventListener('toggle',update);
        update();
      });
    })();
