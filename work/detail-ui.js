(() => {
  // Local object URLs keep seeking independent of the host's byte-range support.
  const mediaFiles=new Map(),mediaLoads=new WeakMap();
  window.loadSeekableVideo=async(video,source)=>{
    const key=new URL(source,location.href).href;
    if(video.dataset.comparisonSource===key&&video.readyState>=2)return;
    const ticket={};mediaLoads.set(video,ticket);
    let file=mediaFiles.get(key);
    if(!file){
      file={url:null};
      file.ready=fetch(key).then(response=>{if(!response.ok)throw new Error('Comparison video unavailable');return response.blob();}).then(blob=>file.url=URL.createObjectURL(blob.type.startsWith('video/')?blob:new Blob([blob],{type:'video/mp4'}))).catch(error=>{mediaFiles.delete(key);throw error;});
      mediaFiles.set(key,file);
    }
    const url=await file.ready;
    if(mediaLoads.get(video)!==ticket)throw new DOMException('Video source superseded','AbortError');
    await new Promise((resolve,reject)=>{
      const clean=()=>{video.removeEventListener('loadeddata',ready);video.removeEventListener('error',fail);};
      const ready=()=>{clean();resolve();};
      const fail=()=>{clean();reject(new Error('Comparison video unavailable'));};
      video.addEventListener('loadeddata',ready,{once:true});video.addEventListener('error',fail,{once:true});
      video.dataset.comparisonSource=key;video.preload='auto';video.src=url;video.load();
    });
  };
  window.addEventListener('pagehide',event=>{if(event.persisted)return;for(const file of mediaFiles.values())if(file.url)URL.revokeObjectURL(file.url);mediaFiles.clear();});
  window.formatPlaybackTime = seconds => {
    const ticks=Math.max(0,Math.round((Number(seconds)||0)*100));
    return `${String(Math.floor(ticks/6000)).padStart(2,'0')}:${String(Math.floor(ticks/100)%60).padStart(2,'0')}.${String(ticks%100).padStart(2,'0')}`;
  };
  const projectOrder=['matte','text','clocks','roto','fx'];
  window.DetailProjectNavigation={names:{"ko": {"matte": "매트 페인팅", "text": "문구 교체", "clocks": "실사·CG 합성", "roto": "로토스코핑", "fx": "FX 합성"}, "ja": {"matte": "マットペイント", "text": "文字の差し替え", "clocks": "実写・CG合成", "roto": "ロトスコープ", "fx": "FX合成"}, "en": {"matte": "Matte Painting", "text": "Text Replacement", "clocks": "CG Integration", "roto": "Rotoscoping", "fx": "FX Compositing"}},mount(hero,project,language='ko'){
    const index=projectOrder.indexOf(project);if(index<0||!hero)return;
    let host=hero;
    if(hero.tagName==='BUTTON'){
      host=hero.closest('.detail-hero');
      if(!host){host=document.createElement('div');host.className='detail-hero';hero.before(host);host.append(hero);}
    }
    const standalone=location.pathname.includes('/work/');
    for(const [delta,side] of [[-1,'previous'],[1,'next']]){
      const destination=projectOrder[(index+delta+projectOrder.length)%projectOrder.length];
      let link=host.querySelector(`.project-arrow-${side}`);
      if(!link){link=document.createElement('a');link.className=`project-arrow project-arrow-${side}`;link.dataset.noTranslate='';link.innerHTML=`<svg viewBox="0 0 32 32" aria-hidden="true"><path d="${delta<0?'m20 6-10 10 10 10':'m12 6 10 10-10 10'}"/></svg>`;host.append(link);}
      const base=standalone?'../../':'./';
      link.href=['matte','text','clocks'].includes(destination)?`${base}work/${destination}/?lang=${language}&v=60`:`${base}?lang=${language}&v=60#work/${destination}`;
      const words={ko:['이전 작품','다음 작품'],ja:['前の作品','次の作品'],en:['Previous project','Next project']}[language]||['Previous project','Next project'];
      const label=words[delta<0?0:1];if(link.getAttribute('aria-label')!==label)link.setAttribute('aria-label',label);if(link.title!==label)link.title=label;
    }
  }};
  const proseMemory=new WeakMap();
  const proseSelector='.summary,.detail-summary,.case-copy p,.copy p,.comparison-hint,.shot-summary,.process-copy p,.chapter-intro,.explanation p,.detail-note,.wide-note,.viewer-note,.compare-note,figcaption';
  window.DetailText={refresh(root,translate=text=>text){
    root.querySelectorAll(proseSelector).forEach(paragraph=>{
      if([...paragraph.children].some(child=>!child.classList.contains('sentence-line')))return;
      const current=paragraph.textContent;
      let memory=proseMemory.get(paragraph);
      if(!memory||current!==memory.rendered)memory={source:current};
      const text=translate(memory.source,paragraph);
      if(memory.rendered===text&&paragraph.firstElementChild?.classList.contains('sentence-line'))return;
      const locale=document.documentElement.lang||'ko';
      const sentences=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(locale,{granularity:'sentence'}).segment(text)].map(item=>item.segment):text.split(/(?<=[.!?。！？])(?=\s|[^\x00-\x7F])/u);
      const fragment=document.createDocumentFragment();
      sentences.forEach(sentence=>{
        const [,leading,content,trailing]=sentence.match(/^(\s*)([\s\S]*?)(\s*)$/);
        if(leading)fragment.append(document.createTextNode(leading));
        if(content){
          const line=document.createElement('span');line.className='sentence-line';
          // A sentence that fits stays together. Wider sentences can wrap
          // between comma-separated clauses; long clauses wrap at words.
          content.split(/(?<=[,、，])(?=\s|[^\d])/u).forEach(unit=>{
            const [,before,clause,after]=unit.match(/^(\s*)([\s\S]*?)(\s*)$/);
            if(before)line.append(document.createTextNode(before));
            if(clause){const part=document.createElement('span');part.className='meaning-unit';part.textContent=clause;line.append(part);}
            if(after)line.append(document.createTextNode(after));
          });
          fragment.append(line);
        }
        if(trailing)fragment.append(document.createTextNode(trailing));
      });
      paragraph.replaceChildren(fragment);paragraph.dataset.formattedProse='';
      memory.rendered=text;proseMemory.set(paragraph,memory);
    });
  }};
  // Visibility starts playback while existing controls retain pause and seek behavior.
  const autoplayControllers=new Set();
  window.observeVideoPlayback=(element,play,pause)=>{
    let visible=false;
    const controller={refresh(){
      if(!visible||document.hidden||document.querySelector('dialog[open]')){pause();return;}
      Promise.resolve(play()).then(()=>{if(!visible||document.hidden||document.querySelector('dialog[open]'))pause();}).catch(()=>{});
    }};
    new IntersectionObserver(entries=>{
      const next=entries.some(entry=>entry.isIntersecting);
      if(next===visible)return;
      visible=next;controller.refresh();
    },{threshold:.15}).observe(element);
    autoplayControllers.add(controller);
    return controller;
  };
  document.addEventListener('visibilitychange',()=>autoplayControllers.forEach(controller=>controller.refresh()));
  const observedVideos=new WeakSet();
  function registerVideos(){
    document.querySelectorAll('video').forEach(video=>{
      if(observedVideos.has(video)||video.closest('dialog')||video.matches('.motion-video,#comparison-before,#comparison-after,#second-comparison-before,#second-comparison-after,#gallery-video,.roto-process-video'))return;
      observedVideos.add(video);video.muted=true;video.playsInline=true;video.autoplay=true;
      const controller=window.observeVideoPlayback(video,()=>video.paused?video.play():undefined,()=>video.pause());
      video.addEventListener('loadeddata',()=>controller.refresh());
    });
  }
  document.addEventListener('DOMContentLoaded',()=>{
    registerVideos();
    new MutationObserver(records=>{if(records.some(record=>[...record.addedNodes].some(node=>node.nodeType===1&&(node.matches('video')||node.querySelector('video')))))registerVideos();}).observe(document.body,{childList:true,subtree:true});
  });
  let slideDirection=0;
  try{slideDirection=Number(sessionStorage.getItem('project-slide'))||0;sessionStorage.removeItem('project-slide');}catch{}
  let slideFrame=null;
  try{slideFrame=JSON.parse(sessionStorage.getItem('project-slide-frame'));sessionStorage.removeItem('project-slide-frame');}catch{}
  function captureProjectFrame(){
    const video=document.querySelector('.hero video,#detail-preview');
    if(!video)return null;
    if(video.readyState<2)return video.poster||null;
    try{
      const canvas=document.createElement('canvas');
      canvas.width=Math.min(1280,video.videoWidth);
      canvas.height=Math.round(canvas.width*video.videoHeight/video.videoWidth);
      canvas.getContext('2d').drawImage(video,0,0,canvas.width,canvas.height);
      return canvas.toDataURL('image/jpeg',.85);
    }catch{return video.poster||null;}
  }
  // Share one scroll clock between wheel input and contents navigation.
  const reduceMotion=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  let scrollFrame=0,scrollMotion=null,scrollTime=0;
  const scrollLimit=()=>Math.max(0,document.documentElement.scrollHeight-innerHeight);
  const clampScroll=y=>Math.max(0,Math.min(Number(y)||0,scrollLimit()));
  const stopScroll=()=>{cancelAnimationFrame(scrollFrame);scrollFrame=0;scrollMotion=null;};
  const scrollTick=time=>{
    const state=scrollMotion;if(!state){scrollFrame=0;return;}
    const dt=Math.min(Math.max((time-scrollTime)/1000,0),.05);scrollTime=time;
    if(state.kind==='wheel'){
      state.y+=(state.target-state.y)*(1-Math.exp(-dt/.115));
      if(Math.abs(state.target-state.y)<.35)state.y=state.target;
    }else{
      const progress=Math.min(1,(time-state.started)/state.duration);
      const eased=progress<.5?4*progress*progress*progress:1-Math.pow(-2*progress+2,3)/2;
      state.target=clampScroll(state.destination());
      state.y=state.from+(state.target-state.from)*eased;
      state.done=progress===1;
    }
    window.scrollTo({top:clampScroll(state.y),behavior:'instant'});
    if(state.done||(state.kind==='wheel'&&state.y===state.target)){
      scrollFrame=0;scrollMotion=null;state.complete?.();return;
    }
    scrollFrame=requestAnimationFrame(scrollTick);
  };
  window.DetailMotion={
    get running(){return !!scrollMotion;},
    cancel:stopScroll,
    to(destination,{duration=1100,complete}={}){
      stopScroll();
      const target=typeof destination==='function'?destination:()=>destination;
      if(reduceMotion()){window.scrollTo({top:clampScroll(target()),behavior:'instant'});complete?.();return;}
      scrollTime=performance.now();
      scrollMotion={kind:'link',from:scrollY,y:scrollY,target:clampScroll(target()),destination:target,started:scrollTime,duration,complete};
      scrollFrame=requestAnimationFrame(scrollTick);
    }
  };
  const nestedScroll=(element,delta)=>{
    for(let node=element instanceof Element?element:null;node&&node!==document.body;node=node.parentElement){
      if(node.scrollHeight<=node.clientHeight+1||!/(auto|scroll)/.test(getComputedStyle(node).overflowY))continue;
      if((delta<0&&node.scrollTop>0)||(delta>0&&node.scrollTop+node.clientHeight<node.scrollHeight-1))return true;
    }
    return false;
  };
  window.addEventListener('wheel',event=>{
    const detail=document.body.classList.contains('detail-document')||document.body.dataset.view==='detail';
    if(!detail||reduceMotion()||event.ctrlKey||event.defaultPrevented||!event.cancelable||Math.abs(event.deltaX)>Math.abs(event.deltaY)||document.querySelector('dialog[open]')||nestedScroll(event.target,event.deltaY))return;
    const delta=event.deltaY*(event.deltaMode===1?16:event.deltaMode===2?innerHeight:1);
    if(!delta)return;
    event.preventDefault();
    const state=scrollMotion;
    if(state?.kind==='wheel')state.target=clampScroll(state.target+delta);
    else{
      stopScroll();scrollTime=performance.now();
      scrollMotion={kind:'wheel',y:scrollY,target:clampScroll(scrollY+delta)};
      scrollFrame=requestAnimationFrame(scrollTick);
    }
  },{passive:false});
  const interruptScroll=()=>{if(!scrollMotion)return;stopScroll();window.dispatchEvent(new Event('detail-scroll-interrupted'));};
  window.addEventListener('pointerdown',interruptScroll,{passive:true});
  window.addEventListener('touchstart',interruptScroll,{passive:true});
  window.addEventListener('keydown',event=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ','Escape'].includes(event.key))interruptScroll();});
  window.addEventListener('pagehide',stopScroll);
  const entranceTargets=new WeakSet(),entranceVisible=new WeakMap();
  const textSelector='.section-head,.section-heading,.case-copy';
  const visualSelector='.storyboard-comparison,.motion-shell,.comparison-frame,.comparison,.case-images,.pair,.source-grid,.fx-process-grid,.roto-process-pair,.aov-gallery,.layer-stage,.clock-model-frame,.inspect';
  function entranceNodes(stage){
    const text=[...stage.querySelectorAll(textSelector)];
    if(!text.length){const heading=stage.querySelector('h2,h3');if(heading)text.push(heading);}
    const media=[...stage.querySelectorAll(visualSelector)].filter(node=>!node.parentElement.closest(visualSelector));
    return [...text,...media];
  }
  function animateHeading(heading){
    // Preserve translated spans, IDs and controls while masking only text leaves.
    const textNodes=[],walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
    for(let text=walker.nextNode();text;text=walker.nextNode()){
      if(text.textContent.trim()&&!text.parentElement.closest('.motion-word,button,select,.sr-only'))textNodes.push(text);
    }
    for(const text of textNodes){
      const fragment=document.createDocumentFragment();
      const locale=document.documentElement.lang||'ko';
      const words=locale==='ja'&&typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(locale,{granularity:'word'}).segment(text.textContent)].map(item=>item.segment):text.textContent.split(/(\s+)/);
      for(const word of words){
        if(!word.trim()){fragment.append(document.createTextNode(word));continue;}
        const mask=document.createElement('span');mask.className='motion-word';
        const letters=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(document.documentElement.lang||'ko',{granularity:'grapheme'}).segment(word)].map(item=>item.segment):Array.from(word);
        for(const letter of letters){const character=document.createElement('span');character.className='motion-character';character.textContent=letter;mask.append(character);}
        fragment.append(mask);
      }
      text.replaceWith(fragment);
    }
    heading.querySelectorAll('.motion-character').forEach((character,index)=>{
      character.getAnimations().forEach(animation=>animation.cancel());
      character.animate([{opacity:.15,transform:'translateY(110%) rotate(8deg)'},{opacity:1,transform:'translateY(0) rotate(0deg)'}],{duration:950,delay:Math.min(index*18,240),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
    });
  }
  function animateEntrance(node){
    if(reduceMotion())return;
    node.getAnimations().forEach(animation=>animation.cancel());
    if(node.matches(textSelector+',h2,h3,h1')){
      const headings=node.matches('h1,h2,h3')?[node]:[...node.querySelectorAll('h1,h2,h3')];
      headings.forEach(animateHeading);
      node.querySelectorAll('.copy,.chapter-intro,.explanation,.case-copy>p').forEach(copy=>{
        copy.getAnimations().forEach(animation=>animation.cancel());
        copy.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:900,delay:120,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
      });
    }else{
      node.animate([{opacity:0},{opacity:1}],{duration:1100,delay:100,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
    }
    node.dataset.lastEntrance=String(performance.now());
  }
  function animateStage(stage){
    if(!stage)return;
    entranceNodes(stage).forEach(node=>{
      const rect=node.getBoundingClientRect();
      if(rect.top<innerHeight-24&&rect.bottom>0)animateEntrance(node);
    });
  }
  const entranceObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    const visible=entry.isIntersecting;
    const previous=entranceVisible.get(entry.target)||false;
    entranceVisible.set(entry.target,visible);
    if(visible&&!previous&&performance.now()-Number(entry.target.dataset.lastEntrance||-1000)>150)animateEntrance(entry.target);
  }),{threshold:0,rootMargin:'0px 0px -24px 0px'});
  function observeEntrances(stage){
    const selected=entranceNodes(stage);
    stage.querySelectorAll(visualSelector).forEach(node=>{if(entranceTargets.has(node)&&!selected.includes(node)){entranceObserver.unobserve(node);entranceTargets.delete(node);}});
    selected.forEach(node=>{
      if(entranceTargets.has(node)){
        if(!reduceMotion()&&entranceVisible.get(node)&&node.matches(textSelector+',h2,h3')){
          const headings=node.matches('h2,h3')?[node]:[...node.querySelectorAll('h2,h3')];
          if(headings.some(heading=>heading.textContent.trim()&&!heading.querySelector('.motion-character')))animateEntrance(node);
        }
        return;
      }
      entranceTargets.add(node);entranceObserver.observe(node);
    });
  }
  const compactContents=()=>matchMedia('(max-width:1759px)').matches;
  const navInset=nav=>nav?.classList.contains('detail-contents')?(compactContents()?nav.offsetHeight:0):nav?.offsetHeight||0;
  const footerFor=nav=>nav?.closest('main')?.querySelector('.closing,.detail-bottom');
  const footerSpace=footer=>{
    if(!footer?.getClientRects().length)return 0;
    const style=getComputedStyle(footer);
    return footer.offsetHeight+(parseFloat(style.marginTop)||0)+(parseFloat(style.marginBottom)||0);
  };
  const controlsCopy={ko:{contents:'제작 과정',top:'맨 위로'},ja:{contents:'制作過程',top:'ページ上部へ'},en:{contents:'Process',top:'Back to top'}};
  const controlWords=()=>controlsCopy[document.documentElement.lang]||controlsCopy.en;
  const topButton=document.createElement('button');
  topButton.type='button';topButton.className='detail-to-top';topButton.hidden=true;topButton.dataset.detailControl='';
  topButton.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 15 7-7 7 7"/></svg>';
  document.body.append(topButton);
  const updateTopButton=()=>{
    const detail=document.body.classList.contains('detail-document')||document.body.dataset.view==='detail';
    topButton.hidden=!detail||scrollY<180;topButton.setAttribute('aria-label',controlWords().top);
  };
  topButton.addEventListener('click',()=>{
    window.dispatchEvent(new Event('detail-back-to-top'));
    if(document.body.classList.contains('detail-document'))history.replaceState(history.state,'',location.pathname+location.search);
    window.DetailMotion.to(0);
  });
  window.addEventListener('scroll',updateTopButton,{passive:true});
  new MutationObserver(updateTopButton).observe(document.body,{attributes:true,attributeFilter:['data-view']});
  new MutationObserver(updateTopButton).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  updateTopButton();
  let overviewFrame=0;
  function fitOverview(){
    overviewFrame=0;
    const intro=document.querySelector('.intro,.detail-intro');
    const hero=document.querySelector('.hero,.detail-hero');
    const nav=[...document.querySelectorAll('.toc,.detail-toc')].find(node=>node.getClientRects().length);
    if(!intro?.getClientRects().length||!hero||!nav)return;
    const heroStyle=getComputedStyle(hero),navStyle=getComputedStyle(nav);
    const top=hero.getBoundingClientRect().top+scrollY;
    const space=innerHeight-16-top-parseFloat(heroStyle.marginBottom)-(parseFloat(navStyle.marginTop)||0)-(nav.classList.contains('detail-contents')?0:navInset(nav));
    hero.style.setProperty('--overview-media-height',`${Math.max(120,Math.floor(space))}px`);
  }
  function scheduleOverview(){if(!overviewFrame)overviewFrame=requestAnimationFrame(fitOverview);}
  function enterProject(){
    scheduleOverview();
    if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    const intro=document.querySelector('.intro,.detail-intro');
    if(!intro?.getClientRects().length)return;
    intro.getAnimations().forEach(animation=>animation.cancel());
    const nodes=[intro.querySelector('h1'),intro.querySelector('.summary,.detail-summary'),intro.querySelector('.project-facts')];
    nodes.forEach((node,index)=>{
      if(!node)return;
      node.getAnimations().forEach(animation=>animation.cancel());
      if(node.matches('h1'))animateHeading(node);
      else node.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:900,delay:100+index*65,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
    });
    const hero=document.querySelector('.hero,.detail-hero');
    const media=hero?.querySelector('video,#detail-play');
    if(media){
      media.getAnimations().forEach(animation=>animation.cancel());
      const direction=slideDirection;slideDirection=0;
      try{sessionStorage.removeItem('project-slide');}catch{}
      if(direction){
        fitOverview();
        hero.querySelectorAll('.project-slide-frame').forEach(frame=>frame.remove());
        if(slideFrame){
          const previous=document.createElement('img');
          previous.className='project-slide-frame';previous.alt='';previous.src=slideFrame;
          hero.append(previous);
          previous.animate([{transform:'translateX(0)'},{transform:`translateX(${-direction*100}%)`}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)',fill:'forwards'}).finished.finally(()=>previous.remove());
        }
        media.animate([{transform:`translateX(${direction*100}%)`},{transform:'translateX(0)'}],{duration:620,easing:'cubic-bezier(.22,1,.36,1)'});
        slideFrame=null;
        try{sessionStorage.removeItem('project-slide-frame');}catch{}
      }else media.animate([{opacity:0},{opacity:1}],{duration:620,easing:'ease-out'});
    }
  }
  window.DetailOverview={refresh:scheduleOverview,enter:()=>requestAnimationFrame(enterProject)};
  window.addEventListener('resize',scheduleOverview,{passive:true});
  const intro=document.querySelector('.intro,.detail-intro');
  if(intro)new ResizeObserver(scheduleOverview).observe(intro);
  document.addEventListener('DOMContentLoaded',()=>{scheduleOverview();if(document.body.classList.contains('detail-document'))enterProject();});
  let leaving=false;
  document.addEventListener('click',event=>{
    const link=event.target.closest('.project-arrow,.detail-next-work,.detail-previous-work');
    if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    event.preventDefault();event.stopPropagation();
    if(leaving)return;
    leaving=true;
    const intro=document.querySelector('.intro,.detail-intro');
    const direction=(link.classList.contains('project-arrow-previous')||link.classList.contains('detail-previous-work'))?-1:1;
    slideDirection=direction;
    try{sessionStorage.setItem('project-slide',String(direction));}catch{}
    slideFrame=captureProjectFrame();
    try{if(slideFrame)sessionStorage.setItem('project-slide-frame',JSON.stringify(slideFrame));}catch{}
    location.assign(link.href);
    leaving=false;
  },true);
  window.addEventListener('pageshow',event=>{leaving=false;if(event.persisted)enterProject();});
  let fitFrame=0;
  const mediaSelector='.fx-process-grid,.comparison,.comparison-frame,.aov-stage,.layer-stage,.source-image,.clock-model-frame,.case-image,.roto-process-frame,figure > .inspect,.pair video';
  function fitStages(){
    fitFrame=0;
    if(document.querySelector('.playback-scrubber.is-scrubbing'))return;
    const header=document.querySelector('.production-header,.site-header');
    const nav=[...document.querySelectorAll('.detail-toc,.toc')].find(n=>n.getClientRects().length);
    const available=(window.visualViewport?.height||innerHeight)-(header?.offsetHeight||0)-navInset(nav)-32;
    if(available<180)return;
    const finalStage=[...document.querySelectorAll('.detail-stage')].filter(stage=>stage.getClientRects().length).at(-1);
    const endSpace=footerSpace(footerFor(nav))+16;
    document.querySelectorAll('.detail-stage').forEach(stage=>{
      if(!stage.getClientRects().length)return;
      const heading=stage.querySelector('h2,h3');if(!heading)return;
      const media=[...new Set(stage.querySelectorAll(mediaSelector))].filter(n=>n.closest('.detail-stage')===stage&&n.getBoundingClientRect().height>0&&!n.parentElement.closest(mediaSelector));
      if(!media.length)return;
      // Reset every fitted width before measuring the designed layout.
      stage.style.removeProperty('--comparison-media-width');
      stage.querySelectorAll('.roto-process-pair').forEach(pair=>pair.style.removeProperty('max-width'));
      media.forEach(node=>{node.style.removeProperty('max-width');if(node.matches('iframe,.source-image'))node.style.removeProperty('height');if(node.parentElement.classList.contains('motion-shell'))node.parentElement.style.removeProperty('max-width');});
      const rects=media.map(n=>n.getBoundingClientRect());
      const intervals=rects.map(r=>[r.top,r.bottom]).sort((a,b)=>a[0]-b[0]);
      let union=0,last=null;
      for(const [a,b] of intervals){if(last&&a<=last[1]+2)last[1]=Math.max(last[1],b);else{if(last)union+=last[1]-last[0];last=[a,b];}}
      if(last)union+=last[1]-last[0];
      if(union<1)return;
      // Hidden status elements have a zero viewport rect. Counting that rect
      // makes off-screen sections appear taller as the page scrolls down.
      const visibleChildren=[...stage.children].filter(child=>child.getClientRects().length);
      const content=Math.max(...visibleChildren.map(child=>child.getBoundingClientRect().bottom))-heading.getBoundingClientRect().top;
      const factor=Math.min(1,Math.max(.05,(available-(stage===finalStage?endSpace:0)-(content-union))/union));
      media.forEach((node,i)=>{
        const height=Math.max(56,rects[i].height*factor);
        if(node.matches('iframe,.source-image')){node.style.height=`${height.toFixed(1)}px`;return;}
        const image=node.matches('video')?node:node.querySelector('img,video');
        const ratioText=getComputedStyle(node).aspectRatio;
        const parts=ratioText.split('/').map(Number);
        const ratio=parts.length===2&&parts.every(Number.isFinite)?parts[0]/parts[1]:(image?.naturalWidth&&image?.naturalHeight?image.naturalWidth/image.naturalHeight:image?.videoWidth&&image?.videoHeight?image.videoWidth/image.videoHeight:rects[i].width/rects[i].height);
        const width=Math.max(1,height*ratio);
        node.style.maxWidth=`min(100%, ${width.toFixed(1)}px)`;
        node.dataset.fitMedia='';
        if(node.parentElement.classList.contains('motion-shell'))node.parentElement.style.maxWidth=`min(100%, ${width.toFixed(1)}px)`;
        if(media.length===1&&node.matches('.comparison,.comparison-frame'))stage.style.setProperty('--comparison-media-width',`${width.toFixed(1)}px`);
        const pair=node.closest('.roto-process-pair');
        if(pair)pair.style.maxWidth=`min(100%, ${(2*width+(parseFloat(getComputedStyle(pair).columnGap)||24)).toFixed(1)}px)`;
      });
    });
    window.dispatchEvent(new Event('detail-layout'));
  }
  const scheduleFit=()=>{if(!fitFrame)fitFrame=requestAnimationFrame(fitStages);};
  const stageObserver=new ResizeObserver(scheduleFit);
  window.DetailStages={refresh(){document.querySelectorAll('.detail-stage').forEach(s=>{stageObserver.observe(s);observeEntrances(s);});scheduleFit();},fit:fitStages};
  window.addEventListener('resize',scheduleFit,{passive:true});
  window.visualViewport?.addEventListener('resize',scheduleFit,{passive:true});
  document.addEventListener('load',scheduleFit,true);
  document.addEventListener('loadedmetadata',scheduleFit,true);
  // Keep section navigation available without changing the gallery's route hash.
  const mountNavigation = (nav, {header = document.querySelector('.production-header,.site-header'), updateHash = true} = {}) => {
    nav.detailNavigation?.destroy();
    nav.classList.add('detail-toc','detail-contents');
    const container=nav.closest('.wrap,.detail-page');
    if(container&&container.firstElementChild!==nav)container.prepend(nav);
    let list=nav.querySelector('.detail-contents-list');
    if(!list){list=document.createElement('div');list.className='detail-contents-list';list.append(...nav.children);nav.append(list);}
    let toggle=nav.querySelector('.detail-contents-toggle');
    if(!toggle){
      toggle=document.createElement('button');toggle.type='button';toggle.className='detail-contents-toggle';toggle.dataset.detailControl='';toggle.setAttribute('aria-expanded','false');
      list.id=nav.id?nav.id+'-list':'detail-contents-list';toggle.setAttribute('aria-controls',list.id);
      toggle.innerHTML='<span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';nav.prepend(toggle);
    }
    const footer=footerFor(nav);
    const closeContents=()=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('contents-open');};
    const toggleContents=()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('contents-open',open);};
    toggle.addEventListener('click',toggleContents);
    let raf = 0, active = null, pinnedTarget = null, navigationTarget=null;
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const targets = links.map(link => document.getElementById(link.hash.slice(1)));
    links.forEach(link=>{
      if(link.querySelector('.detail-contents-label'))return;
      const label=document.createElement('span');label.className='detail-contents-label';label.append(...link.childNodes);link.append(label);
    });
    let marker=list.querySelector('.detail-contents-marker');
    if(!marker){marker=document.createElement('span');marker.className='detail-contents-marker';marker.setAttribute('aria-hidden','true');marker.hidden=true;list.append(marker);}
    let markerFrame=0,markerTime=0,mx=0,my=0,vx=0,vy=0,markerX=0,markerY=0;
    const placeMarker=()=>{marker.style.transform=`translate3d(${mx}px,${my}px,0)`;};
    const moveMarker=time=>{
      const dt=Math.min((time-markerTime)/1000||1/60,.05);markerTime=time;
      // Exact critically damped motion stays continuous across retargets and frame rates.
      const omega=10,decay=Math.exp(-omega*dt);
      const dx=mx-markerX,dy=my-markerY;
      const ax=vx+omega*dx,ay=vy+omega*dy;
      mx=markerX+(dx+ax*dt)*decay;my=markerY+(dy+ay*dt)*decay;
      vx=(vx-omega*ax*dt)*decay;vy=(vy-omega*ay*dt)*decay;placeMarker();
      if(Math.abs(markerX-mx)+Math.abs(markerY-my)+Math.abs(vx)+Math.abs(vy)>.06)markerFrame=requestAnimationFrame(moveMarker);
      else{mx=markerX;my=markerY;vx=vy=0;placeMarker();markerFrame=0;}
    };
    const positionMarker=link=>{
      if(!link||!list.getClientRects().length){marker.hidden=true;cancelAnimationFrame(markerFrame);markerFrame=0;return;}
      const label=link.querySelector('.detail-contents-label')||link;
      markerX=Math.min(list.clientWidth-9,label.offsetLeft+label.offsetWidth+12);markerY=link.offsetTop+link.offsetHeight/2-3.5;
      const first=marker.hidden;marker.hidden=false;
      if(first||matchMedia('(prefers-reduced-motion:reduce)').matches){mx=markerX;my=markerY;vx=vy=0;placeMarker();}
      else if(!markerFrame){markerTime=performance.now();markerFrame=requestAnimationFrame(moveMarker);}
    };
    const top = () => header && getComputedStyle(header).position === 'fixed' ? header.getBoundingClientRect().height : 0;
    const heading = target => target?.matches('h2,h3') ? target : target?.querySelector('h2,h3') || target;
    const initial=links.findIndex(link=>link.hash===location.hash);
      if(updateHash&&initial>=0)pinnedTarget=heading(targets[initial]);
    const update = () => {
      raf = 0;
      if (!nav.getClientRects().length) return;
      document.documentElement.style.setProperty('--detail-viewport-width',`${document.documentElement.clientWidth}px`);
      const offset = top();
      nav.style.setProperty('--toc-top', `${offset}px`);
      toggle.querySelector('span').textContent=controlWords().contents;
      const edge = offset + navInset(nav) + 40;
      let index = -1;
      targets.forEach((target, i) => {if (heading(target)?.getBoundingClientRect().top <= edge) index = i;});
      if(navigationTarget)index=targets.findIndex(target=>heading(target)===navigationTarget);
      positionMarker(links[index]);
      if (active === links[index]) return;
      active = links[index];
      links.forEach(link => link === active ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'));
      if(active&&(!compactContents()||nav.classList.contains('contents-open'))){
        const box=active.getBoundingClientRect(),viewport=list.getBoundingClientRect();
        if(box.top<viewport.top)list.scrollTop-=viewport.top-box.top;
        else if(box.bottom>viewport.bottom)list.scrollTop+=box.bottom-viewport.bottom;
      }
    };
    const schedule = () => {if (!raf) raf = requestAnimationFrame(update);};
    const sizeSections = () => {
      const available = (window.visualViewport?.height || innerHeight) - top() - navInset(nav) - 16;
      const last=targets.filter(Boolean).at(-1);
      targets.forEach(target => {
        const title = heading(target);
        const section = target?.closest('.detail-stage') || target;
        if (!title || !section || !section.getClientRects().length) return;
        const inset = title.getBoundingClientRect().top - section.getBoundingClientRect().top;
        section.style.minHeight = `${Math.max(0,Math.ceil(available + inset - (target===last?footerSpace(footer):0)))}px`;
      });
    };
    const alignTarget=()=>{
      sizeSections();
      if(navigationTarget||!pinnedTarget?.isConnected||!nav.getClientRects().length||!pinnedTarget.getClientRects().length)return;
      const y=Math.max(0,window.scrollY+pinnedTarget.getBoundingClientRect().top-top()-navInset(nav)-16);
      if(Math.abs(window.scrollY-y)>1)window.scrollTo({top:y,behavior:'instant'});
    };
    const unpin=()=>{pinnedTarget=null;navigationTarget=null;schedule();};
    const backToTop=()=>{unpin();closeContents();};
    const escape=event=>{if(event.key==='Escape'&&nav.classList.contains('contents-open')){closeContents();toggle.focus({preventScroll:true});}};
    const pointer=event=>{if(!nav.contains(event.target))unpin();};
    const keyboard=event=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)&&!event.target.closest('input,select,textarea'))unpin();};
    const click = event => {
      const link = event.target.closest('a');
      const index = links.indexOf(link), target = heading(targets[index]);
      if (index < 0 || !target) return;
      event.preventDefault();
      if (updateHash) history.replaceState(history.state, '', link.hash);
      closeContents();pinnedTarget=target;navigationTarget=target;
      fitStages();schedule();
      const destination=()=>scrollY+target.getBoundingClientRect().top-top()-navInset(nav)-16;
      const duration=Math.min(1450,900+Math.abs(destination()-scrollY)*.055);
      const shortMove=Math.abs(destination()-scrollY)<40;
      window.DetailMotion.to(destination,{duration,complete:()=>{
        navigationTarget=null;alignTarget();schedule();
        if(shortMove)animateStage(targets[index]?.closest('.detail-stage')||targets[index]);
      }});
    };
    nav.addEventListener('click',click);
    window.addEventListener('detail-back-to-top',backToTop);
    window.addEventListener('detail-scroll-interrupted',unpin);
    document.addEventListener('keydown',escape);
    const languageChange=new MutationObserver(schedule);languageChange.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('detail-layout',alignTarget);
    window.addEventListener('wheel',unpin,{passive:true});
    window.addEventListener('touchmove',unpin,{passive:true});
    window.addEventListener('keydown',keyboard);
    window.addEventListener('pointerdown',pointer,{passive:true});
    const resize = new ResizeObserver(() => { schedule(); scheduleFit(); requestAnimationFrame(alignTarget); });
    resize.observe(nav);if(header)resize.observe(header);if(footer)resize.observe(footer);
    nav.detailNavigation={update:schedule,destroy(){window.DetailMotion.cancel();cancelAnimationFrame(raf);cancelAnimationFrame(markerFrame);resize.disconnect();languageChange.disconnect();toggle.removeEventListener('click',toggleContents);window.removeEventListener('detail-back-to-top',backToTop);window.removeEventListener('detail-scroll-interrupted',unpin);document.removeEventListener('keydown',escape);nav.removeEventListener('click',click);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('detail-layout',alignTarget);window.removeEventListener('wheel',unpin);window.removeEventListener('touchmove',unpin);window.removeEventListener('keydown',keyboard);window.removeEventListener('pointerdown',pointer);}};
    schedule();
    return nav.detailNavigation;
  };
  window.DetailNavigation = {mount:mountNavigation};

  window.waitForMediaSeek = videos => Promise.all(videos.map(video => {
    if(!video.seeking&&video.readyState>=2)return Promise.resolve();
    return new Promise((resolve,reject) => {
      let timer;
      const events=['seeked','loadeddata','canplay'];
      const clean=()=>{clearTimeout(timer);events.forEach(event=>video.removeEventListener(event,check));video.removeEventListener('error',fail);};
      const check=()=>{if(!video.seeking&&video.readyState>=2){clean();resolve();}};
      const fail=()=>{clean();reject(new Error('Comparison frame unavailable'));};
      events.forEach(event=>video.addEventListener(event,check));video.addEventListener('error',fail,{once:true});timer=setTimeout(fail,12000);check();
    });
  }));

  // Let the native range own thumb dragging; only coordinate media playback.
  window.attachPlaybackScrubber = (input, options) => {
    let pointer = false, keyboard = false, active = false, resume = false;
    input.classList.add('playback-scrubber');
    const bounds = () => [Number(input.min)||0,Number(input.max)||0];
    const paint = () => {
      const [min,max]=bounds(),value=Number(input.value)||min;
      input.style.setProperty('--played',`${max>min?100*(value-min)/(max-min):0}%`);
    };
    const begin = () => {
      if(active)return;
      active=true;resume=!!options.isPlaying?.();input.classList.add('is-scrubbing');options.pause?.();
    };
    const seek = value => {
      const [min,max]=bounds();
      if(max<=min || !options.isReady())return;
      input.value=String(Math.max(min,Math.min(max,value)));paint();options.seek(Number(input.value));
    };
    const finish = () => {
      if(!active)return;
      active=false;pointer=false;keyboard=false;input.classList.remove('is-scrubbing');
      if(resume && Number(input.value)<Number(input.max)-.04)options.resume?.();
      resume=false;
      scheduleFit();
    };
    input.addEventListener('pointerdown',event=>{
      if(input.disabled || event.button!==0 || !options.isReady())return;
      pointer=true;begin();
    });
    window.addEventListener('pointerup',()=>{if(pointer)finish();});
    window.addEventListener('pointercancel',()=>{if(pointer)finish();});
    input.addEventListener('keydown',event=>{
      if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End','PageUp','PageDown'].includes(event.key)&&options.isReady()) {keyboard=true;begin();}
    });
    input.addEventListener('input',()=>{begin();seek(Number(input.value));});
    input.addEventListener('change',finish);
    input.addEventListener('keyup',()=>{if(keyboard)finish();});
    input.addEventListener('blur',()=>{if(keyboard)finish();});
    const api={get active(){return active;},update(value){if(!active)input.value=String(value||0);paint();},cancel(){pointer=false;resume=false;active=false;keyboard=false;input.classList.remove('is-scrubbing');}};
    input.scrubber=api;paint();return api;
  };
  document.querySelectorAll('.toc').forEach(nav=>mountNavigation(nav));
  window.DetailStages.refresh();
})();
