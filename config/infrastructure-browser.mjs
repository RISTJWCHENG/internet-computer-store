import {writeFile,mkdir,rm} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const repo=process.cwd(),scratch=resolve(repo,'.icp-build/resource-browser');await mkdir(scratch,{recursive:true});
const publicPage=resolve(repo,'web/infrastructure-preview.html'),adminPage=resolve(repo,'web/resource-admin-preview.html');
const transport=resolve(scratch,'transport.mjs'),config=resolve(scratch,'vite.config.mjs');
await writeFile(transport,`let projects=[{id:'manual-seeded',name:'Seeded resource',description:'Existing curated listing',websiteUrl:'https://seed.example.org/',logoUrl:'',relationship:'unverified',evidenceUrl:'',status:'draft',source:'manual',tags:['resource-type:network','custom-owner-tag']}];window.__testProjects=projects;export async function adminRequest(identity,path,options={}){if(path==='/api/ii/session')return {authenticated:true,writesEnabled:!location.search.includes('readonly')};if(path==='/api/projects'&&options.method==='POST'){const project=JSON.parse(options.body);if(!/^manual-[a-z0-9-]+$/.test(project.id))throw Error('Invalid ID');const at=projects.findIndex(p=>p.id===project.id);if(at<0)projects.push(project);else projects[at]=project;return {ok:true};}if(path==='/api/projects')return {projects};throw Error('Unexpected operation');}`);
const replacement='/@fs'+transport;
await writeFile(config,`export default {root:${JSON.stringify(resolve(repo,'web'))},base:'/',server:{fs:{allow:[${JSON.stringify(repo)}]}},plugins:[{name:'isolated-ui-test-transport',enforce:'pre',transform(code,id){if(id.split('?')[0]===${JSON.stringify(resolve(repo,'web/src/admin-dashboard.js'))})return code.replace("from './icp-client.js'",${JSON.stringify('from '+JSON.stringify(replacement))});}}]};`);
const sample=(name,resourceType,host)=>({name,slug:host.split('.')[0],resourceType,url:'https://'+host+'/',desc:'Public tools and documentation',source:'manual',status:'published',cats:['Infrastructure'],relationship:'unverified',evidenceUrl:'',logoUrl:''});
const fixtures=[sample('Example Cloud','cloud','cloud.example.org'),sample('Example Data','data','data.example.org'),sample('Example Network','network','network.example.org'),sample('Example SDK','developer','sdk.example.org'),sample('Example Wallet','identity','wallet.example.org'),{...sample('Draft resource','other','draft.example.org'),status:'draft'},{...sample('Crawler resource','other','crawler.example.org'),source:'sns'}];
await writeFile(publicPage,`<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/src/style.css"><link rel="stylesheet" href="/src/infrastructure.css"></head><body><main class="wrap" id="app"></main><script type="module">import {renderInfrastructure,mountInfrastructure} from '/src/infrastructure.js';const fixture=${JSON.stringify(fixtures)};const mode=new URL(location.href).searchParams.get('mode')||'ready';const records=mode==='empty'?[]:fixture;const state=['loading','error'].includes(mode)?mode:'ready';document.getElementById('app').innerHTML=renderInfrastructure(records,state);mountInfrastructure(document.getElementById('infrastructure-directory'),records,state);</script></body></html>`);
await writeFile(adminPage,`<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/src/style.css"><link rel="stylesheet" href="/src/admin-dashboard.css"></head><body class="admin-mode"><header><div class="wrap" style="height:72px"><nav class="admin-header-breadcrumb" aria-label="Administrator breadcrumb"><button type="button" id="admin-breadcrumb-home">Admin Dashboard</button><span>/</span><span id="admin-header-section">Overview</span></nav></div></header><main id="app" class="wrap"><div id="admin-dashboard"></div></main><script type="module">import {startAdminDashboard} from '/src/admin-dashboard.js';window.__testUpdates=0;window.addEventListener('catalog:projects-updated',()=>window.__testUpdates++);startAdminDashboard(document.getElementById('admin-dashboard'),{identity:{},transport:'icp'},{initialPanel:'editor'});</script></body></html>`);
const vite=spawn(process.execPath,['node_modules/vite/bin/vite.js','--config',config,'--host','127.0.0.1','--port','5174','--strictPort'],{stdio:'inherit'});let browser;
try{
 for(let i=0;i<100;i++){try{if((await fetch('http://127.0.0.1:5174/infrastructure-preview.html')).ok)break;}catch{}if(i===99)throw Error('Fixture server did not start');await new Promise(r=>setTimeout(r,100));}
 browser=await chromium.launch({headless:true});
 for(const width of [1440,390]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const iconRequests=[];
  await page.route(/^https:\/\/[^/]+\.example\.org\//,route=>{
   const url=new URL(route.request().url());
   if(url.hostname==='cloud.example.org'){
    iconRequests.push(url.pathname);
    // Playwright may suppress /favicon.ico before the request reaches this handler.
    if(url.pathname==='/favicon.ico')return route.fulfill({contentType:'text/html',body:'<html>Not an image</html>'});
    if(url.pathname==='/favicon.svg')return route.fulfill({contentType:'image/svg+xml',body:'<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="16" r="16"/></svg>'});
   }
   return route.abort();
  });
  await page.goto('http://127.0.0.1:5174/infrastructure-preview.html');await page.getByRole('heading',{name:'Explore the Internet Computer Infrastructure',exact:true}).waitFor();
  assert.equal(await page.locator('.catalog-project-card').count(),5);assert.equal(await page.locator('.catalog-vote').count(),0);
  await page.waitForFunction(()=>document.querySelectorAll('.catalog-project-logo').length===1&&document.querySelector('.catalog-project-logo').naturalWidth===32);
  assert.deepEqual(iconRequests.filter(path=>path!=='/favicon.ico'),['/favicon.svg']);
  assert.equal(await page.locator('.catalog-reference-card .logo:not(:has(img)) > svg:visible').count(),4);
  assert.equal(await page.getByRole('link',{name:'Add a resource',exact:true}).count(),0);
  const groups=page.getByRole('group',{name:'Resource categories'});
  assert.deepEqual(await groups.getByRole('button').allTextContents(),['All','Network','Data','Dev Tools','Cloud','Identity & Security']);
  const choose=async name=>{
   await groups.getByRole('button',{name,exact:true}).click();
   assert.equal(await groups.getByRole('button',{pressed:true}).innerText(),name);
  };
  await choose('Data');
  assert.deepEqual(await page.locator('.catalog-project-card h3').allTextContents(),['Example Data']);
  await choose('Cloud');
  assert.deepEqual(await page.locator('.catalog-project-card h3').allTextContents(),['Example Cloud']);
  await choose('Identity & Security');
  assert.deepEqual(await page.locator('.catalog-project-card h3').allTextContents(),['Example Wallet']);
  await choose('Network');
  assert.deepEqual(await page.locator('.catalog-project-card h3').allTextContents(),['Example Network']);
  const search=page.getByRole('searchbox',{name:'Search infrastructure resources'});
  assert.equal((await page.locator('.infra-search').boundingBox()).height,width<=650?36:32);
  await search.fill('sdk.example');
  assert.equal(await page.locator('#infra-count').innerText(),'0 resources');
  await choose('Dev Tools');
  assert.equal(await search.inputValue(),'sdk.example');
  assert.equal(await page.locator('#infra-count').innerText(),'1 resource');
  assert.equal(await page.locator('.catalog-project-card').count(),1);assert.equal(await page.getByRole('link',{name:'Launch app ↗',exact:true}).getAttribute('href'),'https://sdk.example.org/');
  assert.equal(await page.getByRole('link',{name:'View details'}).getAttribute('href'),'#/app/sdk');
  await search.fill('not-present');await page.getByRole('heading',{name:'No resources found'}).waitFor();await page.getByRole('button',{name:'Clear search'}).click();
  assert.equal(await page.locator('.catalog-project-card').count(),1);
  await choose('All');
  assert.equal(await page.locator('.catalog-project-card').count(),5);
  assert.equal(await search.inputValue(),'');
  assert.equal(await page.locator('#infra-count').innerText(),'5 resources');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'Directory overflow at '+width);
  for(const mode of ['empty','loading','error']){await page.goto('http://127.0.0.1:5174/infrastructure-preview.html?mode='+mode);await page.getByRole('heading',{name:mode==='empty'?'Good resources deserve a place here.':mode==='loading'?'Loading resources':'Resources could not be loaded'}).waitFor();assert.equal(await page.locator('.catalog-project-card').count(),0);}
  await page.goto('http://127.0.0.1:5174/resource-admin-preview.html');await page.waitForFunction(()=>document.querySelector('#admin-fields')?.disabled===false);assert.equal(await page.locator('#admin-alert').isVisible(),false);assert.equal(await page.locator('#admin-header-section').textContent(),'Add a Resource');
  const layout=await page.locator('.admin-shell').evaluate(el=>({x:el.getBoundingClientRect().x,width:el.getBoundingClientRect().width,border:getComputedStyle(el).borderRadius}));assert.equal(layout.x,0);assert.equal(layout.width,await page.evaluate(()=>document.body.clientWidth));assert.equal(layout.border,'0px');
  if(width===1440){const side=await page.locator('.admin-sidebar').boundingBox();assert.equal(side.x,0);assert.equal(side.width,308);assert.equal(side.y,await page.locator('header').evaluate(el=>el.getBoundingClientRect().bottom));}

  await page.getByPlaceholder('e.g. OpenCloud').fill('New test resource');await page.getByLabel('Website URL',{exact:false}).fill('https://new.example.org/');await page.getByLabel('Resource category',{exact:true}).selectOption('developer');await page.getByLabel('Status',{exact:true}).selectOption('published');await page.getByRole('button',{name:'Save resource',exact:true}).click();await page.getByText('The listing is published.',{exact:true}).waitFor();
  let saved=await page.evaluate(()=>window.__testProjects.find(p=>p.name==='New test resource'));assert.match(saved.id,/^manual-[0-9a-f]{32}$/);assert.deepEqual(saved.tags,['resource-type:developer']);assert.equal(saved.category,'Infrastructure');assert.equal(saved.status,'published');assert.equal(saved.logoUrl,'');assert.equal(await page.locator('input[name=logoUrl]').count(),0);assert.equal(await page.evaluate(()=>window.__testUpdates),1);
  await page.getByRole('button',{name:'Infrastructure resources',exact:true}).click();assert.equal(await page.locator('#admin-header-section').textContent(),'Infrastructure Resources');await page.locator('#admin-projects .admin-project-row').filter({hasText:'Seeded resource'}).getByRole('button',{name:'Edit →',exact:true}).click();assert.equal(await page.locator('#admin-header-section').textContent(),'Edit Resource');await page.getByLabel('Resource category',{exact:true}).selectOption('identity');await page.getByRole('button',{name:'Save resource',exact:true}).click();await page.getByText('The listing is saved as a draft.',{exact:true}).waitFor();
  saved=await page.evaluate(()=>window.__testProjects.find(p=>p.id==='manual-seeded'));assert.deepEqual(saved.tags,['resource-type:identity','custom-owner-tag']);assert.equal(await page.evaluate(()=>window.__testUpdates),2);
  await page.getByRole('button',{name:'Add a resource',exact:true}).click();assert.equal(await page.getByPlaceholder('e.g. OpenCloud').inputValue(),'');assert.equal(await page.locator('input[name=id]').inputValue(),'');assert.equal(await page.getByLabel('Resource category',{exact:true}).inputValue(),'other');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=document.documentElement.clientWidth+1),'Admin overflow at '+width);
  await page.getByRole('button',{name:'Admin Dashboard',exact:true}).click();assert.equal(await page.locator('#admin-header-section').textContent(),'Overview');
  await page.goto('http://127.0.0.1:5174/resource-admin-preview.html?readonly');await page.getByText('Read-only mode',{exact:true}).waitFor();assert.equal(await page.locator('#admin-alert').isVisible(),true);assert.equal(await page.getByPlaceholder('e.g. OpenCloud').isDisabled(),true);assert.equal(await page.locator('#admin-fields').evaluate(el=>el.disabled),true);
  await page.close();
 }
 console.log('Infrastructure UI: public states, keyword search, safe links, responsive layout and isolated administrator create/edit/publish flows passed.');
}finally{if(browser)await browser.close();vite.kill();await rm(publicPage,{force:true});await rm(adminPage,{force:true});await rm(config,{force:true});await rm(transport,{force:true});}
