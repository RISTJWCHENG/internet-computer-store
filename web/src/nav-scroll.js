// Hide the public navigation on deliberate downward scrolling; reveal it on return.
export function initNavigationScroll(){
 const nav=document.querySelector('#mast .navrow');
 if(!nav)return;
 let lastY=Math.max(0,window.scrollY),direction=0,travel=0,frame=0;
 const show=()=>{document.body.classList.remove('catalog-nav-hidden');nav.removeAttribute('aria-hidden');nav.inert=false;};
 const hide=()=>{document.body.classList.add('catalog-nav-hidden');nav.setAttribute('aria-hidden','true');nav.inert=true;};
 const update=()=>{
  frame=0;
  const maxY=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
  const y=Math.max(0,Math.min(window.scrollY,maxY));
  const delta=y-lastY;lastY=y;
  if(document.body.classList.contains('admin-mode')||y<=72||nav.querySelector(':focus-visible')){show();direction=0;travel=0;return;}
  if(Math.abs(delta)<2)return;
  const next=delta>0?1:-1;
  if(next!==direction){direction=next;travel=0;}
  travel+=Math.abs(delta);
  if(next===1&&travel>=16)hide();else if(next===-1&&travel>=8)show();
 };
 window.addEventListener('scroll',()=>{if(!frame)frame=requestAnimationFrame(update);},{passive:true});
 window.addEventListener('hashchange',()=>{show();direction=0;travel=0;lastY=Math.max(0,window.scrollY);});
 window.addEventListener('resize',()=>{show();direction=0;travel=0;lastY=Math.max(0,window.scrollY);});
 document.addEventListener('keydown',event=>{if(event.key==='Tab')show();});
 nav.addEventListener('focusin',show);
}
