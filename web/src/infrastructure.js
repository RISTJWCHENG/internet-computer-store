import {RESOURCE_GROUPS,RESOURCE_TYPES,filterResources,selectResources,resourceUrl} from './resource-model.js';
import {esc,projectCard} from './project-card.js';
const icon=(name,size=20)=>`<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${{
 link:'<path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
 arrow:'<path d="M7 17 17 7M7 7h10v10"/>',
 network:'<rect x="8" y="3" width="8" height="6" rx="1.5"/><rect x="3" y="15" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M12 9v3M6.5 15v-3h11v3"/>',
}[name]||''}</svg>`;
export const infrastructureTitle='Explore the Internet Computer Infrastructure';
const relationshipLabels={protocol:'Protocol service',dfinity:'DFINITY related',ecosystem:'Ecosystem resource',unverified:'Curated link'};
export function resourceDetails(p){
 if(!p.cats.includes('Infrastructure'))return '';
 const type=RESOURCE_TYPES.find(t=>t.id===p.resourceType)||RESOURCE_TYPES.at(-1);
 const evidence=resourceUrl(p.evidenceUrl);
 return `<div><dt>Resource type</dt><dd>${esc(type.label)}</dd></div>
 <div><dt>Relationship to ICP</dt><dd>${esc(relationshipLabels[p.relationship]||relationshipLabels.unverified)}
 ${evidence?`<a href="${esc(evidence)}" target="_blank" rel="noopener noreferrer nofollow">Source ${icon('arrow',13)}</a>`:''}</dd></div>`;
}
function results(shown,state,hasResources,searching=false){
 if(state==='loading')return `<div class="infra-state" role="status"><span class="infra-state-icon">${icon('network',28)}</span><h2>Loading resources</h2><p>Getting the latest links from the directory…</p></div>`;
 if(state==='error')return `<div class="infra-state" role="alert"><span class="infra-state-icon">${icon('link',28)}</span><h2>Resources could not be loaded</h2><p>Please try again in a moment.</p><button class="infra-secondary" type="button" data-infra-retry>Try again</button></div>`;
 if(shown.length)return `<div class="grid" role="region" aria-label="Infrastructure resources">${shown.map(projectCard).join('')}</div>`;
 if(hasResources&&!searching)return `<div class="infra-state"><span class="infra-state-icon">${icon('network',28)}</span><h2>No resources in this category yet</h2><button class="infra-secondary" type="button" data-infra-reset>View all resources</button></div>`;
 if(hasResources)return `<div class="infra-state"><span class="infra-state-icon">${icon('search',28)}</span><h2>No resources found</h2><p>Try a different name, keyword, or website.</p><button class="infra-secondary" type="button" data-infra-clear>Clear search</button></div>`;
 return `<div class="infra-state infra-directory-empty"><span class="infra-state-icon">${icon('network',30)}</span><span class="infra-empty-eyebrow">A DIRECTORY BUILT WITH CARE</span><h2>Good resources deserve a place here.</h2><p>Official websites, network dashboards, and essential tools will appear here as they are published.</p><span class="infra-empty-note">Selected by the site administrator. Open directly from each resource card.</span></div>`;
}
const countLabel=n=>n+' resource'+(n===1?'':'s');

export function renderInfrastructure(records,state='ready'){
 const shown=filterResources(records);
 return `<div class="page catalog-explore-sections infra-page" id="infrastructure-directory">
  <section>
   <h2>${infrastructureTitle}</h2>
   <p class="mute infra-description">Essential links to the Internet Computer's network, tools, and services.</p>
   <div class="infra-toolbar">
    <label class="sbar infra-search">${icon('search',16)}
     <input type="search" id="infra-search" aria-label="Search infrastructure resources" placeholder="Search resources…" autocomplete="off" ${state!=='ready'?'disabled':''}>
    </label>
    <div class="chips infra-groups" role="group" aria-label="Resource categories">
     ${RESOURCE_GROUPS.map(({id,label})=>`<button type="button" class="btn${id==='all'?' on':''}" data-infra-group="${id}" aria-pressed="${id==='all'}" ${state!=='ready'?'disabled':''}>${esc(label)}</button>`).join('')}
    </div>
   </div>
  </section>
  <section class="catalog-section">
   <div class="catalog-section-heading">
    <h2>Resource Directory</h2>
    <span class="mute" id="infra-count" role="status">${state==='ready'?countLabel(shown.length):'—'}</span>
   </div>
   <div id="infra-results" aria-busy="${state==='loading'}">${results(shown,state,shown.length>0)}</div>
  </section>
 </div>`;
}

export function mountInfrastructure(root,records,state='ready'){
 if(!root)return;
 root.addEventListener('error',event=>{if(event.target?.classList?.contains('catalog-project-logo'))event.target.remove();},true);
 const input=root.querySelector('#infra-search'),target=root.querySelector('#infra-results'),count=root.querySelector('#infra-count');
 const hasResources=selectResources(records).length>0;
 const buttons=root.querySelectorAll('[data-infra-group]');
 let group='all';
 const update=()=>{
  const shown=filterResources(records,input.value,group);
  target.innerHTML=results(shown,state,hasResources,Boolean(input.value.trim()));
  count.textContent=countLabel(shown.length);
 };
 const selectGroup=id=>{
  group=id;
  for(const button of buttons){
   const active=button.dataset.infraGroup===group;
   button.classList.toggle('on',active);
   button.setAttribute('aria-pressed',String(active));
  }
  update();
 };
 input.addEventListener('input',update);
 root.addEventListener('click',event=>{
  const button=event.target.closest('[data-infra-group]');
  if(button&&!button.disabled)selectGroup(button.dataset.infraGroup);
  if(event.target.closest('[data-infra-reset]')){input.value='';selectGroup('all');buttons[0].focus();}
  if(event.target.closest('[data-infra-clear]')){input.value='';update();input.focus();}
  if(event.target.closest('[data-infra-retry]'))window.location.reload();
 });
}
