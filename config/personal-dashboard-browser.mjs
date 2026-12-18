import site from './site.json' with {type:'json'};
import {writeFile,readFile,mkdir,rm} from 'node:fs/promises';
import {resolve} from 'node:path';
import {spawn} from 'node:child_process';
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
const repo=resolve('.'),dir=resolve('.icp-build/personal-browser');await mkdir(dir,{recursive:true});
const transport=resolve(dir,'transport.js'),auth=resolve(dir,'auth-client.js'),config=resolve(dir,'vite.config.mjs');
await writeFile(auth,`let signed=!location.search.includes('guest'),user='user-alpha';window.__testNextUser='user-beta';const identity=()=>({getPrincipal:()=>({toText:()=>user})});export class AuthClient{isAuthenticated(){return signed}getIdentity(){return identity()}subscribe(){}async signIn(){signed=true;user=window.__testNextUser;return identity()}async signOut(){signed=false}}`);
await writeFile(transport,`export const usingIcp=true,icpApiHost='https://icp-api.io';let provider;export function setIdentityProvider(fn){provider=fn}export async function administratorAccess(){const id=await provider?.();return id?.getPrincipal().toText()==='user-alpha'?{identity:id,transport:'icp'}:null}window.__testData={profile:{name:'Alice',bio:'Explorer',role:'Explorer',avatar:'🪐',website:'',github:'',interests:[]},favorites:[{href:'#/app/test-app',name:'Saved App',logo:''}]};const data=()=>window.__testData;export async function readMyData(owner){if(location.search.includes('loaderror'))throw Error('Unavailable');if(owner==='user-beta')return {profile:{name:'Bob',bio:'',role:'Explorer',avatar:'🪐',interests:[]},favorites:[]};return structuredClone(data())}export async function saveMyProfile(profile,owner){window.__testSavedProfile={profile,owner};data().profile=profile}export async function saveMyFavorites(items,owner){window.__testSavedFavorites={items,owner};data().favorites=items}export async function deleteMyData(owner){window.__testDeleted=owner;data().profile={name:'',role:'Explorer',avatar:'🪐',interests:[]};data().favorites=[]}export async function searchIcp(){const records=window.__testCatalog||[{id:'personal-site',slug:'personal-site',name:'Personal Site',description:'An independent portfolio',categories:['Websites'],websiteUrl:'https://personal.example.org',source:'community',status:'published',tags:[],updatedAt:'2026-11-01T12:00:00Z'},{id:'game-app',slug:'game-app',name:'Game App',description:'A community game',categories:['Games'],websiteUrl:'https://game.example.org',source:'community',status:'published',tags:['sns','arcade'],updatedAt:'2026-10-30T12:00:00Z'}];return {records,count:records.length}}export async function readFeaturedIds(){return (await searchIcp()).records.map(r=>r.id).reverse()}export async function adminRequest(){return {authenticated:true,writesEnabled:true,projects:[]}}const voteStore=new Map();function voteResult(id,owner){const choices=voteStore.get(id)||new Map();return {id,up:[...choices.values()].filter(v=>v===1).length,down:[...choices.values()].filter(v=>v===-1).length,mine:choices.get(owner)||0}}export async function readAppVotes(ids,owner){return ids.map(id=>voteResult(id,owner))}export async function saveAppVote(id,vote,owner){if(!owner)throw Error('Sign in required');if(!voteStore.has(id))voteStore.set(id,new Map());voteStore.get(id).set(owner,vote);return voteResult(id,owner)}`);

await writeFile(transport,(await readFile(transport,'utf8'))+`const ratingStore=new Map();const ratingResult=(id,owner)=>{const values=ratingStore.get(id)||new Map();return {id,sum:[...values.values()].reduce((a,b)=>a+b,0),count:values.size,mine:values.get(owner)||0}};export async function readAppRatings(ids,owner){return ids.map(id=>ratingResult(id,owner))}export async function saveAppRating(id,score,owner){if(!owner)throw Error('Sign in required');if(!ratingStore.has(id))ratingStore.set(id,new Map());if(score)ratingStore.get(id).set(owner,score);else ratingStore.get(id).delete(owner);return ratingResult(id,owner)}`);
await writeFile(config,`export default {root:${JSON.stringify(resolve(repo,'web'))},base:'/',server:{fs:{allow:[${JSON.stringify(repo)}]}},plugins:[{name:'isolated-personal-account',enforce:'pre',transformIndexHtml(html){return html.replaceAll('%SITE_NAME%',${JSON.stringify(site.name)}).replaceAll('%SITE_YEAR%',String(new Date().getUTCFullYear()))},transform(code,id){if(id.split('?')[0]===${JSON.stringify(resolve(repo,'web/src/icp-client.js'))})return {code:${JSON.stringify('export * from '+JSON.stringify(transport)+';')},map:null};if(id.split('?')[0]===${JSON.stringify(resolve(repo,'web/src/auth.js'))})return code.replace("from '@icp-sdk/auth/client'",${JSON.stringify('from '+JSON.stringify(auth))});}}]};`);
const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','--config',config,'--host','127.0.0.1','--port','5176','--strictPort'],{stdio:'inherit'});let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:5176/')).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({headless:true});
 for(const width of [1920,1440,1360,390]){
 const context=await browser.newContext({viewport:{width,height:1000}}),page=await context.newPage();
 let defaultGradient;
 if(width<=700){
  page.setDefaultTimeout(7500);
  const home=page.locator('.home-screen');
  const profile=page.getByRole('button',{name:'Open profile menu'});
  const openStore=async()=>{
   await profile.click();
   await page.getByRole('link',{name:'Explore IC Apps Store',exact:true}).click();
   await page.locator('.ms-hero').waitFor();
  };
  await page.goto('http://127.0.0.1:5176/?guest#/');
  await page.locator('.ms-hero').waitFor();
  assert.equal(await home.count(),0);
  await page.getByRole('button',{name:'Login',exact:true}).click();
  await home.waitFor();
  assert.equal(await home.locator('.home-icon').count(),0);
  assert.equal(await page.locator('.ms-shell').isVisible(),false);
  const avatar=await profile.boundingBox();
  assert.ok(avatar.x>width-85&&avatar.y>900);
  await profile.click();
  await page.getByRole('button',{name:'Log out',exact:true}).click();
  await page.locator('.ms-hero').waitFor();
  await page.goto('http://127.0.0.1:5176/#/');
  const savedIcon=home.getByRole('link',{name:'Saved App'});
  await savedIcon.waitFor();
  assert.equal(await page.locator('.ms-hero').count(),0);
  const origin=await savedIcon.boundingBox();
  const x=origin.x+origin.width/2,y=origin.y+origin.height/2;
  await page.mouse.move(x,y);
  await page.mouse.down();
  await page.locator('.home-icon.moving').waitFor();
  await page.mouse.move(x+origin.width*2,y+origin.height*2,{steps:10});
  await page.mouse.up();
  assert.equal(page.url().split('#')[1],'/explore');
  await page.reload();
  await savedIcon.waitFor();
  const moved=await savedIcon.boundingBox();
  assert.ok(Math.abs(moved.x-origin.x-origin.width*2)<1&&Math.abs(moved.y-origin.y-origin.height*2)<1);
  await openStore();
  const tabs=page.getByRole('navigation',{name:'Mobile navigation'});
  const tab=name=>tabs.getByRole('link',{name,exact:true}).click();
  const game=page.locator('#ms-featured .catalog-reference-card').filter({hasText:'Game App'});
  await game.waitFor();
  const mobileBoxes=await game.evaluate(el=>['.logo','h3','.catalog-app-details','.btn.p'].map(s=>el.querySelector(s).getBoundingClientRect().toJSON()));
  assert.ok(mobileBoxes[1].left>mobileBoxes[0].right&&mobileBoxes[1].top<mobileBoxes[0].bottom);
  assert.ok(mobileBoxes[2].top===mobileBoxes[3].top&&mobileBoxes[2].right<mobileBoxes[3].left);
  defaultGradient=await page.locator('#auth .account-avatar-surface').first().getAttribute('style');
  assert.deepEqual(await tabs.locator('a').allTextContents(),['Explore','Apps','Websites','Saved','Search']);
  assert.equal(await game.locator('.catalog-card-actions .btn.p').getAttribute('href'),'https://game.example.org');
  await game.getByRole('button',{name:'Save',exact:true}).click();
  await game.getByRole('button',{name:'Saved',exact:true}).waitFor();
  await profile.click();
  await page.getByRole('link',{name:'My DApp Home',exact:true}).click();
  const shortcut=home.getByRole('link',{name:'Game App'});
  await shortcut.waitFor();
  assert.equal(await shortcut.getAttribute('href'),'https://game.example.org');
  assert.equal(await home.locator('.home-icon').count(),2);
  await profile.click();
  await page.getByRole('button',{name:'Add to Home Screen',exact:true}).click();
  await page.getByRole('dialog',{name:'Add to Home Screen'}).getByRole('button',{name:'Got it'}).click();
  // Use a local fixture for the cross-origin landing page; no real user data.
  await page.route('https://status.internetcomputer.org/',r=>r.fulfill({contentType:'text/html',body:'<p>Service status</p>'}));
  for(const standalone of [true,false]){
   await shortcut.evaluate((node,installed)=>{
    Object.defineProperty(navigator,'standalone',{configurable:true,value:installed});
    node.href='https://status.internetcomputer.org/';
   },standalone);
   await shortcut.click();
   const viewer=page.locator('.home-viewer');
   await viewer.frameLocator('iframe').getByText('Service status').waitFor();
   if(!standalone)await page.waitForFunction(()=>!!document.fullscreenElement);
   else assert.equal(await page.evaluate(()=>!!document.fullscreenElement),false);
   assert.equal(await viewer.getByRole('link').getAttribute('href'),'https://status.internetcomputer.org/');
   await viewer.getByRole('button',{name:'Back to My DApp Home'}).click();
   await viewer.waitFor({state:'detached'});
   await page.waitForFunction(()=>!document.fullscreenElement);
  }
  await shortcut.evaluate(node=>{delete navigator.standalone;node.href='https://game.example.org'});
  assert.equal((await savedIcon.boundingBox()).x,moved.x);
  // The permanent first page stays reachable even when its last app moves.
  const dragAcross=async(icon,direction,drop)=>{
   await icon.evaluate(el=>Promise.allSettled(el.getAnimations().map(a=>a.finished)));
   const rect=await icon.boundingBox();
   await page.mouse.move(rect.x+rect.width/2,rect.y+32);
   await page.mouse.down();
   await page.locator('.home-icon.moving').waitFor();
   await page.mouse.move(direction>0?width-5:5,rect.y+32,{steps:5});
   await home.locator('.home-pages [aria-current][aria-label="Page '+(direction>0?2:1)+' of 2"]').waitFor();
   await page.mouse.move(drop.x,drop.y,{steps:5});
   await page.mouse.up();
  };
  await dragAcross(shortcut,1,{x,y});
  assert.equal(await savedIcon.isVisible(),false);
  assert.equal(await shortcut.isVisible(),true);
  await home.getByRole('button',{name:'Page 1 of 2'}).click();
  await savedIcon.waitFor();
  await home.getByRole('button',{name:'Page 2 of 2'}).click();
  await dragAcross(shortcut,-1,{x,y});
  assert.equal(await home.locator('.home-pages').isVisible(),false);
  assert.equal(await home.locator('.home-icon:visible').count(),2);
  await openStore();
  await tab('Saved');
  await page.locator('#ms-results .catalog-fav-save[aria-pressed=true]').click();
  await page.locator('#ms-results .catalog-reference-card').waitFor({state:'detached'});
  await tab('Explore');
  await game.getByRole('button',{name:'Like'}).click();
  await game.locator('.catalog-like[aria-pressed=true]').waitFor();
  await game.getByRole('link',{name:'View details'}).click();
  await page.locator('.ms-rating .catalog-rating').click();
  await page.getByRole('radio',{name:'5 stars',exact:true}).check();
  await page.getByRole('button',{name:'Save rating',exact:true}).click();
  await page.locator('.ms-rating').getByText('5.0 (1)').waitFor();
  await tab('Explore');
  await page.getByRole('button',{name:'Discover filters'}).click();
  const panel=page.getByRole('dialog',{name:'Discover.'});
  await panel.getByRole('button',{name:/Gaming/}).click();
  await panel.getByRole('button',{name:'Most liked'}).click();
  await panel.getByRole('button',{name:'Apply filters'}).click();
  await page.locator('#ms-results .catalog-reference-card').waitFor();
  assert.deepEqual(await page.locator('#ms-results h3').allTextContents(),['Game App']);
  await tab('Websites');
  await page.locator('#ms-results h3').getByText('Personal Site').waitFor();
  await tab('Search');
  const field=page.getByRole('searchbox',{name:'Search apps'});
  await field.fill('Game');
  await page.locator('#ms-results h3').getByText('Game App').waitFor();
  await tab('Apps');
  await page.locator('.ms-list-title h1').getByText('All apps').waitFor();
  await tab('Explore');
  await page.getByRole('link',{name:'Infrastructure',exact:true}).click();
  await page.locator('#infrastructure-directory').waitFor();
  await tab('Explore');
  for(const size of [320,390,430]){
   await page.setViewportSize({width:size,height:820});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Mobile overflow at '+size);
  }
  await page.setViewportSize({width,height:1000});
  await page.locator('.ms-hero').waitFor();
  await page.locator('.ms-edge').evaluate(el=>el.getAnimations().forEach(a=>a.finish()));
  const handle=await page.locator('.ms-edge').boundingBox();
  await page.mouse.move(handle.x+2,handle.y+20);
  await page.mouse.down();
  await page.mouse.move(handle.x-60,handle.y+20,{steps:5});
  await page.mouse.up();
  await panel.waitFor();
  await panel.getByRole('button',{name:'Reset filters'}).click();
  await panel.getByRole('button',{name:'Close Discover'}).click();
  await page.setViewportSize({width:1100,height:820});
  await page.locator('[data-catalog-section=featured] .card').first().waitFor();
  await page.setViewportSize({width,height:1000});
  await page.locator('.ms-hero').waitFor();
  page.setDefaultTimeout(30000);
 }else{
 // Fresh root loads and refreshes must match the explicit Explore route.
 let entryGeometry;
 for(const entry of ['', '#/', '#/explore']){
  await page.goto('http://127.0.0.1:5176/'+entry);
  await page.locator('[data-catalog-section=featured] .card').first().waitFor();
  await page.evaluate(()=>document.fonts.ready);
  assert.equal(new URL(page.url()).hash,'#/explore');
  assert.equal(await page.locator('.navrow a[href="#/explore"]').getAttribute('aria-current'),'page');
  assert.equal(await page.locator('#app > .page.catalog-explore-sections').count(),1);
  const geometry=await page.locator('#app > .page > section').first().evaluate(el=>({top:el.getBoundingClientRect().top,left:el.getBoundingClientRect().left}));
  if(entryGeometry)assert.deepEqual(geometry,entryGeometry,'All entry URLs must have identical layout');
  entryGeometry=geometry;
  await page.reload();await page.locator('[data-catalog-section=featured] .card').first().waitFor();
  assert.equal(await page.locator('.navrow a[href="#/explore"]').getAttribute('aria-current'),'page');
 }
 await page.locator('.navrow').getByRole('link',{name:'Infrastructure',exact:true}).click();
 const infraTitle=page.getByRole('heading',{name:'Explore the Internet Computer Infrastructure',exact:true});
 await infraTitle.waitFor();
 const infraBox=await infraTitle.boundingBox();
 assert.deepEqual({top:infraBox.y,left:infraBox.x},entryGeometry,'Infrastructure should align with Explore');
 assert.equal(await page.locator('.infra-description').innerText(),"Explore the network, tools and services powering the Internet Computer.");
 await page.goto('http://127.0.0.1:5176/#/dashboard');await page.getByRole('heading',{name:'Welcome, Alice',exact:true}).waitFor();
 assert.equal(await page.locator('.personal-stats article').first().locator('strong').textContent(),'1');
 defaultGradient=await page.locator('#auth .account-avatar-surface').first().getAttribute('style');
 const brandSize=await page.locator('#mast .catalog-store-title').evaluate(el=>getComputedStyle(el).fontSize);
 await page.goto('http://127.0.0.1:5176/#/explore');await page.getByRole('heading',{name:'Featured Projects',exact:true}).waitFor();
 assert.equal(await page.locator('#mast .catalog-store-title').evaluate(el=>getComputedStyle(el).fontSize),brandSize);
 assert.equal(await page.locator('#mast .catalog-store-title').evaluate(el=>getComputedStyle(el).animationName),'none');
 if(width>=1024)assert.equal(await page.locator('body').evaluate(el=>getComputedStyle(el,'::after').backgroundColor),'rgb(245, 246, 248)');
 assert.equal(await page.locator('body > footer').count(),0);
 const sidebarAbout=page.getByRole('link',{name:'About this Store',exact:true});
 await sidebarAbout.waitFor();
 if(width>=1024){const rect=await sidebarAbout.boundingBox();assert.ok(Math.abs(rect.y+rect.height-976)<1);assert.ok(rect.x+rect.width<=308);}
 await sidebarAbout.click();await page.getByRole('heading',{name:'About Internet Computer Store',exact:true}).waitFor();
 await page.getByRole('heading',{name:'A directory built for discovery',exact:true}).waitFor();
 await page.getByRole('heading',{name:'How Featured Projects are ranked',exact:true}).waitFor();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'About should not overflow');
 await page.locator('.navrow').getByRole('link',{name:'All Apps',exact:true}).click();
 await page.locator('[data-catalog-section=featured] .card').first().waitFor();
 const gameCard=page.locator('[data-catalog-section=featured] .card').filter({hasText:'Game App'});
 await gameCard.locator('.catalog-card-social').waitFor();
 assert.ok((await gameCard.locator('h3').boundingBox()).width>40,'Card title must retain readable space');
 await page.setViewportSize({width,height:600});
 await page.mouse.wheel(0,350);
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('#mast .navrow')).visibility==='hidden');
 assert.equal(await page.locator('body > header').evaluate(el=>getComputedStyle(el).visibility),'hidden');
 assert.equal(await page.locator('body > header').getAttribute('aria-hidden'),'true');
 await page.mouse.wheel(0,-200);
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('#mast .navrow')).visibility==='visible');
 await page.setViewportSize({width,height:1000});
 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));

 assert.deepEqual(await gameCard.locator('.logo').evaluate(el=>({width:el.offsetWidth,height:el.offsetHeight})),{width:44,height:44});
 assert.equal(await page.locator('#mast .catalog-brand-mark circle').count(),15);

 const launch=gameCard.getByRole('link',{name:'Launch app ↗',exact:true});
 const details=gameCard.getByRole('link',{name:'View details',exact:true});
 await launch.waitFor();await details.waitFor();
 assert.equal(await launch.getAttribute('href'),'https://game.example.org');

 assert.equal(await details.getAttribute('href'),'#/app/game-app');
 await page.evaluate(()=>document.fonts.ready);
 // Sample all offsets in one frame so the hover lift cannot skew relative distances.
 const [cardBounds,detailsBox,launchBounds,titleBox,logoBox]=await gameCard.evaluate(card=>
  [card,...['.catalog-app-details','.btn.p','h3','.logo'].map(selector=>card.querySelector(selector))].map(el=>el.getBoundingClientRect().toJSON())
 );
 assert.ok(titleBox.x>logoBox.right&&titleBox.top<logoBox.bottom,'Title belongs next to the logo');
 assert.equal(Math.round(detailsBox.height),28);
 assert.equal(Math.round(launchBounds.y-detailsBox.y),0);
 assert.ok(launchBounds.left>detailsBox.right,'The two actions must not overlap');
 assert.ok(Math.abs(launchBounds.width-detailsBox.width)<1&&launchBounds.right<cardBounds.right,'Both actions must fit in one row');
 assert.equal(await gameCard.getByText('#sns',{exact:true}).count(),0);
 assert.equal(await gameCard.locator('.catalog-card-tags').isVisible(),false);
 const like=gameCard.getByRole('button',{name:'Like',exact:true});
 const save=gameCard.getByRole('button',{name:'Save',exact:true});await save.waitFor();
 assert.equal(await gameCard.locator('.catalog-card-header .catalog-like').count(),1);
 assert.equal(await gameCard.locator('.catalog-card-header .catalog-fav-save').count(),1);
 await save.click();await gameCard.getByRole('button',{name:'Saved',exact:true}).waitFor();
 await gameCard.getByRole('button',{name:'Saved',exact:true}).click();await save.waitFor();
 assert.equal(await launch.evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(230, 236, 250)');
 if(process.env.CAPTURE_CARD)await gameCard.screenshot({path:resolve(repo,'.icp-build/card-reference-'+width+'.png')});

 assert.equal(await gameCard.locator('[data-vote],.catalog-vote-panel').count(),0);
 await like.click();await gameCard.locator('.catalog-like[aria-pressed=true]').waitFor();
 assert.equal(await gameCard.getAttribute('data-vote-up-count'),'1');
 await like.click();await gameCard.locator('.catalog-like[aria-pressed=false]').waitFor();
 assert.equal(await gameCard.getAttribute('data-vote-up-count'),'0');

 const rating=gameCard.locator('.catalog-rating');await rating.getByText('Not rated',{exact:true}).waitFor();
 await rating.click();const ratingDialog=page.getByRole('dialog',{name:'Rate this app',exact:true});await ratingDialog.waitFor();
 await ratingDialog.getByRole('radio',{name:'5 stars',exact:true}).check();await ratingDialog.getByRole('button',{name:'Save rating',exact:true}).click();
 await rating.getByText('5.0 (1)',{exact:true}).waitFor();
 await rating.click();await ratingDialog.getByRole('radio',{name:'3 stars',exact:true}).check();await ratingDialog.getByRole('button',{name:'Save rating',exact:true}).click();
 await rating.getByText('3.0 (1)',{exact:true}).waitFor();
 await rating.click();await ratingDialog.getByRole('button',{name:'Remove rating',exact:true}).click();await rating.getByText('Not rated',{exact:true}).waitFor();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Rating controls must not overflow');

 const search=page.getByRole('textbox',{name:'Search projects',exact:true});
 const exploreUrl=page.url();
 assert.equal(await page.getByRole('button',{name:'Focus search',exact:true}).count(),0);
 await search.click();
 assert.equal(await search.evaluate(el=>document.activeElement===el),true);
 assert.equal(page.url(),exploreUrl);
 await page.keyboard.press('/');
 assert.equal(await search.inputValue(),'/');
 await search.fill('');
 await search.blur();
 await page.keyboard.press('/');
 assert.equal(await search.evaluate(el=>document.activeElement===el),true);
 assert.equal(await search.inputValue(),'');

 await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('#mast .navrow')).transform==='none');
 if(width>=1024){const delta=await page.evaluate(()=>{const center=s=>{const r=document.querySelector(s).getBoundingClientRect();return r.y+r.height/2;};return center('#mast .catalog-store-title')-center('#mast .navrow a');});assert.ok(Math.abs(delta)<1,'Public header centers differ');}
 assert.deepEqual(await page.locator('.navrow a').allTextContents(),['All Apps','Infrastructure','SNS Apps','Community Apps','Websites','Submit App']);
 assert.deepEqual(await page.locator('.chips').getByRole('link').allTextContents(),['All','Games','Social','Productivity','Finance','NFTs','Other']);
 assert.deepEqual((await page.locator('[data-catalog-section] h2').allTextContents()).slice(0,2),['Featured Projects','Newly Indexed']);assert.equal(await page.locator('.chips').getByRole('link',{name:'Websites',exact:true}).count(),0);
 const featured=page.locator('[data-catalog-section="featured"] .grid h3');
 await featured.first().waitFor();assert.deepEqual(await featured.allTextContents(),['Game App','Personal Site']);
 const about=sidebarAbout;
 await about.click();await page.getByRole('heading',{name:'How Featured Projects are ranked'}).waitFor();
 assert.equal(await about.getAttribute('aria-current'),'page');
 assert.deepEqual(await page.locator('.featured-weights li').allTextContents(),['Likes 50%','Saves 50%']);
 assert.match(await page.locator('.featured-weights-chart').evaluate(el=>getComputedStyle(el).backgroundImage),/conic-gradient/);
 await page.locator('.navrow').getByRole('link',{name:'All Apps',exact:true}).click();
 const viewed=page.locator('[data-catalog-section="viewed"]');
 assert.equal(await viewed.count(),0);
 for(const id of ['personal-site','game-app','personal-site']){
  await page.locator(`[data-catalog-section="featured"] [data-project-id="${id}"] .catalog-app-details`).click();
  await page.locator('#app h1').filter({hasText:id==='game-app'?'Game App':'Personal Site'}).waitFor();
  await page.locator('.navrow').getByRole('link',{name:'All Apps',exact:true}).click();
 }
 await viewed.getByRole('heading',{name:'Recently Viewed',exact:true}).waitFor();
 assert.deepEqual(await viewed.locator('h3').allTextContents(),['Personal Site','Game App']);
 await page.reload();
 await viewed.locator('h3').last().waitFor();
 assert.deepEqual(await viewed.locator('h3').allTextContents(),['Personal Site','Game App']);

 const quickResults=page.getByRole('region',{name:'Quick Explore results'});
 await search.fill('Game');
 const quickGame=quickResults.getByRole('link',{name:'Game App',exact:true});
 await quickGame.waitFor();
 assert.equal(await quickGame.locator('.logo').count(),1);
 assert.equal(await quickResults.getByRole('link').count(),1);
 const quickFieldBox=await search.boundingBox(),quickResultBox=await quickResults.boundingBox();
 assert.ok(quickResultBox.y>=quickFieldBox.y+quickFieldBox.height,'Quick results should sit under the search field');
 await search.fill('no-such-app');
 await quickResults.getByText('No matching apps.',{exact:true}).waitFor();
 await search.press('Escape');
 assert.equal(await quickResults.isVisible(),false);
 await search.fill('Game');
 await quickGame.click();
 await page.getByRole('heading',{name:'Game App',exact:true,level:1}).waitFor();
 assert.equal(await quickResults.isVisible(),false);
 await search.fill('Game');
 await search.press('Enter');
 await page.waitForURL('**/#/search?q=Game');
 await page.getByRole('heading',{name:'Search',exact:true}).waitFor();

 await page.locator('.navrow').getByRole('link',{name:'Websites',exact:true}).click();await page.getByRole('heading',{name:'Explore the Internet Computer Websites',exact:true}).waitFor();await page.locator('#app .grid h3').filter({hasText:'Personal Site'}).waitFor();assert.deepEqual(await page.locator('#app .grid h3').allTextContents(),['Personal Site']);assert.equal(await page.locator('.navrow').getByRole('link',{name:'Websites',exact:true}).getAttribute('aria-current'),'page');assert.equal(await page.locator('.navrow').getByRole('link',{name:'All Apps',exact:true}).getAttribute('aria-current'),null);
 await page.evaluate(()=>{window.__testCatalog=[];dispatchEvent(new Event('catalog:projects-updated'));});await page.getByRole('heading',{name:'No websites listed yet',exact:true}).waitFor();
 await page.evaluate(()=>{window.__testCatalog=Array.from({length:11},(_,i)=>({id:'pagination-'+i,slug:'pagination-'+i,name:'Pagination App '+i,description:'A test application',categories:['Games'],websiteUrl:'https://example.org',source:'community',status:'published',tags:[],updatedAt:'2026-11-01T12:00:00Z'}));dispatchEvent(new Event('catalog:projects-updated'));});
 await page.locator('.navrow').getByRole('link',{name:'All Apps',exact:true}).click();
 const recent=page.locator('[data-catalog-section="recent"]');
 const pageInput=recent.getByRole('spinbutton',{name:'Page number'});
 await pageInput.waitFor();
 assert.equal(await recent.locator('.grid > .card').count(),5);
 if(width>=1360){const boxes=await recent.locator('.grid > .card').evaluateAll(cards=>cards.map(card=>{const r=card.getBoundingClientRect();return {x:r.x,y:r.y,right:r.right}}));assert.ok(boxes.every(box=>Math.abs(box.y-boxes[0].y)<1),'Five cards must share one row');assert.ok(boxes[4].right<=width,'Fifth card must be fully visible');}
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Catalog must not overflow');

 assert.equal(await recent.getByRole('button',{name:'Previous page'}).isEnabled(),false);
 assert.equal(await recent.locator('.catalog-page-total').textContent(),'/ 3');
 const nextPage=recent.getByRole('button',{name:'Next page'});
 assert.equal(await nextPage.locator('svg').count(),1);
 assert.equal(await nextPage.evaluate(el=>getComputedStyle(el,'::after').content),'none');
 await nextPage.click();assert.equal(await pageInput.inputValue(),'2');
 assert.equal(await recent.locator('.grid h3').first().textContent(),'Pagination App 5');
 const oneDigitWidth=(await pageInput.boundingBox()).width;
 await pageInput.fill('99');assert.ok((await pageInput.boundingBox()).width>oneDigitWidth,'Input must expand while typing');
 await pageInput.press('Enter');
 assert.ok(Math.abs((await pageInput.boundingBox()).width-oneDigitWidth)<1,'Input must shrink after clamping');
 assert.equal(await pageInput.inputValue(),'3');
 assert.equal(await recent.getByRole('button',{name:'Next page'}).isEnabled(),false);
 assert.equal(await recent.locator('.grid h3').count(),1);
 await pageInput.fill('0');await pageInput.press('Enter');assert.equal(await pageInput.inputValue(),'1');
 if(width===1920){
  await page.evaluate(()=>{
   window.__testCatalog=Array.from({length:29},(_,i)=>({
    ...window.__testCatalog[0],id:'sns-'+i,slug:'sns-'+i,name:'SNS '+String(i).padStart(2,'0'),sources:[{sourceType:'sns'}]
   }));
   dispatchEvent(new Event('catalog:projects-updated'));
  });
  await page.locator('.navrow').getByRole('link',{name:'SNS Apps'}).click();
  const snsCards=page.locator('#cats .catalog-reference-card');
  await snsCards.nth(14).waitFor();
  const rows=await snsCards.evaluateAll(nodes=>nodes.map(el=>el.offsetTop));
  assert.deepEqual([...new Set(rows)].map(y=>rows.filter(top=>top===y).length),[5,5,5]);
  const names=await snsCards.locator('h3').allTextContents();
  await page.getByRole('link',{name:'Next page'}).click();
  await page.locator('.sns-number-page.selected[aria-label="Page 2"]').waitFor();
  assert.equal(await snsCards.count(),14);
  assert.equal(new Set([...names,...await snsCards.locator('h3').allTextContents()]).size,29);
  await page.setViewportSize({width:1280,height:1000});
  await page.waitForFunction(()=>document.querySelectorAll('#cats .catalog-reference-card').length===12);
  await page.getByRole('link',{name:'Page 3',exact:true}).click();
  await page.locator('.sns-number-page.selected[aria-label="Page 3"]').waitFor();
  assert.equal(await snsCards.count(),5);
  await page.setViewportSize({width,height:1000});
  await page.locator('.sns-number-page.selected[aria-label="Page 2"]').waitFor();
  assert.equal(await snsCards.count(),14);
  assert.ok(page.url().endsWith('&page=2'));
 }
 }
 await page.goto('http://127.0.0.1:5176/#/dashboard');await page.getByRole('heading',{name:'Welcome, Alice',exact:true}).waitFor();

 const assertHeadingAligned=async selector=>{const geometry=await page.locator(selector).evaluate(el=>{const column=el.closest('.admin-main'),style=getComputedStyle(column);return {top:el.getBoundingClientRect().top,expected:column.getBoundingClientRect().top+parseFloat(style.paddingTop),margin:getComputedStyle(column).marginTop};});assert.equal(geometry.margin,'0px');assert.ok(Math.abs(geometry.top-geometry.expected)<1,'Personal heading has an extra top offset');};
 await assertHeadingAligned('.personal-heading');
 await page.getByRole('button',{name:'Open profile menu'}).click();
 const link=page.getByRole('link',{name:'My Dashboard',exact:true});assert.equal(await link.locator('svg').count(),0);assert.equal(await page.getByRole('link',{name:'Admin Dashboard',exact:true}).isVisible(),true);
 const dark=page.getByRole('button',{name:'Dark',exact:true}),box=await dark.boundingBox();await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');assert.equal(await dark.getAttribute('aria-pressed'),'true');await page.mouse.up();
 await page.reload();await page.getByRole('heading',{name:'Welcome, Alice',exact:true}).waitFor();assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
 await page.locator('.personal-dashboard nav').getByRole('link',{name:'Profile Settings',exact:false}).click();await page.locator('#profile-name').waitFor();await assertHeadingAligned('.profile-heading');assert.equal(await page.locator('label[for=profile-name]').evaluate(el=>getComputedStyle(el).color),'rgb(220, 230, 245)');
 await page.locator('#profile-photo-file').setInputFiles({name:'invalid.svg',mimeType:'image/svg+xml',buffer:Buffer.from('<svg/>')});await page.getByText('Choose a JPEG, PNG or WebP image.',{exact:true}).waitFor();
 const source=await page.evaluate(()=>{const c=document.createElement('canvas');c.width=320;c.height=180;const ctx=c.getContext('2d');ctx.fillStyle='#4c78b4';ctx.fillRect(0,0,320,180);return c.toDataURL('image/png').split(',')[1];});
 await page.locator('#profile-photo-file').setInputFiles({name:'portrait.png',mimeType:'image/png',buffer:Buffer.from(source,'base64')});await page.getByText('Photo ready. Select Save Profile to upload it to ICP.',{exact:true}).waitFor();
 await page.waitForFunction(()=>document.querySelector('#profile-avatar-preview img')?.naturalWidth===96);assert.deepEqual(await page.locator('#profile-avatar-preview img').evaluate(img=>({width:img.naturalWidth,height:img.naturalHeight})),{width:96,height:96});
 await page.locator('#profile-name').fill('Alice Updated');await page.getByRole('button',{name:'Save Profile',exact:true}).click();await page.getByText('✓ Saved on ICP',{exact:true}).waitFor();
 assert.equal(await page.evaluate(()=>window.__testSavedProfile.profile.name),'Alice Updated');assert.equal(await page.evaluate(()=>window.__testSavedProfile.owner),'user-alpha');
 const photo=await page.evaluate(()=>window.__testSavedProfile.profile.avatar);assert.ok(photo.startsWith('data:image/jpeg;base64,'));assert.ok(photo.length<=21871);assert.equal(await page.locator('#auth .account-avatar-btn img').getAttribute('src'),photo);
 await page.goto('http://127.0.0.1:5176/#/explore');
 if(width>700){
 await page.locator('#auth .account-apps-btn svg.catalog-dots16').waitFor();
 const iconCenters=await page.evaluate(()=>['#auth .account-apps-btn svg','#auth .account-avatar-btn img'].map(s=>{const r=document.querySelector(s).getBoundingClientRect();return r.top+r.height/2;}));
 assert.ok(Math.abs(iconCenters[0]-iconCenters[1])<1,'Launcher and photo centers differ');
 }else{
  await page.locator('#auth .account-avatar-btn img').waitFor();
  assert.equal(await page.locator('#auth .account-apps-btn').isVisible(),false);
 }
 await page.goto('http://127.0.0.1:5176/#/dashboard?tab=profile');
 await page.getByRole('button',{name:'Remove photo',exact:true}).click();await page.getByRole('button',{name:'Save Profile',exact:true}).click();await page.waitForFunction(()=>window.__testSavedProfile.profile.avatar==='');assert.equal(await page.locator('#auth .account-avatar-surface').first().getAttribute('style'),defaultGradient);
 await page.locator('.personal-dashboard nav').getByRole('link',{name:'My Favorites',exact:false}).click();await page.getByRole('link',{name:'Saved App',exact:true}).waitFor();await assertHeadingAligned('.personal-heading');
 await page.getByRole('button',{name:'Remove Saved App from favorites',exact:true}).click();await page.getByRole('heading',{name:'Your next discovery starts here.'}).waitFor();assert.equal(await page.evaluate(()=>window.__testSavedFavorites.items.length),0);
 await page.getByRole('button',{name:'Open profile menu'}).click();await page.getByRole('button',{name:'Light',exact:true}).focus();await page.keyboard.press('Enter');assert.equal(await page.locator('html').getAttribute('data-theme'),'light');assert.equal(await page.getByRole('button',{name:'Light',exact:true}).getAttribute('aria-pressed'),'true');
 await page.getByRole('button',{name:'Log out',exact:true}).click();await page.getByRole('heading',{name:'My Dashboard',exact:true}).waitFor();assert.equal(await page.locator('#profile-form').count(),0);
 await page.getByRole('button',{name:'Login',exact:true}).click();await page.locator('.personal-dashboard nav').getByRole('link',{name:'Overview',exact:false}).click();await page.getByRole('heading',{name:'Welcome, Bob',exact:true}).waitFor();assert.equal(await page.getByText('Alice Updated',{exact:true}).count(),0);assert.notEqual(await page.locator('#auth .account-avatar-surface').first().getAttribute('style'),defaultGradient);assert.equal(await page.locator('#auth .account-avatar-btn img').count(),0);
 await page.getByRole('button',{name:'Open profile menu'}).click();assert.equal(await page.getByRole('link',{name:'Admin Dashboard',exact:true}).count(),0);await page.getByRole('link',{name:'My Dashboard',exact:true}).click();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Dashboard overflow at '+width);
 await page.goto('http://127.0.0.1:5176/?loaderror#/dashboard?tab=favorites');await page.getByText('Favorites could not be loaded. Your collection has not been cleared.',{exact:true}).waitFor();
 await page.locator('.personal-dashboard nav').getByRole('link',{name:'Profile Settings',exact:false}).click();assert.equal(await page.locator('#profile-name').isDisabled(),true);
 await context.close();
 }
 console.log('Personal dashboard: account menu, theme persistence, profile save, favorite removal, account isolation, errors and responsive layouts passed.');
}finally{if(browser)await browser.close();server.kill();await rm(config,{force:true});await rm(transport,{force:true});await rm(auth,{force:true});}
