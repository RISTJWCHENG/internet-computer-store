import {currentPrincipal} from './auth.js';
import {favoritesSnapshot,refreshDashboardFavorites} from './favorites.js';
import {esc,logo,safe} from './project-card.js';
import {launchShortcut,closeViewer} from './mobile-launch.js';

const columns=4;
const storageKey=owner=>'store:home-slots:v1:'+owner;
const isHome=()=>location.hash==='#/explore';
// A stable page size keeps saved positions independent of screen rotation.
const capacity=columns*6;
const maxSlot=capacity*301-1;
const pageOf=n=>Math.floor(n/capacity);
const localSlot=n=>n%capacity;
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));

// Page zero is the permanent home. Drop empty secondary pages, retaining
// the exact row and column of every remaining shortcut.
function compact(slots,current){
 const pages=[...new Set([0,...Array.from(slots.values(),pageOf)])].sort((a,b)=>a-b);
 const index=new Map(pages.map((page,i)=>[page,i]));
 for(const [key,n] of slots)slots.set(key,index.get(pageOf(n))*capacity+localSlot(n));
 return index.get(current)??pages.filter(page=>page<current).length-1;
}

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
 n=localSlot(n);
 node.style.gridColumn=String(n%columns+1);
 node.style.gridRow=String(Math.floor(n/columns)+1);
}

export function createMobileHome({app,find,active,route}){
 let ready=false,owner='',slots=new Map(),detach=()=>{};
 let pointerActive=false,pendingCatalog=false,current=0;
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
  const nextOwner=entry&&ready?currentPrincipal():'';
  if(!nextOwner||nextOwner!==owner)closeViewer();
  if(nextOwner!==owner)current=0;
  owner=nextOwner;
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
  current=compact(slots,current);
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
    <div class="home-pages" role="group" aria-label="Home pages" hidden></div>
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
  const dots=surface.querySelector('.home-pages');
  const ghost=document.createElement('div');
  ghost.className='home-target';
  ghost.hidden=true;
  grid.append(ghost);
  const status=surface.querySelector('.home-announcement');
  let drag=null,blockClick=false,frame=0;
  const lastPage=()=>pageOf(Math.max(0,...slots.values()));
  function show(page,direction=0){
   current=page;
   for(const node of icons){
    if(node===drag?.node&&drag.held)continue;
    const slot=slots.get(node.dataset.app);
    node.hidden=pageOf(slot)!==current;
    cell(node,slot);
    if(!node.hidden&&direction&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     node.animate([{translate:direction*surface.clientWidth+'px 0'},{translate:'0 0'}],{duration:210,easing:'ease-out'});
    }
   }
   const count=Math.max(current,lastPage())+1;
   dots.hidden=count===1;
   dots.replaceChildren();
   if(count>1){
    const first=clamp(current-3,0,Math.max(0,count-7));
    for(let i=first;i<Math.min(count,first+7);i++){
     const button=document.createElement('button');
     button.type='button';
     button.setAttribute('aria-label',`Page ${i+1} of ${count}`);
     if(i===current)button.setAttribute('aria-current','page');
     button.onclick=()=>{if(!drag&&i!==current)turn(i)};
     dots.append(button);
    }
   }
  }
  function turn(page){
   const direction=Math.sign(page-current);
   if(!direction)return;
   surface.scrollTop=0;
   show(page,direction);
  }
  show(current);
  function move(node,to){
   if(owner!==currentPrincipal()||to<0||to>maxSlot)return;
   const from=slots.get(node.dataset.app);
   const occupied=icons.find(other=>slots.get(other.dataset.app)===to);
   if(occupied)slots.set(occupied.dataset.app,from);
   slots.set(node.dataset.app,to);
   current=compact(slots,pageOf(to));
   try{localStorage.setItem(storageKey(owner),JSON.stringify(Object.fromEntries(slots)))}
   catch{status.textContent='Position updated for this visit only.'}
  }
  function position(){
   if(!drag?.held)return;
   const {node,x,y,dx,dy}=drag;
   const bounds=grid.getBoundingClientRect();
   const w=bounds.width/columns,h=bounds.height/(capacity/columns);
   const cx=clamp(x-dx-bounds.left,0,bounds.width-1);
   const cy=clamp(y-dy-bounds.top,0,bounds.height-1);
   const col=Math.floor(cx/w),row=clamp(Math.floor(cy/h),0,capacity/columns-1);
   drag.to=current*capacity+row*columns+col;
   cell(ghost,drag.to);
   const from=localSlot(slots.get(node.dataset.app));
   const tx=cx-(from%columns+.5)*w,ty=cy-(Math.floor(from/columns)+.5)*h;
   node.style.transform=`translate3d(${tx}px,${ty}px,0) scale(1.09)`;
  }
  // Arm once per edge entry. Resting at the edge cannot create repeated pages.
  function checkEdge(){
   const side=drag.x<=28?-1:drag.x>=surface.clientWidth-28?1:0;
   if(drag.edge===side)return;
   clearTimeout(drag.edgeTimer);
   drag.edge=side;
   if(!side)return;
   const dest=current+side;
   if(dest<0||dest>lastPage()+1||dest>pageOf(maxSlot))return;
   drag.edgeTimer=setTimeout(()=>{
    turn(dest);
    position();
   },480);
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
   const {node,held,timer,edgeTimer,to,origin,x,y,x0,y0}=drag;
   clearTimeout(timer);
   clearTimeout(edgeTimer);
   cancelAnimationFrame(frame);
   drag=null;
   pointerActive=false;
   if(held){
    if(commit)move(node,to);
    else current=origin;
    node.style.removeProperty('transform');
    node.classList.remove('moving');
    surface.classList.remove('arranging');
    ghost.hidden=true;
    ghost.removeAttribute('style');
    show(current);
   }else if(commit&&Math.abs(x-x0)>45&&Math.abs(x-x0)>Math.abs(y-y0)*1.3){
    turn(clamp(current+Math.sign(x0-x),0,lastPage()));
   }
   if(pendingCatalog){
    pendingCatalog=false;
    requestAnimationFrame(refresh);
   }
  }
  surface.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||drag||e.target.closest('.home-pages'))return;
   const node=e.target.closest('.home-icon');
   blockClick=false;
   pointerActive=true;
   const x=e.clientX,y=e.clientY;
   (node||surface).setPointerCapture(e.pointerId);
   drag={node,id:e.pointerId,x,y,x0:x,y0:y,top:surface.scrollTop,origin:current,edge:0};
   if(!node)return;
   const rect=node.getBoundingClientRect();
   drag.dx=x-rect.left-rect.width/2;
   drag.dy=y-rect.top-rect.height/2;
   drag.timer=setTimeout(()=>{
    blockClick=true;
    drag.held=true;
    node.classList.add('moving');
    surface.classList.add('arranging');
    ghost.hidden=false;
    position();scrollEdge();
   },420);
  });
  surface.addEventListener('pointermove',e=>{
   if(!drag||e.pointerId!==drag.id)return;
   drag.x=e.clientX;drag.y=e.clientY;
   if(drag.held){position();checkEdge();return}
   if(Math.hypot(drag.x-drag.x0,drag.y-drag.y0)>9){
    clearTimeout(drag.timer);
    blockClick=true;
   }
   if(blockClick&&drag.node&&Math.abs(drag.y-drag.y0)>Math.abs(drag.x-drag.x0))surface.scrollTop=drag.top+drag.y0-drag.y;
  });
  surface.addEventListener('pointerup',e=>{
   if(drag?.id!==e.pointerId)return;
   drag.x=e.clientX;drag.y=e.clientY;
   if(drag.held)position();
   finish(true);
  });
  for(const event of ['pointercancel','lostpointercapture'])surface.addEventListener(event,e=>{
   if(drag?.id===e.pointerId)finish(false);
  });
  grid.addEventListener('click',e=>{
   if(blockClick&&e.detail!==0){e.preventDefault();return}
   launchShortcut(e);
  });
  grid.addEventListener('contextmenu',e=>{if(e.target.closest('.home-icon'))e.preventDefault()});
  grid.addEventListener('keydown',e=>{
   if(e.key==='Escape')finish(false);
   const node=e.target.closest('.home-icon');
   const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[e.key];
   if(!node||!e.altKey||!delta||drag)return;
   e.preventDefault();
   move(node,slots.get(node.dataset.app)+delta);
   show(current);
   node.scrollIntoView({block:'nearest'});
  });
  const cancel=()=>finish(false);
  window.addEventListener('blur',cancel);
  detach=()=>{cancel();window.removeEventListener('blur',cancel)};
 }
 return {prepare,markup,mount,deferCatalog};
}
