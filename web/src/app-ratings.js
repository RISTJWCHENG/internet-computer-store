import {currentPrincipal} from './auth.js';
import {readAppRatings,saveAppRating} from './icp-client.js';
const star='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9Z"/></svg>';
export const ratingControl=p=>`<button type="button" class="catalog-rating" data-rating-id="${p.slug}" aria-label="Rate this app">${star}<span>Loading…</span></button>`;
export function initAppRatings(){
 const root=document.getElementById('app');if(!root)return;
 const records=new Map(),failures=new Set(),pending=new Set();let epoch=0,scheduled=false,active=null,dirty=false;
 const dialog=document.createElement('dialog');dialog.className='app-rating-dialog';dialog.setAttribute('aria-labelledby','app-rating-title');
 dialog.innerHTML=`<form><button class="rating-close" type="button" aria-label="Close rating dialog">×</button><h2 id="app-rating-title">Rate this app</h2><p class="rating-app-name"></p><p class="mute rating-summary"></p><fieldset><legend>Your rating</legend><div class="rating-stars">${[1,2,3,4,5].map(n=>`<label><input type="radio" name="stars" value="${n}" aria-label="${n} star${n===1?'':'s'}">${star}</label>`).join('')}</div></fieldset><p class="rating-signin mute">Sign in with Internet Identity to leave a rating.</p><p class="rating-message" role="status"></p><div class="rating-dialog-actions"><button class="btn rating-clear" type="button">Remove rating</button><button class="btn p rating-submit" type="submit">Save rating</button><button class="btn p rating-login" type="button">Sign in to rate</button></div><p class="mute rating-note">One rating per account. You can update or remove it at any time.</p></form>`;
 document.body.append(dialog);
 const q=s=>dialog.querySelector(s),inputs=[...dialog.querySelectorAll('input[name=stars]')];
 const value=()=>Number(inputs.find(i=>i.checked)?.value||0);
 const setValue=n=>{for(const input of inputs){input.checked=Number(input.value)===n;input.parentElement.classList.toggle('is-filled',Number(input.value)<=n);}};
 const average=r=>r.count?`${(Number(r.sum)/Number(r.count)).toFixed(1)} (${Number(r.count).toLocaleString('en-US')})`:'Not rated';
 function syncDialog(){if(!active)return;const r=records.get(active.id),signed=!!currentPrincipal(),busy=pending.has(active.id);
  if(!dirty)setValue(Number(r?.mine||0));
  q('.rating-summary').textContent=r?(Number(r.count)?`Community rating: ${average(r)}`:'No ratings yet. Be the first to rate this app.'):failures.has(active.id)?'Ratings are unavailable right now. You can still submit your own rating.':'Loading community ratings…';
  q('fieldset').disabled=!signed||busy;q('.rating-signin').hidden=signed;q('.rating-login').hidden=signed;q('.rating-submit').hidden=!signed;
  q('.rating-submit').disabled=busy||!value();q('.rating-submit').textContent=busy?'Saving…':'Save rating';
  q('.rating-clear').hidden=!signed||!Number(r?.mine);q('.rating-clear').disabled=busy;q('.rating-close').disabled=busy;
 }
 function render(){for(const button of root.querySelectorAll('[data-rating-id]')){const r=records.get(button.dataset.ratingId),failed=failures.has(button.dataset.ratingId),label=r?average(r):failed?'Unavailable':'Loading…';
  button.querySelector('span').textContent=label;button.classList.toggle('has-ratings',Number(r?.count)>0);
  button.setAttribute('aria-label',`Rate this app: ${r?(Number(r.count)?`${(Number(r.sum)/Number(r.count)).toFixed(1)} out of 5 from ${r.count} ratings`:'no ratings yet'):failed?'ratings unavailable':'loading ratings'}`);
  button.title=r?`${average(r)} · Click to rate or update your rating`:'Click to rate this app';
 }syncDialog();}
 async function load(ids,version){try{const result=await readAppRatings(ids,currentPrincipal());if(version!==epoch)return;for(const r of result)if(records.get(r.id)===null)records.set(r.id,r);}catch{if(version===epoch)ids.forEach(id=>failures.add(id));}if(version===epoch)render();}
 function scan(){scheduled=false;const ids=[...new Set([...root.querySelectorAll('[data-rating-id]')].map(b=>b.dataset.ratingId))].filter(id=>!records.has(id));for(let i=0;i<ids.length;i+=30){const batch=ids.slice(i,i+30);batch.forEach(id=>records.set(id,null));void load(batch,epoch);}render();}
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(scan);}}
 new MutationObserver(entries=>{if(entries.some(e=>[...e.addedNodes].some(n=>n.nodeType===1&&(n.matches('[data-rating-id]')||n.querySelector('[data-rating-id]')))))schedule();}).observe(root,{childList:true,subtree:true});
 root.addEventListener('click',e=>{const button=e.target.closest('[data-rating-id]');if(!button)return;active={id:button.dataset.ratingId,button};dirty=false;q('.rating-app-name').textContent=button.closest('.card').querySelector('h3').textContent;q('.rating-message').textContent='';syncDialog();dialog.showModal();});
 dialog.addEventListener('change',()=>{dirty=true;setValue(value());syncDialog();});
 async function save(score){if(!active||!currentPrincipal()||pending.has(active.id))return;const id=active.id,version=epoch,owner=currentPrincipal();pending.add(id);q('.rating-message').textContent='';render();try{const result=await saveAppRating(id,score,owner);if(version!==epoch)return;records.set(id,result);failures.delete(id);dialog.close();}catch{if(version===epoch)q('.rating-message').textContent='Could not save your rating. Please try again.';}finally{if(version===epoch){pending.delete(id);render();}}}
 q('form').addEventListener('submit',e=>{e.preventDefault();if(value()>=1&&value()<=5)void save(value());});q('.rating-clear').onclick=()=>save(0);
 q('.rating-close').onclick=()=>dialog.close();q('.rating-login').onclick=()=>{dialog.close();document.querySelector('#auth [data-act="in"]')?.click();};
 dialog.addEventListener('cancel',e=>{if(active&&pending.has(active.id))e.preventDefault();});
 dialog.addEventListener('close',()=>{const button=active?.button;active=null;if(button?.isConnected)button.focus({preventScroll:true});});
 const reset=()=>{epoch++;if(dialog.open)dialog.close();records.clear();failures.clear();pending.clear();scan();};
 window.addEventListener('catalog:auth-changed',reset);window.addEventListener('catalog:user-data-deleted',reset);window.addEventListener('hashchange',()=>{if(dialog.open)dialog.close();});schedule();
}
