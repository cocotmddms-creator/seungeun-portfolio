(() => {
  const menu=document.querySelector('#site-menu');
  const toggle=document.querySelector('#site-menu-toggle');
  const close=()=>menu.close();
  toggle.addEventListener('click',()=>{menu.showModal();document.body.classList.add('site-menu-open');toggle.setAttribute('aria-expanded','true');});
  document.querySelector('#site-menu-close').addEventListener('click',close);
  menu.addEventListener('close',()=>{toggle.setAttribute('aria-expanded','false');if(!document.querySelector('#showreel-dialog').open){document.body.classList.remove('site-menu-open');toggle.focus({preventScroll:true});}});
  menu.querySelector('[data-menu-home]').addEventListener('click',event=>{event.preventDefault();close();navigate('home');window.scrollTo({top:0,behavior:'instant'});});
  menu.querySelector('[data-menu-close]').addEventListener('click',close);
  document.querySelector('#menu-work').addEventListener('click',()=>{
    close();navigate('home');
    requestAnimationFrame(()=>document.querySelector('#home-work').scrollIntoView({behavior:reduced()?'instant':'smooth',block:'start'}));
  });
  document.querySelectorAll('[data-home-project]').forEach(link=>link.addEventListener('click',()=>navigate('detail',Number(link.dataset.homeProject))));
  const reel=document.querySelector('#showreel-dialog');
  const frame=document.querySelector('#showreel-frame');
  document.querySelector('#menu-showreel').addEventListener('click',()=>{
    close();reel.showModal();document.body.classList.add('site-menu-open');
    document.querySelector('#gallery-video').pause();
    frame.src='https://www.youtube-nocookie.com/embed/SyeiHvFcal0?autoplay=1&rel=0&playsinline=1';
  });
  document.querySelector('#showreel-close').addEventListener('click',()=>reel.close());
  reel.addEventListener('close',()=>{frame.removeAttribute('src');document.body.classList.remove('site-menu-open');syncGalleryPlayback();toggle.focus({preventScroll:true});});
  const updateHeader=()=>document.body.classList.toggle('home-work-active',currentView==='home'&&scrollY>=innerHeight-100);
  window.addEventListener('scroll',updateHeader,{passive:true});updateHeader();
  const galleryObserver=new IntersectionObserver(()=>syncGalleryPlayback(),{threshold:0});
  galleryObserver.observe(document.querySelector('#gallery'));
})();
