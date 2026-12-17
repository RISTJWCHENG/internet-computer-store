import {currentPrincipal} from './auth.js';
import {favoritesSnapshot,refreshDashboardFavorites} from './favorites.js';
import {esc,logo,safe} from './project-card.js';

const columns=4;
const storageKey=owner=>'store:home-slots:v1:'+owner;
const isHome=()=>location.hash==='#/explore';
const maxSlot=999;

// Slots, not list indices: removing one app must not move any of its neighbors.
function arrange(items,owner){
 let stored={};
 try{stored=JSON.parse(localStorage.getItem(storageKey(owner))||'{}')||{}}catch{}
 const slots=new Map(),used=new Set();
 for(const {href} of items){
  const n=stored[href];
  if(Number.isInteger(n)&&n>=0&&n<=maxSlot&&!used.has(n)){
   slots.set(href,n);
   used.add(n);
  }
 }
 let next=0;
 for(const {href} of items){
  if(slots.has(href))continue;
  while(used.has(next))next++;
  slots.set(href,next++);
 }
 return slots;
}
function cell(node,n){
 node.style.gridColumn=String(n%columns+1);
 node.style.gridRow=String(Math.floor(n/columns)+1);
}

export function createMobileHome({app,find,active,route}){
 let ready=false,owner='',slots=new Map(),detach=()=>{};
 let pointerActive=false,pendingCatalog=false;
 function deferCatalog(){
  if(!pointerActive||!owner||owner!==currentPrincipal()||!isHome())return false;
  pendingCatalog=true;
  return true;
 }
 function prepare(h){
  pendingCatalog=false;
  detach();
  detach=()=>{};
  const entry=active()&&h==='/explore';
  owner=entry&&ready?currentPrincipal():'';
  document.body.classList.toggle('dapp-pending',entry&&!ready&&!owner);
  document.body.classList.toggle('dapp-home',!!owner);
  return entry&&(!ready||!!owner);
 }
 const refresh=()=>{if(active()&&isHome())route()};
 window.addEventListener('catalog:session-ready',()=>{ready=true;refresh()});
 window.addEventListener('catalog:auth-changed',refresh);
 window.addEventListener('catalog:favorites-updated',refresh);
 window.addEventListener('catalog:user-data-deleted',()=>{
  const id=currentPrincipal();
  if(id)try{localStorage.removeItem(storageKey(id))}catch{}
 });
 function markup(){
  if(!owner)return '';
  const snapshot=favoritesSnapshot();
  if(snapshot.state==='error')return '<div class="home-retry" role="status">Saved apps could not be loaded.<button type="button">Retry</button></div>';
  if(snapshot.state!=='ready')return '';
  const projects=new Map(find({}).map(p=>['#/app/'+p.slug,p]));
  const items=[...new Map(snapshot.items.map(item=>[item.href,item])).values()];
  slots=arrange(items,owner);
  const links=items.sort((a,b)=>slots.get(a.href)-slots.get(b.href)).map(item=>{
   const p=projects.get(item.href);
   const name=p?.name||item.name;
   const url=p?.play||p?.url;
   const target=safe(url)?`href="${esc(url)}" target="_blank" rel="noopener noreferrer"`:`href="${esc(item.href)}"`;
   return `<a class="home-icon" data-app="${esc(item.href)}" ${target} draggable="false" aria-label="${esc(name)}" title="${esc(name)}">
    ${logo(p||{name,logoUrl:item.logo,cats:[]},56)}<span class="home-name">${esc(name)}</span>
   </a>`;
  }).join('');
  return `<div class="home-screen" aria-label="My DApp Home" role="region">
    <div class="home-grid">${links}</div>
    <div class="home-announcement" role="status"></div>
   </div>`;
 }
 function mount(){
  const retry=app.querySelector('.home-retry button');
  if(retry)retry.onclick=()=>{retry.disabled=true;void refreshDashboardFavorites()};
  const surface=app.querySelector('.home-screen');
  if(!surface)return;
  const grid=surface.querySelector('.home-grid');
  const icons=[...grid.querySelectorAll('.home-icon')];
  for(const node of icons)cell(node,slots.get(node.dataset.app));
  const ghost=document.createElement('div');
  ghost.className='home-target';
  ghost.hidden=true;
  grid.append(ghost);
  const status=surface.querySelector('.home-announcement');
  let drag=null,blockClick=false,frame=0;
  function move(node,to){
   if(owner!==currentPrincipal()||to<0||to>maxSlot)return;
   const from=slots.get(node.dataset.app);
   if(from===to)return;
   const occupied=icons.find(other=>slots.get(other.dataset.app)===to);
   if(occupied){slots.set(occupied.dataset.app,from);cell(occupied,from)}
   slots.set(node.dataset.app,to);
   cell(node,to);
   try{localStorage.setItem(storageKey(owner),JSON.stringify(Object.fromEntries(slots)))}
   catch{status.textContent='Position updated for this visit only.'}
  }
  function position(){
   if(!drag?.held)return;
   const {node,x,y,dx,dy}=drag;
   const bounds=grid.getBoundingClientRect();
   const w=bounds.width/columns,h=node.offsetHeight;
   const cx=Math.max(0,Math.min(bounds.width-1,x-dx-bounds.left));
   const cy=Math.max(0,y-dy-bounds.top);
   const col=Math.floor(cx/w),row=Math.floor(cy/h);
   drag.to=Math.min(maxSlot,row*columns+col);
   cell(ghost,drag.to);
   const from=slots.get(node.dataset.app);
   const tx=cx-(from%columns+.5)*w,ty=cy-(Math.floor(from/columns)+.5)*h;
   node.style.transform=`translate3d(${tx}px,${ty}px,0) scale(1.09)`;
  }
  function scrollEdge(){
   if(!drag?.held)return;
   const y=drag.y;
   const delta=y<45?-6:y>surface.clientHeight-70?6:0;
   if(delta){surface.scrollTop+=delta;position()}
   frame=requestAnimationFrame(scrollEdge);
  }
  function finish(commit){
   if(!drag)return;
   const {node,held,timer,to}=drag;
   clearTimeout(timer);
   cancelAnimationFrame(frame);
   drag=null;
   pointerActive=false;
   if(held&&commit)move(node,to);
   node.style.removeProperty('transform');
   node.classList.remove('moving');
   surface.classList.remove('arranging');
   ghost.hidden=true;
   ghost.removeAttribute('style');
   if(pendingCatalog){
    pendingCatalog=false;
    requestAnimationFrame(refresh);
   }
  }
  grid.addEventListener('pointerdown',e=>{
   const node=e.target.closest('.home-icon');
   if(!node||!e.isPrimary||e.button!==0||drag)return;
   blockClick=false;
   pointerActive=true;
   const rect=node.getBoundingClientRect();
   const x=e.clientX,y=e.clientY;
   node.setPointerCapture(e.pointerId);
   drag={node,id:e.pointerId,x,y,x0:x,y0:y,top:surface.scrollTop,
    dx:x-rect.left-rect.width/2,dy:y-rect.top-rect.height/2};
   drag.timer=setTimeout(()=>{
    blockClick=true;
    drag.held=true;
    node.classList.add('moving');
    surface.classList.add('arranging');
    ghost.hidden=false;
    position();scrollEdge();
   },420);
  });
  grid.addEventListener('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   drag.x=e.clientX;drag.y=e.clientY;
   if(drag.held){position();return}
   if(Math.hypot(drag.x-drag.x0,drag.y-drag.y0)>9){
    clearTimeout(drag.timer);
    blockClick=true;
   }
   if(blockClick)surface.scrollTop=drag.top+drag.y0-drag.y;
  });
  grid.addEventListener('pointerup',e=>{
   if(drag?.id!==e.pointerId)return;
   if(drag.held){drag.x=e.clientX;drag.y=e.clientY;position()}
   finish(true);
  });
  for(const event of ['pointercancel','lostpointercapture'])grid.addEventListener(event,e=>{
   if(drag?.id===e.pointerId)finish(false);
  });
  grid.addEventListener('click',e=>{if(blockClick&&e.detail!==0)e.preventDefault()});
  grid.addEventListener('contextmenu',e=>{if(e.target.closest('.home-icon'))e.preventDefault()});
  grid.addEventListener('keydown',e=>{
   if(e.key==='Escape')finish(false);
   const node=e.target.closest('.home-icon');
   const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[e.key];
   if(!node||!e.altKey||!delta)return;
   e.preventDefault();
   move(node,slots.get(node.dataset.app)+delta);
   node.scrollIntoView({block:'nearest'});
  });
  const cancel=()=>finish(false);
  window.addEventListener('blur',cancel);
  detach=()=>{cancel();window.removeEventListener('blur',cancel)};
 }
 return {prepare,markup,mount,deferCatalog};
}
