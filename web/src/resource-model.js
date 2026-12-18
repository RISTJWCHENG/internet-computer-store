const categories = [
  {id:'network',label:'Network'},
  {id:'data',label:'Data'},
  {id:'developer',label:'Dev Tools'},
  {id:'cloud',label:'Cloud'},
  {id:'identity',label:'Identity & Security'},
];
export const RESOURCE_GROUPS = [{id:'all',label:'All'},...categories];
// Keep older editor selections readable and available under All.
export const RESOURCE_TYPES = [
  ...categories,
  {id:'services',label:'Services & platforms'},
  {id:'other',label:'Other resources'},
];
const prefix='resource-type:';
export function resourceTypeForTags(tags=[]){return RESOURCE_TYPES.find(type=>Array.isArray(tags)&&tags.includes(prefix+type.id))?.id||'other';}
export function withResourceType(tags,type){const id=RESOURCE_TYPES.some(t=>t.id===type)?type:'other';return [prefix+id,...(Array.isArray(tags)?tags:[]).filter(t=>typeof t==='string'&&!t.startsWith(prefix))].slice(0,20);}
export function newResourceId(){return 'manual-'+globalThis.crypto.randomUUID().replaceAll('-','');}
export function resourceUrl(value){try{const u=new URL(value);return u.protocol==='https:'&&!u.username&&!u.password&&!/[\s]/.test(value)?u.href:'';}catch{return '';}}
// A crawled app can describe infrastructure without being a curated resource.
export const isResource=p=>p.source==='manual'&&p.cats?.includes('Infrastructure');
export function selectResources(records){return records.filter(p=>isResource(p)&&p.status==='published'&&resourceUrl(p.url));}
export function filterResources(records,query='',group='all'){
 const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 return selectResources(records).filter(p=>(group==='all'||p.resourceType===group)&&words.every(word=>`${p.name} ${p.desc} ${new URL(p.url).hostname}`.toLowerCase().includes(word))).sort((a,b)=>a.name.localeCompare(b.name));
}

// Use reviewed, bundled marks so cards do not depend on third-party icon requests.
// The dashboard, CLI and JS SDK share the ICP mark; the dashboard API has no favicon.
const resourceMarks=new Map([
 ['https://ic-api.internetcomputer.org','icp.svg'],
 ['https://cli.internetcomputer.org','icp.svg'],
 ['https://dashboard.internetcomputer.org','icp.svg'],
 ['https://js.icp.build','icp.svg'],
 ['https://status.internetcomputer.org','status.png'],
 ['https://id.ai','identity.svg'],
 ['https://icp.ninja','ninja.ico'],
 ['https://opencloud.org','opencloud.ico'],
 ['https://github.com','github.ico'],
 ['https://multidex.ai','multidex.svg'],
 ['https://caffeine.ai','caffeine.svg'],
 ['https://oisy.com','oisy.ico'],
]);

const iconPaths=['/favicon.ico','/favicon.svg','/favicon.png','/apple-touch-icon.png'];
export function resourceIconUrl(website){
 const url=resourceUrl(website);
 if(!url)return '';
 const mark=resourceMarks.get(new URL(url).origin);
 return mark?'./resource-icons/'+mark:new URL(iconPaths[0],url).href;
}

export function nextResourceIcon(src){
 const current=resourceUrl(src);
 if(!current)return '';
 const url=new URL(current);
 const index=iconPaths.indexOf(url.pathname);
 return index>=0&&index+1<iconPaths.length?url.origin+iconPaths[index+1]:'';
}
