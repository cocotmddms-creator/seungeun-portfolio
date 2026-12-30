(() => {
  const standalone=document.body.classList.contains('detail-document');
  const rootURL=()=>{const url=new URL(standalone?'../../':'./',location.href);url.searchParams.set('lang',document.documentElement.lang);url.searchParams.set('v','60');return url;};
  const reducedMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const menu=document.querySelector('#site-menu');
  const toggle=document.querySelector('#site-menu-toggle');
  const reel=document.querySelector('#showreel-dialog');
  const frame=document.querySelector('#showreel-frame');
  const close=()=>menu.close();
  const go=section=>{
    close();
    if(standalone){const url=rootURL();url.hash=section;location.assign(url);return;}
    navigate(section==='about'?'about':'home');
    if(section==='work'){
      history.replaceState(null,'',location.pathname+location.search+'#work');
      requestAnimationFrame(()=>document.querySelector('#home-work').scrollIntoView({behavior:reducedMotion()?'instant':'smooth',block:'start'}));
    }else if(section==='home')window.scrollTo({top:0,behavior:'instant'});
  };
  toggle.addEventListener('click',()=>{menu.showModal();document.body.classList.add('site-menu-open');toggle.setAttribute('aria-expanded','true');});
  document.querySelector('#site-menu-close').addEventListener('click',close);
  menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');if(!reel.open){document.body.classList.remove('site-menu-open');toggle.focus({preventScroll:true});}});
  menu.querySelector('[data-menu-home]').addEventListener('click',event=>{event.preventDefault();go('home');});
  menu.querySelector('[data-menu-close]').addEventListener('click',event=>{event.preventDefault();event.stopPropagation();go('about');});
  document.querySelector('#menu-work').addEventListener('click',()=>go('work'));
  document.querySelectorAll('[data-home-project]').forEach(link=>link.addEventListener('click',()=>navigate('detail',Number(link.dataset.homeProject))));
  document.querySelector('#menu-showreel').addEventListener('click',()=>{
    close();reel.showModal();document.body.classList.add('site-menu-open');
    document.querySelectorAll('video').forEach(video=>video.pause());
    frame.src='https://www.youtube-nocookie.com/embed/wrcpWTEGqKM?autoplay=1&rel=0&playsinline=1';
  });
  document.querySelector('#showreel-close').addEventListener('click',()=>reel.close());
  reel.addEventListener('close',()=>{frame.removeAttribute('src');document.body.classList.remove('site-menu-open');document.dispatchEvent(new Event('visibilitychange'));toggle.focus({preventScroll:true});});
  if(standalone)return;

  const gallery=document.querySelector('#gallery');
  let scrollFrame=0;
  const updateScroll=()=>{
    scrollFrame=0;
    const progress=Math.min(1,Math.max(0,scrollY/Math.max(1,gallery.offsetHeight)));
    const eased=progress*progress*(3-2*progress);
    gallery.style.setProperty('--home-darkness',String(eased*.9));
    document.body.style.setProperty('--home-header-opacity',String(eased));
    syncGalleryPlayback();
  };
  const scheduleScroll=()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(updateScroll);};
  window.addEventListener('scroll',scheduleScroll,{passive:true});window.addEventListener('resize',scheduleScroll);
  new MutationObserver(scheduleScroll).observe(document.body,{attributes:true,attributeFilter:['data-view']});
  updateScroll();
  const scrollToWork=()=>{if(location.hash==='#work'){const category=new URLSearchParams(location.search).get('category');if(category==='nuke-tools')document.querySelector('#nuke-tools-category').open=true;if(category==='storyboard')document.querySelector('#storyboard-category').open=true;requestAnimationFrame(()=>document.querySelector('#home-work').scrollIntoView({behavior:'instant',block:'start'}));}};
  window.addEventListener('hashchange',scrollToWork);scrollToWork();

  // Each visit to the home hero advances to Work after five seconds.
  let homeScrollTimer=0,homeScrollFrame=0;
  const stopHomePreview=()=>{cancelAnimationFrame(homeScrollFrame);homeScrollFrame=0;};
  const revealWorkPreview=()=>{
    const from=scrollY,target=Math.max(0,gallery.offsetTop+gallery.offsetHeight-innerHeight*.4);
    if(reducedMotion()){window.scrollTo({top:target,behavior:'instant'});return;}
    const started=performance.now();
    const step=now=>{
      const progress=Math.min(1,(now-started)/1400);
      const eased=(1-Math.cos(Math.PI*progress))/2;
      window.scrollTo({top:from+(target-from)*eased,behavior:'instant'});
      homeScrollFrame=progress<1?requestAnimationFrame(step):0;
    };
    homeScrollFrame=requestAnimationFrame(step);
  };
  const cancelHomeScroll=()=>{clearTimeout(homeScrollTimer);homeScrollTimer=0;};
  const scheduleHomeScroll=()=>{
    cancelHomeScroll();stopHomePreview();
    if(document.body.dataset.view!=='home'||location.hash==='#work'||scrollY>1||document.hidden||document.querySelector('dialog[open]'))return;
    homeScrollTimer=setTimeout(()=>{
      homeScrollTimer=0;
      if(document.body.dataset.view==='home'&&scrollY<=1&&!document.hidden&&!document.querySelector('dialog[open]')){
        revealWorkPreview();
      }
    },5000);
  };
  new MutationObserver(()=>requestAnimationFrame(scheduleHomeScroll)).observe(document.body,{attributes:true,attributeFilter:['data-view']});
  window.addEventListener('scroll',cancelHomeScroll,{passive:true});
  for(const event of ['wheel','touchstart','pointerdown','keydown'])window.addEventListener(event,stopHomePreview,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelHomeScroll();stopHomePreview();}});
  document.addEventListener('click',event=>{
    if(event.target.closest('[data-home],[data-menu-home]'))requestAnimationFrame(scheduleHomeScroll);
    else if(event.target.closest('#site-menu-toggle,#menu-work,#menu-showreel,[data-route]'))cancelHomeScroll();
  });
  scheduleHomeScroll();

  // A spring-following preview for the five Work links, using our own project images.
  let links=null;
  const preview=document.createElement('div');preview.className='work-hover-preview';preview.setAttribute('aria-hidden','true');
  const image=document.createElement('img');image.alt='';const previewTitle=document.createElement('span');previewTitle.className='work-hover-title';preview.append(image,previewTitle);document.body.append(preview);
  const finePointer=matchMedia('(hover: hover) and (pointer: fine)');
  let active=null,animation=0,lastTime=0,x=0,y=0,targetX=0,targetY=0,vx=0,vy=0,angle=0,linkEdge=0;
  const bounds=(px,py)=>{
    const width=preview.offsetWidth,height=preview.offsetHeight;
    return [Math.max(12,Math.min(innerWidth-width-12,Math.max(linkEdge+40,px+100))),Math.max(76,Math.min(innerHeight-height-12,py-height/2))];
  };
  const place=()=>{preview.style.transform=`translate3d(${x}px,${y}px,0) rotate(${angle}deg)`;};
  const tick=time=>{
    const dt=Math.min((time-lastTime)/1000||1/60,1/30);lastTime=time;
    vx+=(160*(targetX-x)-22*vx)*dt;vy+=(160*(targetY-y)-22*vy)*dt;x+=vx*dt;y+=vy*dt;
    angle+=(Math.max(-8,Math.min(8,vx*.018))-angle)*.16;place();
    if(active&&(Math.abs(targetX-x)+Math.abs(targetY-y)+Math.abs(vx)+Math.abs(vy)+Math.abs(angle)>.1))animation=requestAnimationFrame(tick);
    else animation=0;
  };
  const follow=(px,py,immediate=false)=>{
    [targetX,targetY]=bounds(px,py);
    if(immediate||reducedMotion()){x=targetX;y=targetY;vx=vy=angle=0;place();}
    if(!reducedMotion()&&!animation){lastTime=performance.now();animation=requestAnimationFrame(tick);}
  };
  const show=(link,px,py)=>{
    const first=!active;active=link;links=link.closest('.compositing-links');
    linkEdge=Math.max(...[...links.children].map(node=>node.getBoundingClientRect().right));
    const project=projects[Number(link.dataset.homeProject)];
    image.hidden=Boolean(link.dataset.previewTitle);previewTitle.hidden=!image.hidden;previewTitle.textContent=link.dataset.previewTitle||'';if(!image.hidden)image.src=link.dataset.preview||poster(project.poster||project.id);
    follow(px,py,first);preview.classList.add('is-active');links.classList.add('has-preview');
  };
  const hide=()=>{active=null;preview.classList.remove('is-active');links?.classList.remove('has-preview');cancelAnimationFrame(animation);animation=0;};
  document.querySelectorAll('[data-home-project],[data-home-tool],[data-home-storyboard]').forEach(link=>{
    link.addEventListener('pointerenter',event=>{if(finePointer.matches&&event.pointerType!=='touch')show(link,event.clientX,event.clientY);});
    link.addEventListener('pointermove',event=>{if(active===link)follow(event.clientX,event.clientY);});
    link.addEventListener('pointerleave',hide);
    link.addEventListener('focus',()=>{if(finePointer.matches&&link.matches(':focus-visible')){const box=link.getBoundingClientRect();show(link,box.right,box.y+box.height/2);}});
    link.addEventListener('blur',hide);link.addEventListener('click',hide);
  });
  document.querySelectorAll('.compositing-category').forEach(category=>category.addEventListener('toggle',hide));
  window.addEventListener('scroll',hide,{passive:true});window.addEventListener('resize',hide);finePointer.addEventListener('change',hide);
  new MutationObserver(hide).observe(document.body,{attributes:true,attributeFilter:['data-view']});
})();
