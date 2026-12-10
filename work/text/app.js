
const ASSETS=null;
const CASES=[{"id":1,"title":"상단 게임명","frame":1,"box":[560,110,1340,410],"clean":"test_noClean_v001.webp","text":"text_v001.webp","context":"정면 구도 · 상단 게임명","original":"case-1-original.webp","final":"case-1-final.webp"},{"id":2,"title":"측면 요금","frame":1,"box":[0,700,260,840],"clean":"Clean_v002.webp","text":"text_v002.webp","context":"정면 구도 · 왼쪽 요금 안내","original":"case-2-original.webp","final":"case-2-final.webp"},{"id":3,"title":"시간 제한 안내","frame":1,"box":[750,640,1515,870],"clean":"Clean_v003.webp","text":"text_v003.webp","context":"정면 구도 · 시간 제한 안내","original":"case-3-original.webp","final":"case-3-final.webp"},{"id":4,"title":"1회 요금","frame":1,"box":[550,780,1140,945],"clean":"Clean_v004.webp","text":"text_v004.webp","context":"정면 구도 · 1회 요금 안내","original":"case-4-original.webp","final":"case-4-final.webp"},{"id":5,"title":"2인 조작 안내","frame":280,"box":[0,220,450,435],"clean":"Clean_v005.webp","text":"text_v005.webp","context":"측면 구도 · 2인 조작 안내","original":"case-5-original.webp","final":"case-5-final.webp"},{"id":6,"title":"소지품 안내","frame":280,"box":[45,365,535,700],"clean":"Clean_v006.webp","text":"text_v006.webp","context":"측면 구도 · 소지품 안내","original":"case-6-original.webp","final":"case-6-final.webp"}];
const mediaAliases={"text-original.mp4": "../../assets/media/text-original.mp4", "text-final.mp4": "../../assets/media/text-final.mp4", "text-clean-no-shadow.mp4": "../../assets/media/text-clean-no-shadow.mp4"};
const assetUrl=n=>mediaAliases[n]||(ASSETS?ASSETS[n]:'assets/'+n);
for(const el of document.querySelectorAll('[data-asset]'))el.src=assetUrl(el.dataset.asset);
for(const el of document.querySelectorAll('[data-poster]'))el.poster=assetUrl(el.dataset.poster);
const hero=document.querySelector('#hero-video'),pause=document.querySelector('#hero-pause');
function updatePause(){pause.textContent=hero.paused?'재생':'일시정지';pause.setAttribute('aria-label','미리보기 '+(hero.paused?'재생':'일시정지'));}
hero.addEventListener('pause',updatePause);hero.addEventListener('play',updatePause);pause.addEventListener('click',()=>hero.paused?hero.play().catch(()=>{}):hero.pause());
if(matchMedia('(prefers-reduced-motion:reduce)').matches){hero.autoplay=false;hero.pause();}else hero.play().catch(updatePause);
document.querySelectorAll('[data-comparison]').forEach(el=>el.querySelector('input').addEventListener('input',e=>el.style.setProperty('--split',e.target.value+'%')));
document.querySelectorAll('[data-scene]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-scene]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let side=b.dataset.scene==='side',f=side?'280':'001',name=side?'측면':'정면';let before=document.querySelector('#compare-before'),after=document.querySelector('#compare-after');before.src=assetUrl('original-'+f+'.webp');after.src=assetUrl('final-'+f+'.webp');before.alt=name+' 구도의 한국어 원본';after.alt=name+' 구도의 일본어 교체 최종본';document.querySelector('#compare-caption').textContent=name+' 구도 · 동일 프레임 비교. 경계선을 움직여 확인할 수 있습니다.';}));
let caseGeneration=0;
async function pickCase(c){
 let generation=++caseGeneration,grid=document.querySelector('.source-grid');grid.setAttribute('aria-busy','true');
 try{
  let kinds=['original','clean','text','final'];
  let prepared=await Promise.all(kinds.map(async k=>{let im=new Image();im.src=assetUrl(c[k]);await im.decode();im.id='source-'+k;im.classList.toggle('rotate-left',c.id===2&&k==='clean');im.alt=c.title+' · '+({original:'원본 영역',clean:'Photoshop 클린 패치',text:'일본어 문구 소스',final:'최종 합성 영역'})[k];return im;}));
  if(generation!==caseGeneration)return;
  prepared.forEach(im=>{const old=document.querySelector('#'+im.id);old.parentElement.classList.toggle('rotation-frame',im.classList.contains('rotate-left'));old.replaceWith(im);});
  document.querySelector('#source-context').textContent=c.context;
  document.querySelector('#original-info').textContent='원본 영상 · '+c.frame+'프레임';
  document.querySelector('#final-info').textContent='최종 영상 · '+c.frame+'프레임';
  document.querySelector('#clean-info').textContent=c.clean.replace('.webp','');
  document.querySelector('#text-info').textContent=c.text.replace('.webp','')+' · 투명 배경';
 }catch(error){if(generation===caseGeneration)document.querySelector('#source-context').textContent='이미지를 불러오지 못했습니다. 안내문을 다시 선택해 주세요.';}
 finally{if(generation===caseGeneration)grid.removeAttribute('aria-busy');}
}
pickCase(CASES[0]);
document.querySelectorAll('[data-case]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-case]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));pickCase(CASES.find(c=>c.id===Number(b.dataset.case)));}));
document.querySelectorAll('[data-tone]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-tone]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));let f=b.dataset.tone;for(let k of ['original','final']){let im=document.querySelector('#tone-'+k);im.src=assetUrl('tone-'+f+'-'+k+'.webp');im.alt=f+'프레임 '+(k==='original'?'원본':'최종 합성')+'의 종이 겹침과 음영';}document.querySelector('#tone-original-caption').textContent='원본 · '+f+'프레임.';document.querySelector('#tone-final-caption').textContent='문구 교체와 밝기 조정을 마친 최종 합성 · '+f+'프레임.';}));
const imageDialog=document.querySelector('#image-dialog'),largeImage=document.querySelector('#large-image'),videoDialog=document.querySelector('#video-dialog'),largeVideo=document.querySelector('#large-video');let trigger=null,heroWasPlaying=false;
function lock(){document.body.classList.add('modal-open');heroWasPlaying=!hero.paused;hero.pause();}
function unlock(){document.body.classList.remove('modal-open');if(heroWasPlaying)hero.play().catch(()=>{});if(trigger)trigger.focus({preventScroll:true});}
document.querySelectorAll('[data-inspect]').forEach(b=>b.addEventListener('click',()=>{trigger=b;let im=b.querySelector('img');largeImage.src=im.src;largeImage.alt=im.alt;largeImage.classList.toggle('rotate-left',im.classList.contains('rotate-left'));largeImage.parentElement.classList.toggle('rotation-frame',im.classList.contains('rotate-left'));document.querySelector('#image-title').textContent=im.alt;imageDialog.classList.remove('zoomed');document.querySelector('#image-zoom').textContent='원본 크기';let alpha=b.classList.contains('alpha-background');imageDialog.querySelector('.lightbox-stage').classList.toggle('alpha-background',alpha);lock();imageDialog.showModal();}));
document.querySelector('#image-close').addEventListener('click',()=>imageDialog.close());imageDialog.addEventListener('close',unlock);
document.querySelector('#image-zoom').addEventListener('click',e=>{let z=imageDialog.classList.toggle('zoomed');e.target.textContent=z?'화면에 맞춤':'원본 크기';let st=imageDialog.querySelector('.lightbox-stage');st.scrollLeft=0;st.scrollTop=0;});
function playFinal(e){trigger=e.currentTarget;lock();largeVideo.src=hero.src;largeVideo.currentTime=0;videoDialog.showModal();largeVideo.play().catch(()=>{});}
document.querySelector('#open-player').addEventListener('click',playFinal);document.querySelector('#play-final').addEventListener('click',playFinal);document.querySelector('#video-close').addEventListener('click',()=>videoDialog.close());videoDialog.addEventListener('close',()=>{largeVideo.pause();unlock();});
document.querySelector('#native-fullscreen').addEventListener('click',()=>{if(videoDialog.requestFullscreen)videoDialog.requestFullscreen().catch(()=>{});else if(largeVideo.webkitEnterFullscreen)largeVideo.webkitEnterFullscreen();});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)e.target.pause();}),{threshold:.05});document.querySelectorAll('video:not(#large-video)').forEach(v=>io.observe(v));document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video').forEach(v=>v.pause());});
