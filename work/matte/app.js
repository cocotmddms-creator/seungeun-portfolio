
const ASSETS=null;
const mediaAliases={"final.mp4": "../../assets/media/matte-final.mp4"};
const assetUrl=n=>mediaAliases[n]||(ASSETS?ASSETS[n]:'assets/'+n);
for(const el of document.querySelectorAll('[data-asset]'))el.src=assetUrl(el.dataset.asset);
for(const el of document.querySelectorAll('[data-poster]'))el.poster=assetUrl(el.dataset.poster);
const hero=document.querySelector('#hero-video');
if(matchMedia('(prefers-reduced-motion:reduce)').matches){hero.autoplay=false;hero.pause();}else hero.play().catch(()=>{});
let layerRequest=0;
const layerCache=new Map();
function prepareLayer(file){
 if(!layerCache.has(file)){const image=new Image();image.src=assetUrl(file);layerCache.set(file,image.decode().then(()=>image).catch(error=>{layerCache.delete(file);throw error;}));}
 return layerCache.get(file);
}
document.querySelectorAll('[data-layer]').forEach(button=>{
 button.addEventListener('pointerenter',()=>prepareLayer(button.dataset.layer).catch(()=>{}),{once:true});
 button.addEventListener('click',async()=>{
  const request=++layerRequest,stage=document.querySelector('.layer-stage');stage.setAttribute('aria-busy','true');
  try{
   const image=await prepareLayer(button.dataset.layer);if(request!==layerRequest)return;
   const current=document.querySelector('#layer-image');current.src=image.src;current.alt=button.dataset.title;
   document.querySelectorAll('[data-layer]').forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  }catch{}finally{if(request===layerRequest)stage.removeAttribute('aria-busy');}
 });
});
document.querySelectorAll('[data-comparison]').forEach(el=>el.querySelector('input').addEventListener('input',e=>el.style.setProperty('--split',e.target.value+'%')));
const focusFiles={full:['stage-13.webp','stage-14.webp'],character:['focus-character-before.webp','focus-character-after.webp'],foreground:['focus-foreground-before.webp','focus-foreground-after.webp']};
document.querySelectorAll('[data-focus]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-focus]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let f=focusFiles[b.dataset.focus];document.querySelector('#focus-before').src=assetUrl(f[0]);document.querySelector('#focus-after').src=assetUrl(f[1]);document.querySelector('#focus-pair').classList.toggle('is-cropped',b.dataset.focus!=='full');for(let im of document.querySelectorAll('#focus-pair img')){im.width=b.dataset.focus==='full'?1920:480;im.height=b.dataset.focus==='full'?1080:300;}}));
const imageDialog=document.querySelector('#image-dialog'),largeImage=document.querySelector('#large-image'),videoDialog=document.querySelector('#video-dialog'),largeVideo=document.querySelector('#large-video');let trigger=null,heroWasPlaying=false;
function lock(){document.body.classList.add('modal-open');heroWasPlaying=!hero.paused;hero.pause();}
function unlock(){document.body.classList.remove('modal-open');if(heroWasPlaying)hero.play().catch(()=>{});if(trigger)trigger.focus({preventScroll:true});}
document.querySelectorAll('[data-inspect]').forEach(b=>b.addEventListener('click',()=>{trigger=b;let im=b.querySelector('img');largeImage.src=im.src;largeImage.alt=im.alt;document.querySelector('#image-title').textContent=im.alt;imageDialog.classList.remove('zoomed');document.querySelector('#image-zoom').textContent='원본 크기';lock();imageDialog.showModal();}));
document.querySelector('#image-close').addEventListener('click',()=>imageDialog.close());imageDialog.addEventListener('close',unlock);
document.querySelector('#image-zoom').addEventListener('click',e=>{let zoomed=imageDialog.classList.toggle('zoomed');e.target.textContent=zoomed?'화면에 맞춤':'원본 크기';let st=imageDialog.querySelector('.lightbox-stage');st.scrollLeft=0;st.scrollTop=0;});
function playFinal(e){trigger=e.currentTarget;lock();largeVideo.src=hero.src;largeVideo.currentTime=0;videoDialog.showModal();largeVideo.play().catch(()=>{});}
document.querySelector('#open-player').addEventListener('click',playFinal);document.querySelector('#play-final').addEventListener('click',playFinal);
document.querySelector('#video-close').addEventListener('click',()=>videoDialog.close());videoDialog.addEventListener('close',()=>{largeVideo.pause();unlock();});
document.querySelector('#native-fullscreen').addEventListener('click',()=>{if(videoDialog.requestFullscreen)videoDialog.requestFullscreen().catch(()=>{});else if(largeVideo.webkitEnterFullscreen)largeVideo.webkitEnterFullscreen();});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)e.target.pause();}),{threshold:.05});document.querySelectorAll('video:not(#large-video)').forEach(v=>io.observe(v));
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video').forEach(v=>v.pause());});
