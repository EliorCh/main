/* Hover explanations for every site that loads this file: <span class="gt" data-tip="..." tabindex="0">. Look: site-theme.css (.gt, .gtip). */
/* ---- term tooltips: hover on desktop, tap on touch ---- */
(function(){
 const tip=document.createElement('div');tip.className='gtip';tip.setAttribute('role','tooltip');tip.hidden=true;tip.dir='rtl';document.body.append(tip);
 let cur=null,at=0;
 const fmt=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/[A-Za-z][A-Za-z0-9 .,'’\-_()\/=+*σ⁻ᶻ]*[A-Za-z0-9)ᶻ]|[A-Za-z]/g,m=>`<bdi dir="ltr">${m}</bdi>`);
 function show(el){if(cur!==el)at=Date.now();cur=el;tip.innerHTML=`<b>${el.textContent}</b> ${fmt(el.dataset.tip)}`;tip.hidden=false;
   const r=el.getBoundingClientRect(),w=Math.min(320,window.innerWidth-24);tip.style.maxWidth=w+'px';
   const tw=tip.offsetWidth,th=tip.offsetHeight;const vw=window.innerWidth,rb=(function(){var m=document.querySelector('.mta-menu'),q=m&&m.getBoundingClientRect();return q&&q.width&&q.left>r.right?Math.min(q.left,vw):vw})();let x=r.left+r.width/2-tw/2;x=Math.max(12,Math.min(x,rb-tw-12));
   let y=r.top-th-8;tip.classList.toggle('below',y<8);if(y<8)y=r.bottom+8;
   tip.style.left=x+'px';tip.style.top=y+'px';}
 function hide(){cur=null;tip.hidden=true;}
 document.addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const g=e.target.closest('.gt');if(g&&g!==cur)show(g);else if(!g&&cur&&!e.target.closest('.gtip'))hide();});
 document.addEventListener('focusin',e=>{const g=e.target.closest('.gt');if(g)show(g);});
 document.addEventListener('focusout',e=>{if(e.target.closest('.gt'))hide();});
 document.addEventListener('click',e=>{const g=e.target.closest('.gt');if(g){if(cur===g&&Date.now()-at>350)hide();else show(g);}else if(!e.target.closest('.gtip'))hide();});
 window.addEventListener('scroll',hide,{passive:true});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide();});
})();
