import {isResource,resourceIconUrl,resourceUrl,nextResourceIcon} from './resource-model.js';

export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const safe=u=>{try{return new URL(u).protocol==='https:'}catch(e){return false}};
const actionIcon=path=>`<svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`;
const chevron=actionIcon('M3.5 2 6.5 5 3.5 8');
const arrow=actionIcon('M2.5 7.5 7.5 2.5M3 2.5h4.5V7');
export const ext=(u,t,p)=>u?`<a class="btn ${p?'p':''}" href="${esc(u)}" target="_blank" rel="noopener noreferrer nofollow" aria-label="${t} ↗">${t} ${arrow}</a>`:`<span class="btn off" title="No verified URL">${t}</span>`;
export const logo=(p,s=36)=>{
 const resource=isResource(p);
 const src=resource?resourceIconUrl(p.url):safe(p.logoUrl)?p.logoUrl:'';
 const fallback=resource
  ? '<svg viewBox="0 0 24 24" width="52%" height="52%" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><rect x="8" y="3" width="8" height="6" rx="1.5"/><rect x="2" y="15" width="8" height="6" rx="1.5"/><rect x="14" y="15" width="8" height="6" rx="1.5"/><path d="M12 9v3M6 15v-3h12v3"/></svg>'
  : `<span class="catalog-logo-initial">${esc(p.name.replace('Demo ','')[0])}</span>`;
 return `<div class="logo" style="width:${s}px;height:${s}px" aria-hidden="true">${src?`<img class="catalog-project-logo"${resource?' data-resource-icon':''} src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}${fallback}</div>`;
};
export function handleLogoError({target}){
 if(!target?.classList?.contains('catalog-project-logo'))return;
 const next=target.hasAttribute('data-resource-icon')&&nextResourceIcon(target.getAttribute('src'));
 if(next)target.src=next;
 else target.remove();
}
export const ratingStar='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/></svg>';

export const likeButton=`<button type="button" class="catalog-like" aria-label="Like" title="Like this app" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 5.2c-2-2-5.3-1.9-7.3.2L12 6.4l-.9-1c-2-2.1-5.3-2.2-7.3-.2-2.1 2.1-2 5.4.1 7.5l7.2 7c.5.5 1.3.5 1.8 0l7.2-7c2.1-2.1 2.2-5.4.1-7.5Z"/></svg><span>Like</span></button>`;

export function projectCard(p){
 const slug=esc(p.slug);
 const launch=isResource(p)?resourceUrl(p.url):p.play||p.url;
 const category=esc(p.cats.join(', '))+(p.genre?' · '+esc(p.genre):'');
 return `<article class="card glass catalog-project-card catalog-reference-card" data-project-id="${slug}">
  <div class="catalog-card-header">
   ${logo(p,44)}
   <div class="catalog-card-identity">
    <h3><a href="#/app/${slug}" title="${esc(p.name)}">${esc(p.name)}</a></h3>
    <div class="catalog-card-metadata">
     <span title="${category}">${category}</span><span aria-hidden="true">·</span>
     <button type="button" class="catalog-rating" data-rating-id="${slug}" aria-label="Rate this app">${ratingStar}<span>Loading…</span></button>
    </div>
   </div>
   <div class="catalog-card-social">${likeButton}</div>
  </div>
  <p class="mute catalog-card-description">${esc(p.desc||'Visit the website for details.')}</p>
  <span class="catalog-like-feedback" role="status"></span>
  <div class="catalog-card-actions">
   <a class="catalog-app-details" href="#/app/${slug}">View details ${chevron}</a>
   ${ext(launch,'Launch app',1)}
  </div>
 </article>`;
}
