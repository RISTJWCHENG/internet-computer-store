import origins from '../../config/launch-origins.json' with {type:'json'};

const installed=()=>navigator.standalone===true||matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
let viewer=null;
export function closeViewer(){
 viewer?.close();
}

// Keep the original anchor for modified clicks, unsupported browsers and sites
// that require a top-level context. Only reviewed landing pages can be framed.
export function launchShortcut(event){
 const link=event.target.closest('a.home-icon');
 if(!link||event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.altKey||event.shiftKey)return;
 const url=new URL(link.href);
 if(!origins.includes(url.origin)||url.href!==url.origin+'/'||!window.HTMLDialogElement?.prototype.showModal)return;
 event.preventDefault();
 if(viewer)return;
 const panel=document.createElement('dialog');
 viewer=panel;
 panel.className='home-viewer';
 panel.setAttribute('aria-label',link.getAttribute('aria-label'));
 panel.innerHTML=`<div class="viewer-actions">
   <a target="_blank" rel="noopener noreferrer" aria-label="Open original site" title="Open original site">
    <span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>
   </a>
   <button type="button" aria-label="Back to My DApp Home" title="Back to My DApp Home">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>
   </button>
  </div>
  <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox" referrerpolicy="no-referrer"></iframe>`;
 const frame=panel.querySelector('iframe');
 const original=panel.querySelector('a');
 original.href=url.href;
 original.querySelector('span').textContent=url.hostname;
 original.setAttribute('aria-label','Open '+url.hostname+' in browser');
 frame.title=url.hostname;
 panel.querySelector('button').onclick=()=>panel.close();
 document.body.append(panel);
 panel.showModal();
 frame.src=url.href;
 const root=document.documentElement;
 const useFullscreen=!installed()&&document.fullscreenEnabled&&root.requestFullscreen;
 const onExit=()=>{if(!document.fullscreenElement)panel.close()};
 if(useFullscreen){
  root.requestFullscreen({navigationUI:'hide'}).then(()=>{
   if(!panel.open){if(document.fullscreenElement===root)document.exitFullscreen();return}
   document.addEventListener('fullscreenchange',onExit);
  }).catch(()=>{}); // Keep the viewport-sized viewer if the browser declines.
 }
 panel.addEventListener('close',()=>{
  document.removeEventListener('fullscreenchange',onExit);
  if(useFullscreen&&document.fullscreenElement===root)document.exitFullscreen().catch(()=>{});
  panel.remove();
  viewer=null;
 },{once:true});
}

export function showInstallGuide(){
 const guide=document.createElement('dialog');
 guide.className='home-install-guide';
 const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 guide.innerHTML=`<h2 id="install-title">Add to Home Screen</h2>
  <p>Launch your DApp Home without browser toolbars.</p>
  <ol>${apple?
   '<li>In Safari, tap <b>Share</b>, then <b>Add to Home Screen</b>.</li><li>Turn on <b>Open as Web App</b> if shown, then tap <b>Add</b>.</li>':
   '<li>Open this page in Chrome and tap the <b>⋮</b> menu.</li><li>Choose <b>Add to Home screen</b>, then <b>Install</b> if available.</li>'}
   <li>Open <b>IC Store</b> from your phone’s home screen and sign in if prompted.</li>
  </ol>
  <p>Compatible apps open here. Other apps open on their own sites and may show browser controls.</p>
  <button type="button" class="ms-primary">Got it</button>`;
 guide.querySelector('button').onclick=()=>guide.close();
 guide.setAttribute('aria-labelledby','install-title');
 guide.addEventListener('close',()=>guide.remove(),{once:true});
 document.body.append(guide);
 guide.showModal();
}
export const canShowInstallGuide=()=>!installed()&&!!window.HTMLDialogElement?.prototype.showModal;
