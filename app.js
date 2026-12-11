'use strict';
const $=selector=>document.querySelector(selector);
const highResolutionFiles=new Set(['fx-final-4k','fx-gallery-4k']);
const supportsAV1=document.createElement('video').canPlayType('video/mp4; codecs="av01.0.12M.08"')==='probably';
const asset=name=>`assets/media/${name}${supportsAV1&&highResolutionFiles.has(name)?'.av1':''}.mp4`;
// Both FX encodes run at 24000/1001 fps. Keep the comparison sources untrimmed.
const finalPlaybackStart=file=>['fx-final-4k','fx-gallery-4k'].includes(file)?1001/24000:0;
const playbackAsset=file=>asset(file)+(finalPlaybackStart(file)?`#t=${finalPlaybackStart(file)}`:'');
const poster=name=>`assets/posters/${name}.jpg`;
const playSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z"/></svg>';
const pauseSVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';
const projects=[
 {id:'matte',file:'matte-final',tools:'Nuke / Photoshop / HxField',comparisons:[]},
 {id:'text',file:'text-final',tools:'Nuke / Photoshop',comparisons:[{before:'text-original',after:'text-final',label:'original'},{before:'text-clean',after:'text-final',label:'cleanup'},{before:'text-clean-no-shadow',after:'text-final',label:'cleanupNoShadow'}]},
 {id:'clocks',file:'clocks-final',tools:'Maya / Arnold / Substance 3D Painter / Nuke / Photoshop',comparisons:[{before:'clocks-original',after:'clocks-final',label:'firstShot'}]},
 {id:'roto',file:'roto-final',tools:'Nuke',comparisons:[{before:'roto-compare-original',after:'roto-compare-final',label:'original',ratio:2/3}]},
 {id:'fx',file:'fx-final-4k',poster:'fx-4k',galleryFile:'fx-gallery-4k',galleryPoster:'fx-gallery-4k',tools:'Unreal Engine / Nuke / Photoshop',comparisons:[{before:'fx-original-native',after:'fx-final-4k',label:'original'}]}
];
projects.forEach(project=>{project.galleryFile='home-previews/'+project.id;});
const gallerySequence=[0,2,4,1,3];
const galleryClipMilliseconds=1600;
let galleryAdvanceTimer=0;
Object.entries(copy).forEach(([language,locale])=>{locale.categories=projects.map(project=>window.DetailProjectNavigation.names[language][project.id]);});
$('#gallery-pagination').innerHTML=projects.map((project,index)=>`<button type="button" class="gallery-dot" data-project-index="${index}"><span aria-hidden="true"></span></button>`).join('');
let language='ko';try{const stored=localStorage.getItem('sk-language');if(copy[stored])language=stored;}catch{}
const queryLanguage=new URLSearchParams(location.search).get('lang');if(copy[queryLanguage])language=queryLanguage;
const t=()=>copy[language];
const timecode=window.formatPlaybackTime;
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let selected=Math.max(0,projects.findIndex(p=>p.id===new URLSearchParams(location.search).get('project'))),detailIndex=0,currentView='',galleryToken=0,comparisonToken=0,comparisonIndex=0,comparisonDuration=0;
let comparisonPlaybackToken=0;
let wheelGuard=0,wheelAmount=0,wheelLast=0,ignoreClickUntil=0;
let returnWheelAmount=0,returnWheelLast=0;
let playerFocus=null,closingPlayer=false,enteredFullscreen=false,secondComparison=null,comparisonRAF=0;
let openingActive=document.documentElement.classList.contains('intro-pending'),openingTimer=0;
const detailScroll=new Map();
const processVideoObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{entry.target.dataset.inView=String(entry.isIntersecting);});syncProcessPlayback();},{threshold:.15});
function syncProcessPlayback(){
 document.querySelectorAll('.roto-process-video').forEach(video=>{
  if(currentView==='detail'&&!document.hidden&&!$('#fullscreen-player').open&&!$('#image-lightbox').open&&video.dataset.inView==='true'){video.muted=true;video.play().catch(()=>{});}else video.pause();
 });
}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.08,rootMargin:'0px 0px -15px 0px'});
function observeContent(reset=false){document.querySelectorAll('.reveal').forEach(el=>{if(reset)el.classList.remove('is-visible');if(!el.classList.contains('is-visible'))observer.observe(el);});}
function stopComparison(){
 comparisonPlaybackToken++;
 cancelAnimationFrame(comparisonRAF);
 $('#comparison-before').pause();$('#comparison-after').pause();secondComparison?.stop();updateComparisonControls();
}
function pairLabel(pair){return pair.stage===undefined?t()[pair.label]:t().stages[pair.stage];}
function setRouteURL(view,index){
 const hash=view==='detail'?`#work/${projects[index].id}`:view==='home'?'#home':`#${view}`;
 if(location.hash!==hash)history.pushState({view,index},'',location.pathname+location.search+hash);
}
function readRoute(){
 const path=location.hash.slice(1);
 if(path.startsWith('work/')){const index=projects.findIndex(p=>p.id===path.slice(5));return {view:index>=0?'detail':'home',index:Math.max(index,0)};}
 return {view:path==='contact'?'about':path==='about'?'about':'home',index:selected};
}
function navigate(view,index=selected,{push=true,restore=false}={}){
 if(view==='detail'&&['matte','text','clocks'].includes(projects[index].id)){location.assign(`work/${projects[index].id}/?lang=${language}&v=48`);return;}
 if(currentView==='detail')detailScroll.set(detailIndex,window.scrollY);
 if(currentView===view&&(view!=='detail'||detailIndex===index))return;
 stopComparison();comparisonToken++;secondComparison?.reset();
 if(push)setRouteURL(view,index);
 currentView=view;
 wheelAmount=0;returnWheelAmount=0;
 if(view==='detail'){detailIndex=index;selected=index;}
 document.body.dataset.view=view;
 $('#gallery').hidden=view!=='home';$('#detail-page').hidden=view!=='detail';$('#profile-page').hidden=view!=='about';
 if(view!=='home'&&openingActive)finishOpening();
 if(view==='detail'){
  buildDetail();if(projects[index].comparisons.length)loadComparison(0,false);
  const y=restore?(detailScroll.get(index)||0):0;
  window.scrollTo({top:y,behavior:'instant'});
 }else{
  window.scrollTo({top:0,behavior:'instant'});
  if(view==='home'){updateGallery();wheelGuard=performance.now()+450;}
 }
 updateCopy();observeContent(true);
}
function openDetail(){if(currentView!=='home'||openingActive)return;navigate('detail',selected);wheelGuard=performance.now()+430;}
function stopGalleryAdvance(){clearTimeout(galleryAdvanceTimer);galleryAdvanceTimer=0;}
function queueGalleryAdvance(){
 const video=$('#gallery-video');
 if(galleryAdvanceTimer||currentView!=='home'||document.hidden||video.paused||video.readyState<3||$('#gallery').classList.contains('is-changing'))return;
 galleryAdvanceTimer=setTimeout(()=>{galleryAdvanceTimer=0;if(currentView==='home'&&!document.hidden&&!video.paused)moveGallery(1);},galleryClipMilliseconds);
}
function syncGalleryPlayback(){
 syncProcessPlayback();
 const video=$('#gallery-video');
 if(currentView==='home'&&window.scrollY<innerHeight&&!$('#fullscreen-player').open&&!$('#showreel-dialog').open&&!document.hidden){video.muted=true;video.play().then(queueGalleryAdvance).catch(()=>{});}else{stopGalleryAdvance();video.pause();}
}
function updateGallery(){
 const p=projects[selected],video=$('#gallery-video'),file=p.galleryFile||p.file;
 $('#gallery').dataset.project=p.id;
 if(video.dataset.file!==file){video.pause();video.dataset.file=file;video.dataset.startTime=String(finalPlaybackStart(file));video.loop=false;video.poster=poster(p.galleryPoster||p.poster||p.id);video.src=playbackAsset(file);video.load();}
 video.setAttribute('aria-label',t().categories[selected]);$('#gallery-count').textContent=`${selected+1} / ${projects.length}`;
 $('#gallery-pagination').setAttribute('aria-label',t().galleryLabel);
 document.querySelectorAll('[data-project-index]').forEach(button=>{
  const index=Number(button.dataset.projectIndex);
  button.setAttribute('aria-label',`${t().categories[index]} · ${index+1} / ${projects.length}`);
  if(index===selected)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');
 });
 $('#gallery-open').setAttribute('aria-label',t().categories[selected]);
 syncGalleryPlayback();
}
function moveGallery(delta){
 if($('#gallery').classList.contains('is-changing'))return;
 const position=gallerySequence.indexOf(selected);
 selectGallery(gallerySequence[(position+delta+gallerySequence.length)%gallerySequence.length],delta);
}
function selectGallery(index,direction=index-selected){
 if(currentView!=='home'||openingActive)return;
 if(index===selected)return;
 stopGalleryAdvance();
 selected=index;
 const token=++galleryToken,gallery=$('#gallery');gallery.style.setProperty('--slide-shift',`${direction>0?14:-14}px`);gallery.classList.add('is-changing');
 window.setTimeout(()=>{
  if(token!==galleryToken)return;
  updateGallery();
  if(token===galleryToken)gallery.classList.remove('is-changing');
 },reduced()?0:110);
}
function image(name,alt,wide=false){return `<img src="${poster(name)}" alt="${alt}" loading="lazy" width="${wide?1920:1200}" height="${wide?1080:675}">`;}
function videoPoster(file,cover,label){return `<div><button type="button" class="process-video" data-video="${file}" aria-label="${label} · ${t().play}">${image(cover,label,true)}<span class="play-mark"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 10 7-10 7z"/></svg></span></button><p class="process-caption">${label}</p></div>`;}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function processImages(images,options={}){
 const zoom={ko:'이미지 크게 보기',ja:'画像を拡大',en:'Enlarge image'}[language];
 return `<div class="case-images${images.length>1?' case-pair':''}${options.compact?' case-compact':''}${options.columns===3?' case-triple':''}${options.narrow?' case-narrow':''}">${images.map(([src,caption],i)=>`<figure class="case-figure${options.wideLast&&i===images.length-1?' case-wide':''}"><button type="button" class="case-image" data-process-image="${src}" data-caption="${escapeHTML(caption)}" aria-label="${zoom} · ${escapeHTML(caption)}"><img src="${src}" alt="${escapeHTML(caption)}" width="${caseImageSizes[src][0]}" height="${caseImageSizes[src][1]}" loading="lazy" decoding="async"></button><figcaption>${escapeHTML(caption)}</figcaption></figure>`).join('')}</div>`;
}
function buildProcess(){
 processVideoObserver.disconnect();document.querySelectorAll('.roto-process-video').forEach(video=>video.pause());
 const steps=caseStudies[language][projects[detailIndex].id].flatMap(step=>step.groups?step.groups.map(group=>({...group})):step);
 $('#detail-eyebrow').textContent={matte:'Matte painting / 3D projection',text:'Cleanup / Text replacement',clocks:'Live action & CG compositing',roto:'Rotoscoping',fx:'FX compositing'}[projects[detailIndex].id];
 const launch={ko:'3D 뷰어 열기',ja:'3Dビューアを開く',en:'Open 3D viewer'}[language];
 $('#process-content').innerHTML=steps.map((step,index)=>{
  const words=`<div class="case-copy"><h3>${escapeHTML(step.title)}</h3>${step.body.map(p=>`<p>${escapeHTML(p)}</p>`).join('')}</div>`;
  let media='';
  if(step.type==='model')media=`<div class="model-embed"><iframe src="model/?lang=${language}" title="${escapeHTML(step.title)}" loading="lazy" allow="fullscreen" allowfullscreen></iframe></div><a class="model-link" href="model/?lang=${language}" target="_blank" rel="noopener">${launch}</a>`;
  else if(step.groups)media=step.groups.map(group=>`<div class="case-substep"><div class="case-copy"><h4>${escapeHTML(group.title)}</h4>${group.body.map(p=>`<p>${escapeHTML(p)}</p>`).join('')}</div>${processImages(group.images,group)}</div>`).join('');
  else media=processImages(step.images,step);
  if(projects[detailIndex].id==='fx'&&step.images?.some(([src])=>src.includes('process-fx-elements-detail'))){
    media='<div class="fx-process-grid">'+['fx_ex','confetti','fx_spark','38_comp'].map(file=>`<video src="assets/media/fx-process/${file}-cropped.mp4" aria-label="${escapeHTML({fx_ex:'Explosion',confetti:'Confetti',fx_spark:'Sparks','38_comp':'Composite'}[file])}" autoplay muted loop playsinline preload="metadata"></video>`).join('')+'</div>';
  }
  if(step.extra==='rotoVideos')media=`<div class="process-pair roto-process-pair">${[['roto-splines-v008',t().splines,'splines'],['roto-matte',t().alpha,'alpha']].map(([file,label,kind])=>`<figure class="case-figure"><div class="roto-process-frame"><video class="roto-process-video roto-process-${kind}" src="${asset(file)}" poster="${poster(file)}" aria-label="${escapeHTML(label)}" autoplay muted loop playsinline preload="metadata"></video></div><figcaption>${escapeHTML(label)}</figcaption></figure>`).join('')}</div>`;
  return `<section id="process-${projects[detailIndex].id}-${index}" class="case-step detail-stage reveal">${words}${media}</section>`;
 }).join('');
 document.querySelectorAll('.roto-process-video').forEach(video=>{video.muted=true;processVideoObserver.observe(video);});
 const nav=$('#detail-toc');
 const labels={
  ko:{fx:['클린업','혈관 표현','FX 제작','빛','컨페티 깊이','컨페티 그림자','마무리']},
  ja:{fx:['クリーンアップ','血管表現','FX制作','光','コンフェッティの奥行き','コンフェッティの影','仕上げ']},
  en:{fx:['Cleanup','Veins','FX creation','Light','Confetti depth','Confetti shadows','Finishing']}
 };
 nav.innerHTML=`<a href="#final-comparison">${escapeHTML(t().comparison)}</a>`+steps.map((step,i)=>`<a href="#process-${projects[detailIndex].id}-${i}">${escapeHTML(labels[language][projects[detailIndex].id]?.[i]||step.title)}</a>`).join('');
 nav.setAttribute('aria-label',t().process);
 window.DetailNavigation.mount(nav,{updateHash:false});
 window.DetailStages.refresh();
}
let imageFocus=null;
function closeImage(){const dialog=$('#image-lightbox');if(dialog.open)dialog.close();document.body.classList.remove('image-open');if(imageFocus?.isConnected)imageFocus.focus({preventScroll:true});}
function openImage(button){imageFocus=button;const dialog=$('#image-lightbox');$('#lightbox-image').src=button.dataset.processImage;$('#lightbox-image').alt=button.dataset.caption;$('#lightbox-caption').textContent=button.dataset.caption;dialog.classList.remove('is-zoomed');$('#lightbox-zoom').textContent='100%';$('#lightbox-zoom').setAttribute('aria-pressed','false');dialog.showModal();document.body.classList.add('image-open');}

function buildDetail(){
 window.DetailProjectNavigation.mount($('#detail-play'),projects[detailIndex].id,language);
 comparisonIndex=0;
 $('.comparison-section').hidden=detailIndex===0;$('#matte-breakdown-section').hidden=detailIndex!==0;$('#second-shot-section').hidden=detailIndex!==2;
 if(detailIndex===2)secondComparison.load('clocks-second-original','clocks-second-final');
 $('#detail-heading').textContent=t().categories[detailIndex];$('#detail-summary').textContent=t().descriptions[detailIndex];$('#detail-role').textContent=t().roleValues[detailIndex];$('#detail-period').textContent=t().periodValues[detailIndex];$('#detail-tools').textContent=projects[detailIndex].tools;
 $('#detail-position').textContent=`${detailIndex+1} / ${projects.length}`;
 $('#detail-preview').poster=poster(projects[detailIndex].poster||projects[detailIndex].id);$('#detail-preview').src=playbackAsset(projects[detailIndex].file);$('#detail-preview').dataset.startTime=String(finalPlaybackStart(projects[detailIndex].file));$('#detail-preview').loop=finalPlaybackStart(projects[detailIndex].file)===0;
 $('#detail-poster').src=poster(projects[detailIndex].poster||projects[detailIndex].id);$('#detail-poster').alt=t().categories[detailIndex];$('#detail-play').setAttribute('aria-label',`${t().categories[detailIndex]} · ${t().fullscreen}`);
 buildProcess();$('#comparison-wipe').value='50';updateWipe();
 window.DetailOverview.enter();
}
function updateCopy(){
 document.querySelectorAll('[data-home-tool]').forEach(link=>{const url=new URL(link.getAttribute('href'),location.href);url.searchParams.set('lang',language);link.href=url.href;});
 document.querySelectorAll('[data-home-project]').forEach(link=>{link.textContent=t().categories[Number(link.dataset.homeProject)];});
 document.documentElement.lang=language;
 document.title=`SEUNGEUN KIM — ${currentView==='detail'?t().categories[detailIndex]:'Compositing Portfolio'}`;
 document.querySelectorAll('[data-copy]').forEach(el=>{if(t()[el.dataset.copy]!==undefined)el.textContent=t()[el.dataset.copy];});
 document.querySelectorAll('[data-lang]').forEach(el=>{if(el.dataset.lang===language)el.setAttribute('aria-current','true');else el.removeAttribute('aria-current');});
 $('.main-nav').setAttribute('aria-label',t().navigation);$('.language-nav').setAttribute('aria-label',t().languageLabel);$('#gallery').setAttribute('aria-label',t().galleryLabel);
 $('.edge-left').setAttribute('aria-label',t().previous);$('.edge-right').setAttribute('aria-label',t().next);$('#comparison-stage').setAttribute('aria-label',t().compareStage);$('#comparison-before').setAttribute('aria-label',t().original);$('#comparison-after').setAttribute('aria-label',t().final);$('#comparison-seek').setAttribute('aria-label',t().seekLabel);$('#comparison-wipe').setAttribute('aria-label',t().wipeLabel);$('#comparison-toggle').setAttribute('aria-label',t().comparePlay);$('#fullscreen-player').setAttribute('aria-label',t().fullscreen);
 updateGallery();
 if(currentView==='detail'){
  window.DetailProjectNavigation.mount($('#detail-play'),projects[detailIndex].id,language);
  $('#detail-heading').textContent=t().categories[detailIndex];$('#detail-summary').textContent=t().descriptions[detailIndex];$('#detail-role').textContent=t().roleValues[detailIndex];$('#detail-period').textContent=t().periodValues[detailIndex];$('#detail-poster').alt=t().categories[detailIndex];$('#detail-play').setAttribute('aria-label',`${t().categories[detailIndex]} · ${t().fullscreen}`);
  const pairs=projects[detailIndex].comparisons;
  if(pairs.length){
   $('#stage-label').hidden=pairs.length<=1;
   $('#comparison-stage').innerHTML=pairs.map((p,i)=>`<option value="${i}">${pairLabel(p)}</option>`).join('');$('#comparison-stage').value=String(comparisonIndex);
   $('#comparison-before-label').textContent=detailIndex===2?t().original:pairLabel(pairs[comparisonIndex]);
  }
  $('#matte-breakdown-play').setAttribute('aria-label',`${t().categories[0]} · ${t().breakdown} · ${t().play}`);
  const previous=(detailIndex+projects.length-1)%projects.length,next=(detailIndex+1)%projects.length;
  $('#next-project-name').textContent=t().categories[next];$('#previous-project-name').textContent=t().categories[previous];
  for(const [id,index] of [['previous-project',previous],['next-project',next]]){
    const project=projects[index].id;
    $('#'+id).href=['matte','text','clocks'].includes(project)?`work/${project}/?lang=${language}&v=48`:`?lang=${language}&v=48#work/${project}`;
  }
 }
 if(currentView==='detail'&&detailIndex===2)$('#comparison-heading').textContent=`${t().firstShot} · ${t().comparison}`;
 $('#second-shot-play').setAttribute('aria-label',`${t().secondShot} · ${t().play}`);
 if(currentView==='detail')window.DetailText.refresh($('#detail-page'));
 secondComparison?.updateText();updateWipe();updateComparisonControls();
}
function loadVideo(v,file){return window.loadSeekableVideo(v,asset(file));}

async function loadComparison(index,preserve=true){
 const token=++comparisonToken;comparisonIndex=index;const pair=projects[detailIndex].comparisons[index];
 const before=$('#comparison-before'),after=$('#comparison-after');const oldTime=preserve?after.currentTime||0:0;
 stopComparison();$('#comparison-seek').scrubber?.cancel();comparisonDuration=0;$('#comparison-seek').disabled=true;$('#comparison-toggle').disabled=true;$('#comparison-status').hidden=false;$('#comparison-status').textContent=t().loading;
 const ratio=pair.ratio||16/9;$('#comparison-frame').style.aspectRatio=String(ratio);$('#comparison-frame').style.maxWidth=pair.ratio?'min(100%, 52vh)':'1180px';
 try{
  await Promise.all([loadVideo(before,pair.before),loadVideo(after,pair.after)]);
  if(token!==comparisonToken||currentView!=='detail')return;
  comparisonDuration=Math.min(before.duration,after.duration);after.currentTime=Math.min(oldTime,Math.max(0,comparisonDuration-.05));syncComparison(true);
  $('#comparison-seek').max=String(comparisonDuration);$('#comparison-seek').disabled=false;$('#comparison-toggle').disabled=false;$('#comparison-status').hidden=true;updateCopy();comparisonAutoplay.refresh();
 }catch{if(token===comparisonToken){$('#comparison-status').textContent=t().videoError;$('#comparison-status').hidden=false;}}
}
function syncComparison(force=false){
 const a=$('#comparison-after'),b=$('#comparison-before');if(!Number.isFinite(b.duration))return;
 const target=Math.min(Math.max(0,b.duration-.001),a.currentTime||0);const drift=Math.abs(b.currentTime-target);if(force?drift>.001:!b.seeking&&drift>.08)b.currentTime=target;
}
function followComparison(){cancelAnimationFrame(comparisonRAF);if($('#comparison-after').paused)return;syncComparison();updateComparisonControls();comparisonRAF=requestAnimationFrame(followComparison);}
function updateWipe(){const value=Number($('#comparison-wipe').value);$('#comparison-before-clip').style.clipPath=`inset(0 ${100-value}% 0 0)`;$('#comparison-divider').style.left=`${value}%`;$('#comparison-wipe').setAttribute('aria-valuetext',`${t().original} ${value}% / ${t().final} ${100-value}%`);}
function updateComparisonControls(){const a=$('#comparison-after'),seek=$('#comparison-seek');const toggle=$('#comparison-toggle'),state=String(a.paused);if(toggle.dataset.paused!==state){toggle.dataset.paused=state;toggle.innerHTML=a.paused?playSVG:pauseSVG;}$('#comparison-toggle').setAttribute('aria-label',a.paused?t().comparePlay:t().pause);seek.scrubber?.update(a.currentTime);$('#comparison-time').textContent=`${timecode(seek.scrubber?.active?Number(seek.value):a.currentTime)} / ${timecode(comparisonDuration)}`;}
async function toggleComparison(){
 const a=$('#comparison-after'),b=$('#comparison-before');secondComparison?.stop();if(!a.paused){stopComparison();return;}
 const request=++comparisonPlaybackToken;
 if(a.currentTime>=comparisonDuration-.06)a.currentTime=0;syncComparison(true);
 try{
  await window.waitForMediaSeek([a,b]);
  if(request!==comparisonPlaybackToken||$('#comparison-seek').scrubber?.active)return;
  await Promise.all([a.play(),b.play()]);
  if(request!==comparisonPlaybackToken)return;
  $('#comparison-status').hidden=true;followComparison();
 }catch(error){
  // Leaving a section can interrupt play(); that is not a media failure.
  if(request!==comparisonPlaybackToken||error.name==='AbortError')return;
  stopComparison();$('#comparison-status').textContent=t().videoError;$('#comparison-status').hidden=false;
 }
 updateComparisonControls();
}
function openPlayer(file,isReel=false,label=null){
 stopComparison();playerFocus=document.activeElement;enteredFullscreen=false;
 const dialog=$('#fullscreen-player'),v=$('#player-video');$('#player-error').hidden=true;
 v.poster=poster(file==='clocks-second-final'?'clocks-second':file==='roto-splines-v008'?'roto-splines-v008':projects[selected].poster||projects[selected].id);v.setAttribute('aria-label',isReel?t().fullReel:label||t().categories[detailIndex]);
 if(!dialog.open)dialog.showModal();document.body.classList.add('player-open');
 syncGalleryPlayback();
 if(dialog.requestFullscreen){dialog.requestFullscreen().then(()=>{enteredFullscreen=true;}).catch(()=>{});}
 const src=isReel?'assets/showreel.mp4':playbackAsset(file);if(v.getAttribute('src')!==src)v.src=src;else v.currentTime=isReel?0:finalPlaybackStart(file);
 v.play().catch(()=>{$('#player-error').textContent=t().videoError;$('#player-error').hidden=false;});
}
function closePlayer(){
 if(closingPlayer)return;closingPlayer=true;const dialog=$('#fullscreen-player');$('#player-video').pause();
 enteredFullscreen=false;if(dialog.open)dialog.close();document.body.classList.remove('player-open');
 syncGalleryPlayback();
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
 if(playerFocus?.isConnected)playerFocus.focus({preventScroll:true});closingPlayer=false;
}

// Distinct click targets keep browsing and opening a project separate.
document.addEventListener('click',event=>{
 if(openingActive){event.preventDefault();return;}
 const lang=event.target.closest('[data-lang]');if(lang){event.preventDefault();const y=window.scrollY;language=lang.dataset.lang;try{localStorage.setItem('sk-language',language);}catch{}const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(history.state,'',url);if(currentView==='detail')buildProcess();updateCopy();observeContent();window.scrollTo({top:y,behavior:'instant'});return;}
 const move=event.target.closest('[data-move]');if(move){event.preventDefault();event.stopPropagation();moveGallery(Number(move.dataset.move));return;}
 const processImage=event.target.closest('[data-process-image]');if(processImage){event.preventDefault();openImage(processImage);return;}
 const dot=event.target.closest('[data-project-index]');if(dot){event.preventDefault();event.stopPropagation();selectGallery(Number(dot.dataset.projectIndex));return;}
 if(event.target.closest('[data-home]')){event.preventDefault();navigate('home');window.scrollTo({top:0,behavior:'instant'});return;}
 const route=event.target.closest('[data-route]');if(route){event.preventDefault();navigate(route.dataset.route);return;}
 if(event.target.closest('[data-reel]')){event.preventDefault();openPlayer('',true);return;}
 const clip=event.target.closest('[data-video]');if(clip){openPlayer(clip.dataset.video,false,clip.getAttribute('aria-label'));return;}
});
$('#lightbox-zoom').addEventListener('click',()=>{const zoomed=$('#image-lightbox').classList.toggle('is-zoomed');$('#lightbox-zoom').setAttribute('aria-pressed',String(zoomed));$('#lightbox-zoom').textContent=zoomed?{ko:'화면 맞춤',ja:'全体表示',en:'Fit'}[language]:'100%';});
$('#lightbox-close').addEventListener('click',closeImage);$('#image-lightbox').addEventListener('cancel',event=>{event.preventDefault();closeImage();});$('#image-lightbox').addEventListener('close',()=>{document.body.classList.remove('image-open');});
$('#gallery-video').addEventListener('playing',queueGalleryAdvance);
$('#gallery-video').addEventListener('pause',stopGalleryAdvance);
$('#gallery-video').addEventListener('ended',()=>{stopGalleryAdvance();if(currentView==='home')moveGallery(1);});

$('#detail-play').addEventListener('click',()=>openPlayer(projects[detailIndex].file));
$('#comparison-stage').addEventListener('change',event=>loadComparison(Number(event.target.value)));
$('#comparison-wipe').addEventListener('input',updateWipe);$('#comparison-toggle').addEventListener('click',toggleComparison);
$('#comparison-seek').disabled=true;
window.attachPlaybackScrubber($('#comparison-seek'),{
 isReady:()=>comparisonDuration>0,
 isPlaying:()=>!$('#comparison-after').paused,
 pause:stopComparison,
 seek:value=>{$('#comparison-after').currentTime=value;$('#comparison-before').currentTime=value;updateComparisonControls();},
 resume:toggleComparison
});
$('#comparison-after').addEventListener('timeupdate',()=>{syncComparison();updateComparisonControls();if(comparisonDuration&&$('#comparison-after').currentTime>=comparisonDuration-.025)stopComparison();});$('#comparison-after').addEventListener('seeked',()=>syncComparison(true));$('#comparison-after').addEventListener('ended',stopComparison);
['play','pause'].forEach(name=>$('#comparison-after').addEventListener(name,updateComparisonControls));
$('#player-close').addEventListener('click',closePlayer);$('#fullscreen-player').addEventListener('close',closePlayer);$('#fullscreen-player').addEventListener('cancel',event=>{event.preventDefault();closePlayer();});
$('#player-video').addEventListener('error',()=>{$('#player-error').textContent=t().videoError;$('#player-error').hidden=false;});
document.addEventListener('fullscreenchange',()=>{if(enteredFullscreen&&!document.fullscreenElement)closePlayer();});
window.addEventListener('wheel',event=>{
 if(openingActive){event.preventDefault();return;}
 if(event.ctrlKey||$('#fullscreen-player').open||$('#image-lightbox').open)return;
 const now=performance.now();if(currentView!=='home'&&now<wheelGuard){event.preventDefault();return;}
 const vertical=Math.abs(event.deltaY)>Math.abs(event.deltaX);
 const distance=Math.abs(event.deltaY)*(event.deltaMode===1?16:event.deltaMode===2?window.innerHeight:1);
 if(currentView==='detail'){
  if(!vertical||event.deltaY>=0||window.scrollY>1){returnWheelAmount=0;return;}
  if(event.target.closest('input,select,textarea,[contenteditable=true]'))return;
  event.preventDefault();
  if(now-returnWheelLast>180)returnWheelAmount=0;
  returnWheelLast=now;returnWheelAmount+=distance;
  if(returnWheelAmount>=70)navigate('home');
  return;
 }
 // Home scrolls naturally to the Work section.
},{passive:false});
let touchStart=null;
$('#gallery').addEventListener('touchstart',event=>{if(event.touches.length===1)touchStart={x:event.touches[0].clientX,y:event.touches[0].clientY};else touchStart=null;},{passive:true});
$('#gallery').addEventListener('touchend',event=>{if(!touchStart||currentView!=='home')return;const finger=event.changedTouches[0],dx=finger.clientX-touchStart.x,dy=finger.clientY-touchStart.y;touchStart=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)){ignoreClickUntil=performance.now()+400;moveGallery(dx<0?1:-1);}else if(Math.abs(dy)>55){ignoreClickUntil=performance.now()+400;}},{passive:true});
document.addEventListener('keydown',event=>{
 if(openingActive||$('#fullscreen-player').open||$('#image-lightbox').open||$('#site-menu').open||$('#showreel-dialog').open||event.ctrlKey||event.metaKey||event.altKey||event.target.closest('input,select,textarea'))return;
 if(currentView==='home'){
  if(event.key==='ArrowLeft'){event.preventDefault();moveGallery(-1);}if(event.key==='ArrowRight'){event.preventDefault();moveGallery(1);}
  if(['ArrowDown','PageDown'].includes(event.key))return;
 }else if(event.key==='Escape'){event.preventDefault();navigate('home');}
});
function finishOpening(){
 openingActive=false;clearTimeout(openingTimer);document.documentElement.classList.remove('intro-pending','intro-playing');
 $('#opening-shutter').dataset.state='done';
}
async function startOpening(){
 if(!openingActive)return;
 if(reduced()||currentView!=='home'){finishOpening();return;}
 const video=$('#gallery-video');
 const videoReady=video.readyState>=2?Promise.resolve():new Promise(resolve=>video.addEventListener('loadeddata',resolve,{once:true}));
 const still=new Image();still.src=video.poster;
 await Promise.race([videoReady,still.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,900))]);
 if(!openingActive)return;
 $('#opening-shutter').dataset.state='playing';
 document.documentElement.classList.add('intro-playing');
 $('#opening-shutter').addEventListener('animationend',event=>{if(event.animationName==='opening-bottom')finishOpening();});
 openingTimer=setTimeout(finishOpening,1150);
}
function onHistory(){const route=readRoute();navigate(route.view,route.index,{push:false,restore:true});}
window.addEventListener('popstate',onHistory);window.addEventListener('hashchange',onHistory);
document.addEventListener('visibilitychange',syncGalleryPlayback);
secondComparison=new SyncedComparison('second-comparison',t);
secondComparison.onPlay=()=>{$('#comparison-before').pause();$('#comparison-after').pause();updateComparisonControls();};
const initialRoute=readRoute();navigate(initialRoute.view,initialRoute.index,{push:false});updateCopy();
projects.forEach(p=>{const img=new Image();img.src=poster(p.galleryPoster||p.poster||p.id);});

startOpening();

const comparisonAutoplay=window.observeVideoPlayback($('#comparison-frame'),()=>comparisonDuration&&$('#comparison-after').paused?toggleComparison():undefined,stopComparison);
$('#detail-preview').addEventListener('ended',()=>{const video=$('#detail-preview');const start=Number(video.dataset.startTime||0);if(start>0){video.currentTime=start;if(currentView==='detail'&&!document.hidden)video.play().catch(()=>{});}});
