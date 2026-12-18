import {createMobileHome} from './mobile-home.js';
import {isResource} from './resource-model.js';
import {esc,logo,safe,likeButton,ratingStar,projectCard} from './project-card.js';
import {currentPrincipal} from './auth.js';
import {favoritesSnapshot,refreshDashboardFavorites} from './favorites.js';
import {readAppVotes} from './icp-client.js';

const paths={
 explore:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M16 8l-2.5 5.5L8 16l2.5-5.5Z',
 apps:'M4 3h4q1 0 1 1v4q0 1-1 1H4q-1 0-1-1V4q0-1 1-1ZM16 3h4q1 0 1 1v4q0 1-1 1h-4q-1 0-1-1V4q0-1 1-1ZM4 15h4q1 0 1 1v4q0 1-1 1H4q-1 0-1-1v-4q0-1 1-1ZM16 15h4q1 0 1 1v4q0 1-1 1h-4q-1 0-1-1v-4q0-1 1-1Z',
 globe:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3c-5 5-5 13 0 18 5-5 5-13 0-18Z',
 saved:'M5 5q0-2 2-2h10q2 0 2 2v16l-7-4-7 4Z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 sliders:'M3 6h4m4 0h10M3 12h11m4 0h3M3 18h6m4 0h8M9 4v4m7 2v4m-5 2v4',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.5',
 out:'M6 18 18 6M7 6h11v11',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',
 next:'M4 12h16m-6-6 6 6-6 6',close:'M6 6l12 12M18 6 6 18',check:'m5 12 4 4L19 6',
 wallet:'M20 9V7H5a2 2 0 0 1 0-4h13v4M3 5v13q0 2 2 2h15V9M21 11h-5a2.5 2.5 0 0 0 0 5h5ZM16 13.5h.2',
 social:'M3 4h12v9H8l-5 4ZM10 16v2h7l4 3V9h-3',
 game:'M8 5h8c3 0 4 3 5 9s-1 7-5 2H8c-4 5-6 4-5-2s2-9 5-9ZM6 11h5m-2.5-2.5v5M15 12h.2M18 10h.2',
 server:'M3 10 8 4h8l5 6v2H3ZM5 16h14M7 20h10',
 photo:'M3 4h18v16H3ZM3 17l6-6 4 4 3-3 5 5M16 8h.1',
 users:'M14 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21a8 7 0 0 1 16 0M17 5a4 4 0 0 1 0 7m2 3q3 1 3 5',
 other:'M12 3l4 7H8ZM3 14h7v7H3ZM21 17.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
 heart:'M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6Z',
 alpha:'M5 3v18m-3-3 3 3 3-3M12 11l3-8 3 8M13 8h4m-5 6h7l-7 7h7',
 spark:'m10 5 2 6 6 2-6 2-2 6-2-6-6-2 6-2ZM19 2v6m-3-3h6'
};
const icon=(name,size=18)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`;
const categories=[
 ['DeFi','Finance','DeFi & Wallets','wallet'],['Social','Social','Connect & Share','social'],
 ['Games','Gaming','Play & Discover','game'],['Infrastructure','Infrastructure','Build on ICP','server'],
 ['NFT','NFTs','Digital collectibles','photo'],['DAO','DAOs','Community governance','users'],
 ['Productivity','Productivity','Tools & utilities','apps'],['Other','Other','More experiences','other']
];
const sorts=[['featured','Featured','spark'],['updated','Recently added','clock'],['likes','Most liked','heart'],['alpha','Name A–Z','alpha']];
const tabs=[['explore','Explore','explore'],['apps','Apps','apps'],['websites','Websites','globe'],['saved','Saved','saved'],['search','Search','search']];
const label=id=>categories.find(c=>c[0]===id)?.[1]||id;
const href=(view,cat='',sort='',term='')=>'#/explore?view='+view+(cat?'&category='+encodeURIComponent(cat):'')+(sort?'&sort='+sort:'')+(term?'&q='+encodeURIComponent(term):'');
const rings=`<svg class="ms-orbit" viewBox="0 0 100 110" aria-hidden="true" fill="none">${Array.from({length:11},(_,i)=>`<ellipse cx="50" cy="55" rx="31" ry="46" transform="rotate(${i*8-40} 50 55)" stroke="#b3cffb" stroke-opacity=".55" stroke-width=".7"/>`).join('')}<path stroke="white" stroke-width="4" d="M50 55C37 37 15 30 15 55S37 73 50 55 85 30 85 55 63 73 50 55Z"/></svg>`;
const tiles=full=>categories.slice(0,full?8:4).map(([id,name,hint,glyph],i)=>{
 const body=`<span>${icon(glyph,21)}${icon('out',12)}</span><strong>${name}</strong>${full?`<small>${hint}</small>`:''}`;
 const cls=`class="ms-tile tone-${i}"`;
 return full?`<button ${cls} type="button" data-category="${id}">${body}</button>`:`<a ${cls} href="${id==='Infrastructure'?'#/explore?cat=Infrastructure':href('apps',id)}">${body}</a>`;
}).join('');
const sectionHead=(name,view,hint='')=>`<div class="ms-head"><h2>${name}</h2><a href="${href(view)}">See all ${icon('right',13)}</a></div>${hint?`<p class="ms-hint">${hint}</p>`:''}`;
const social=p=>`<div class="catalog-card-social"><a aria-label="View details" href="#/app/${p.slug}">${icon('info',15)}</a>${likeButton}</div><span class="catalog-like-feedback" role="status"></span>`;
const launch=(p,content)=>safe(p.play||p.url)?`<a class="ms-launch" href="${esc(p.play||p.url)}" target="_blank" rel="noopener noreferrer nofollow" aria-label="Open ${esc(p.name)}">${content}</a>`:'';
const identity=(p,size)=>`<a class="ms-identity" title="${esc(p.name)}" href="#/app/${p.slug}">${logo(p,size)}<div><h3>${esc(p.name)}</h3><small>${esc(p.cats[0]||'App')}</small></div></a>`;
const editorials=[
 ['icpswap-com','Explore DeFi','A new way<br>to trade.',0],
 ['oc-app','Stay connected','Connect without<br>limits.',1],
 ['nfid-one','Your wallet','Your keys.<br>Your control.',3],
 ['app-sonic-ooo','Explore DeFi','Discover<br>open finance.',2]
];
function spotlight([p,tag,headline,tone]){
 return `<article class="card ms-story tone-${tone}" data-project-id="${p.slug}"><small>${tag}</small>
 <div class="ms-copy"><strong>${headline}</strong>${rings}</div>
 <div class="ms-story-app">${identity(p,40)}${launch(p,'Open '+icon('out',12))}</div>${social(p)}</article>`;
}

export function createMobileStore({app,siteName,brandMark,find,section,state,route}){
 const screen=matchMedia('(max-width: 700px)');
 const active=()=>screen.matches&&!document.body.classList.contains('admin-mode');
 const desktop=createMobileHome({app,find,route,active});
 const brand=`${brandMark()}<span>${esc(siteName)}</span>`;
 const header=document.querySelector('body>header .wrap');
 header.insertAdjacentHTML('afterbegin',`<a class="ms-brand" href="#/explore?view=explore">${brand}</a>`);
 const tools=document.createElement('div');
 tools.className='ms-shell';
 tools.innerHTML=`<form class="ms-search" role="search">${icon('search',16)}<input type="search" enterkeyhint="search" aria-label="Search apps" placeholder="Find your next favorite app" maxlength="150" autocomplete="off"><button type="button" aria-label="Discover filters" data-discover>${icon('sliders')}</button></form>
 <nav class="ms-tabs" aria-label="Mobile navigation">${tabs.map(([id,text,glyph])=>`<a href="${href(id)}" data-tab="${id}">${icon(glyph,20)}${text}</a>`).join('')}</nav>
 <button class="ms-edge" type="button" aria-label="Open Discover" data-discover>${icon('left',14)}${icon('sliders',16)}<i></i></button>`;
 app.before(tools);
 const panel=document.createElement('dialog');
 panel.className='ms-panel';
 panel.setAttribute('aria-labelledby','ms-title');
 panel.innerHTML=`<div class="ms-scroll"><div class="ms-panel-top">${brandMark()} IC STORE<button type="button" aria-label="Close Discover" data-close>${icon('close',16)}</button></div>
 <h2 id="ms-title">Discover.</h2><p>Find your place in the ecosystem.</p>
 <div class="ms-head"><h3>Categories</h3><button data-clear>Clear all</button></div>
 <div class="ms-tiles">${tiles(true)}</div><h3 class="ms-sort-title">Sort by</h3>
 <div class="ms-sorts">${sorts.map(([id,text,glyph])=>`<button data-sort="${id}">${icon(glyph,16)}${text}${icon('check',16)}</button>`).join('')}</div>
 <div class="ms-links"><a href="#/explore?source=sns">SNS Apps</a><a href="#/explore?cat=Community%20Apps">Community Apps</a><a href="#/submit">Submit App</a><a href="#/about">About this Store</a></div></div>
 <div class="ms-apply"><div><span></span><button data-reset>Reset filters</button></div><button data-apply>Apply filters ${icon('check',16)}</button></div>`;
 document.body.append(panel);
 const input=tools.querySelector('input'),edge=tools.querySelector('.ms-edge');
 let view='',cat='',sort='',draftCat='',draftSort='',previous='',timer,version=0;
 const names={explore:'Explore',apps:'All apps',websites:'Websites',saved:'Saved',search:'Search',featured:'Featured projects',recent:'Newly indexed',spotlight:'Spotlight'};
 const title=()=>view==='home'?'My DApp Home · '+siteName:names[view]+' · '+siteName;
 function go(url){
  if(location.hash!==url)location.hash=url;
  else route();
 }
 function updatePanel(){
  panel.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===draftCat)));
  panel.querySelectorAll('[data-sort]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sort===draftSort)));
  panel.querySelector('.ms-apply span').textContent=label(draftCat)||'All categories';
 }
 function discover(){
  if(panel.open)return;
  draftCat=cat;draftSort=sort;updatePanel();
  panel.showModal();panel.querySelector('.ms-scroll').scrollTop=0;
  edge.classList.add('ms-fold');
  try{localStorage.setItem('store:discover-seen','1')}catch{}
 }
 panel.addEventListener('click',e=>{
  const b=e.target.closest('button');
  if(e.target===panel||e.target.closest('a')||b?.hasAttribute('data-close')){panel.close();return;}
  if(!b)return;
  if(b.dataset.category)draftCat=draftCat===b.dataset.category?'':b.dataset.category;
  if(b.dataset.sort)draftSort=b.dataset.sort;
  if(b.hasAttribute('data-clear'))draftCat='';
  if(b.hasAttribute('data-reset')){draftCat='';draftSort='featured';}
  if(b.hasAttribute('data-apply')){
   panel.close();
   go(href(view==='search'?'search':'apps',draftCat,draftSort,input.value.trim()));
  }else updatePanel();
 });
 document.addEventListener('click',e=>{
  if(!active())return;
  if(e.target.closest('[data-discover]'))discover();
  if(e.target.closest('[data-mobile-login]'))document.querySelector('#auth [data-act="in"]')?.click();
  if(e.target.closest('[data-reload-saved]'))void refreshDashboardFavorites();
  if(e.target.closest('[data-tab="search"]')){
   window.scrollTo(0,0);
   input.focus({preventScroll:true});
  }
  if(e.target.closest('[data-tab]')?.hash===location.hash)window.scrollTo(0,0);
 });
 // A tap on the edge or a leftward pull opens the same accessible dialog.
 let start;
 edge.addEventListener('pointerdown',e=>{start=e.clientX;edge.setPointerCapture(e.pointerId)});
 edge.addEventListener('pointerup',e=>{if(start-e.clientX>22&&!panel.open)discover()});
 function hint(){
  clearTimeout(timer);
  let seen=false;
  try{seen=!!localStorage.getItem('store:discover-seen')}catch{}
  edge.classList.toggle('ms-fold',seen);
  if(!seen)timer=setTimeout(()=>{
   edge.classList.add('ms-fold');
   try{localStorage.setItem('store:discover-seen','1')}catch{}
  },4500);
 }
 function search(){
  if(!active())return;
  const url=href('search',cat,sort,input.value);
  if(view!=='search')go(url);
  else{
   history.replaceState(history.state,'',url);
   previous=url.slice(1);
   renderList();
   window.scrollTo(0,0);
  }
 }
 input.addEventListener('input',search);
 tools.querySelector('form').addEventListener('submit',e=>{e.preventDefault();search();input.blur()});
 const notice=text=>`<p class="ms-note" role="status">${text}</p>`;
 const empty=()=>notice(state().catalogState==='loading'?'Loading apps…':state().catalogState==='error'?'Apps could not be loaded. Please refresh.':'No apps found.');
 const stories=()=>{
  const indexed=new Map(find({}).map(p=>[p.slug,p]));
  return editorials.filter(([id])=>indexed.has(id)).map(([id,...copy])=>[indexed.get(id),...copy]);
 };
 const listing=items=>items.length?`<div class="grid ms-list">${items.map(projectCard).join('')}</div>`:empty();
 const featured=()=>{
  const items=section('featured').slice(0,9);
  return items.length?`<div class="grid ms-list ms-featured">${items.map(projectCard).join('')}</div>`:notice(state().featuredState==='loading'?'Loading featured apps…':'No featured apps available.');
 };
 function home(){
  const recent=section('recent').filter(p=>!isResource(p)).slice(0,10);
  const picks=stories();
  return `<div class="ms-page">
   <div class="ms-hero"><small>Discover the ecosystem</small><h1>A better internet<br>starts here.</h1><p>Explore decentralized apps.</p><a href="${href('apps')}">Browse all apps</a>${rings}</div>
   ${sectionHead('Featured projects','featured','Discover the best of the ecosystem')}
   <div id="ms-featured">${featured()}</div>
   ${sectionHead('Newly indexed','recent','New to the ecosystem')}
   ${recent.length?`<div class="grid ms-list ms-recent">${recent.map(projectCard).join('')}</div>`:empty()}
   <div class="ms-head"><h2>Explore by category</h2><button aria-label="Discover all categories" data-discover>${icon('next')}</button></div>
   <div class="ms-tiles">${tiles(false)}</div>
   ${picks.length?sectionHead('Spotlight','spotlight')+`<div class="grid ms-stories">${picks.map(spotlight).join('')}</div>`:''}
   ${section('viewed').length?'<div class="ms-head"><h2>Recently viewed</h2></div>'+listing(section('viewed').slice(0,3)):''}
  </div>`;
 }
 function content(){
  if(view==='saved'){
   const snapshot=favoritesSnapshot();
   if(!currentPrincipal())return notice('Sign in to see your saved apps.')+'<button class="ms-primary" data-mobile-login>Sign in</button>';
   if(snapshot.state==='error')return notice('Unable to load saved apps.')+'<button class="ms-primary" data-reload-saved>Retry</button>';
   if(snapshot.state!=='ready')return notice('Loading saved apps…');
   if(!snapshot.items.length)return notice('Tap the bookmark on an app to save it here.');
   const bySlug=new Map(find({}).map(p=>['#/app/'+p.slug,p]));
   const saved=snapshot.items.map(item=>bySlug.get(item.href)).filter(Boolean);
   return saved.length?listing(saved):notice(state().catalogState==='loading'?'Loading saved apps…':'Your saved apps are not currently listed.');
  }
  if(view==='spotlight'&&!stories().length)return empty();
  if(view==='spotlight')return `<div class="grid ms-stories all">${stories().map(spotlight).join('')}</div>`;
  if(view==='featured'&&state().featuredState!=='ready')return notice(state().featuredState==='loading'?'Loading featured apps…':'Featured apps are unavailable.');
  if(view==='featured')return listing(section('featured'));
  if(view==='recent')return listing(section('recent').filter(p=>!isResource(p)));
  if(view==='websites')return listing(find({cat:'Websites',sort:'alpha'}));
  const results=find({q:input.value,cat,sort});
  if(sort==='featured'&&!input.value){
   const order=new Map(section('featured').map((p,i)=>[p.slug,i]));
   results.sort((a,b)=>(order.get(a.slug)??Infinity)-(order.get(b.slug)??Infinity));
  }
  if(sort==='likes'&&results.length){
   void byLikes(results,version);
   return notice('Sorting by likes…');
  }
  return listing(results);
 }
 async function byLikes(results,request){
  try{
   const counts=new Map();
   for(let i=0;i<results.length;i+=30){
    if(request!==version)return;
    const batch=await readAppVotes(results.slice(i,i+30).map(p=>p.slug),currentPrincipal());
    batch.forEach(r=>counts.set(r.id,Number(r.up)));
   }
   const out=app.querySelector('#ms-results');
   if(request===version&&out)out.innerHTML=listing(results.sort((a,b)=>(counts.get(b.slug)||0)-(counts.get(a.slug)||0)));
  }catch{
   const out=app.querySelector('#ms-results');
   if(request===version&&out)out.innerHTML=notice('Like counts unavailable. Showing matching apps.')+listing(results);
  }
 }
 function renderList(){
  const out=app.querySelector('#ms-results');
  if(out){version++;out.innerHTML=content();}
 }
 function prepare(seg,q,h){
  version++;
  if(desktop.prepare(h)){
   if(panel.open)panel.close();
   view='home';previous=h;
   return desktop.markup();
  }
  if(!active()){if(panel.open)panel.close();view='';previous='';return null;}
  const old=view,changed=previous!==h;
  const root=seg==='explore'&&!q.cat&&!q.source;
  view=root&&Object.hasOwn(names,q.view)?q.view:root?'explore':seg==='search'?'search':'';
  cat=categories.some(c=>c[0]===q.category)?q.category:'';
  sort=sorts.some(s=>s[0]===q.sort)?q.sort:'featured';
  if(changed){
   if(panel.open)panel.close();
   input.value=q.q||'';
   previous=h;
   if(view==='explore')hint();
   if(view==='search'&&old!=='search')input.focus({preventScroll:true});
  }
  edge.hidden=view!=='explore';
  const tab=['featured','recent','spotlight'].includes(view)?'apps':view||'apps';
  for(const a of tools.querySelectorAll('[data-tab]')){
   if(a.dataset.tab===tab)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
  if(view==='explore')return home();
  if(!view)return null;
  const heading=cat&&['apps','search'].includes(view)?label(cat):names[view];
  return `<div class="ms-page"><div class="ms-head ms-list-title"><h1>${heading}</h1><button data-discover>Discover ${icon('sliders',16)}</button></div><div id="ms-results">${content()}</div></div>`;
 }
 function updateRanking(){
  const block=app.querySelector('#ms-featured');
  if(block){const x=block.firstElementChild?.scrollLeft||0;block.innerHTML=featured();block.firstElementChild.scrollLeft=x;}
  if(view==='featured'||(view==='apps'&&sort==='featured'))renderList();
 }
 function addRating(slug){
  const detail=app.querySelector('.catalog-app-detail');
  if(!detail)return;
  const box=document.createElement('div');
  box.className='card ms-rating';
  box.innerHTML=`<h3 hidden>${esc(detail.querySelector('h1').textContent)}</h3><button type="button" class="catalog-rating" data-rating-id="${esc(slug)}" aria-label="Rate this app">${ratingStar}<span>Loading…</span></button>`;
  detail.firstElementChild.after(box);
 }
 screen.addEventListener('change',route);
 for(const name of ['catalog:auth-changed','catalog:favorites-updated'])window.addEventListener(name,()=>{if(view==='saved')renderList()});
 return {active,prepare,updateRanking,addRating,title,mountHome:desktop.mount,deferCatalog:desktop.deferCatalog};
}
