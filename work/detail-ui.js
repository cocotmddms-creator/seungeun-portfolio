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
  window.DetailProjectNavigation={mount(hero,project,language='ko'){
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
      link.href=['matte','text','clocks'].includes(destination)?`${base}work/${destination}/?lang=${language}`:`${base}?lang=${language}#work/${destination}`;
      const words={ko:['이전 작품','다음 작품'],ja:['前の作品','次の作品'],en:['Previous project','Next project']}[language]||['Previous project','Next project'];
      const label=words[delta<0?0:1];if(link.getAttribute('aria-label')!==label)link.setAttribute('aria-label',label);if(link.title!==label)link.title=label;
    }
  }};
  let overviewFrame=0;
  function fitOverview(){
    overviewFrame=0;
    const intro=document.querySelector('.intro,.detail-intro');
    const hero=document.querySelector('.hero,.detail-hero');
    const nav=[...document.querySelectorAll('.toc,.detail-toc')].find(node=>node.getClientRects().length);
    if(!intro?.getClientRects().length||!hero||!nav)return;
    const heroStyle=getComputedStyle(hero),navStyle=getComputedStyle(nav);
    const top=hero.getBoundingClientRect().top+scrollY;
    const space=innerHeight-16-top-parseFloat(heroStyle.marginBottom)-parseFloat(navStyle.marginTop)-nav.offsetHeight;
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
      node.animate([{opacity:0,filter:'blur(8px)',transform:'translateY(12px)'},{opacity:1,filter:'blur(0px)',transform:'translateY(0)'}],{duration:620,delay:index*65,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'});
    });
    const hero=document.querySelector('.hero,.detail-hero');
    hero?.animate([{opacity:0},{opacity:1}],{duration:620,easing:'ease-out'});
  }
  window.DetailOverview={refresh:scheduleOverview,enter:()=>requestAnimationFrame(enterProject)};
  window.addEventListener('resize',scheduleOverview,{passive:true});
  const intro=document.querySelector('.intro,.detail-intro');
  if(intro)new ResizeObserver(scheduleOverview).observe(intro);
  document.addEventListener('DOMContentLoaded',()=>{scheduleOverview();enterProject();});
  let leaving=false;
  document.addEventListener('click',event=>{
    const link=event.target.closest('.project-arrow,.detail-next-work');
    if(!link||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    event.preventDefault();event.stopPropagation();
    if(leaving)return;
    leaving=true;
    const intro=document.querySelector('.intro,.detail-intro');
    const animation=intro?.animate([{opacity:1,filter:'blur(0px)'},{opacity:0,filter:'blur(6px)'}],{duration:180,fill:'forwards'});
    Promise.resolve(animation?.finished).catch(()=>{}).then(()=>{location.assign(link.href);leaving=false;});
  },true);
  window.addEventListener('pageshow',()=>{leaving=false;});
  let fitFrame=0;
  const mediaSelector='.comparison,.comparison-frame,.aov-stage,.layer-stage,.source-image,.clock-model-frame,.case-image,.roto-process-frame,figure > .inspect,.pair video';
  function fitStages(){
    fitFrame=0;
    if(document.querySelector('.playback-scrubber.is-scrubbing'))return;
    const header=document.querySelector('.production-header,.site-header');
    const nav=[...document.querySelectorAll('.detail-toc,.toc')].find(n=>n.getClientRects().length);
    const available=(window.visualViewport?.height||innerHeight)-(header?.offsetHeight||0)-(nav?.offsetHeight||0)-32;
    if(available<180)return;
    document.querySelectorAll('.detail-stage').forEach(stage=>{
      if(!stage.getClientRects().length)return;
      const heading=stage.querySelector('h2,h3');if(!heading)return;
      const media=[...new Set(stage.querySelectorAll(mediaSelector))].filter(n=>n.closest('.detail-stage')===stage&&n.getBoundingClientRect().height>0&&!n.parentElement.closest(mediaSelector));
      if(!media.length)return;
      // Measure the designed layout, rather than enlarging the previous fit.
      media.forEach(node=>{node.style.removeProperty('max-width');if(node.matches('iframe,.source-image'))node.style.removeProperty('height');if(node.parentElement.classList.contains('motion-shell'))node.parentElement.style.removeProperty('max-width');});
      const rects=media.map(n=>n.getBoundingClientRect());
      const intervals=rects.map(r=>[r.top,r.bottom]).sort((a,b)=>a[0]-b[0]);
      let union=0,last=null;
      for(const [a,b] of intervals){if(last&&a<=last[1]+2)last[1]=Math.max(last[1],b);else{if(last)union+=last[1]-last[0];last=[a,b];}}
      if(last)union+=last[1]-last[0];
      if(union<1)return;
      const content=Math.max(...[...stage.children].map(child=>child.getBoundingClientRect().bottom))-heading.getBoundingClientRect().top;
      const factor=Math.min(1,Math.max(.05,(available-(content-union))/union));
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
  window.DetailStages={refresh(){document.querySelectorAll('.detail-stage').forEach(s=>stageObserver.observe(s));scheduleFit();},fit:fitStages};
  window.addEventListener('resize',scheduleFit,{passive:true});
  window.visualViewport?.addEventListener('resize',scheduleFit,{passive:true});
  document.addEventListener('load',scheduleFit,true);
  document.addEventListener('loadedmetadata',scheduleFit,true);
  // Keep section navigation available without changing the gallery's route hash.
  const mountNavigation = (nav, {header = document.querySelector('.production-header,.site-header'), updateHash = true} = {}) => {
    nav.detailNavigation?.destroy();
    nav.classList.add('detail-toc');
    let raf = 0, active = null, pinnedTarget = null;
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const targets = links.map(link => document.getElementById(link.hash.slice(1)));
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
      const edge = offset + nav.getBoundingClientRect().height + 60;
      let index = 0;
      targets.forEach((target, i) => {if (heading(target)?.getBoundingClientRect().top <= edge) index = i;});
      if (active === links[index]) return;
      active = links[index];
      links.forEach(link => link === active ? link.setAttribute('aria-current','location') : link.removeAttribute('aria-current'));
      if (active) {
        const left = active.getBoundingClientRect().left - nav.getBoundingClientRect().left + nav.scrollLeft;
        if (left < nav.scrollLeft + 12) nav.scrollLeft = Math.max(0, left - 12);
        else if (left + active.offsetWidth > nav.scrollLeft + nav.clientWidth - 12) nav.scrollLeft = left + active.offsetWidth - nav.clientWidth + 12;
      }
    };
    const schedule = () => {if (!raf) raf = requestAnimationFrame(update);};
    const sizeSections = () => {
      const available = (window.visualViewport?.height || innerHeight) - top() - nav.offsetHeight - 16;
      targets.forEach(target => {
        const title = heading(target);
        const section = target?.closest('.detail-stage') || target;
        if (!title || !section || !section.getClientRects().length) return;
        const inset = title.getBoundingClientRect().top - section.getBoundingClientRect().top;
        section.style.minHeight = `${Math.ceil(available + inset)}px`;
      });
    };
    const alignTarget=()=>{
      sizeSections();
      if(!pinnedTarget?.isConnected||!nav.getClientRects().length||!pinnedTarget.getClientRects().length)return;
      const y=Math.max(0,window.scrollY+pinnedTarget.getBoundingClientRect().top-top()-nav.offsetHeight-16);
      if(Math.abs(window.scrollY-y)>1)window.scrollTo({top:y,behavior:'instant'});
    };
    const unpin=()=>{pinnedTarget=null;};
    const pointer=event=>{if(!nav.contains(event.target))unpin();};
    const keyboard=event=>{if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)&&!event.target.closest('input,select,textarea'))unpin();};
    const click = event => {
      const link = event.target.closest('a');
      const index = links.indexOf(link), target = heading(targets[index]);
      if (index < 0 || !target) return;
      event.preventDefault();
      if (updateHash) history.replaceState(history.state, '', link.hash);
      pinnedTarget=target;
      fitStages();
      alignTarget();
    };
    nav.addEventListener('click',click);
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('detail-layout',alignTarget);
    window.addEventListener('wheel',unpin,{passive:true});
    window.addEventListener('touchmove',unpin,{passive:true});
    window.addEventListener('keydown',keyboard);
    window.addEventListener('pointerdown',pointer,{passive:true});
    const resize = new ResizeObserver(() => { schedule(); scheduleFit(); requestAnimationFrame(alignTarget); });
    resize.observe(nav);if(header)resize.observe(header);
    nav.detailNavigation={update:schedule,destroy(){cancelAnimationFrame(raf);resize.disconnect();nav.removeEventListener('click',click);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);window.removeEventListener('detail-layout',alignTarget);window.removeEventListener('wheel',unpin);window.removeEventListener('touchmove',unpin);window.removeEventListener('keydown',keyboard);window.removeEventListener('pointerdown',pointer);}};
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
