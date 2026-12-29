(() => {
  const words={
    ko:{previous:'이전 작품',next:'다음 작품',expand:'영상 크게 보기',fullscreen:'전체화면',close:'닫기',youtube:'YouTube에서 보기 ↗',openMenu:'메뉴 열기',closeMenu:'메뉴 닫기',description:'김승은의 스토리보드 작업.'},
    ja:{previous:'前の作品',next:'次の作品',expand:'動画を拡大',fullscreen:'全画面',close:'閉じる',youtube:'YouTubeで見る ↗',openMenu:'メニューを開く',closeMenu:'メニューを閉じる',description:'キム・スンウンの絵コンテ作品。'},
    en:{previous:'Previous project',next:'Next project',expand:'Expand video',fullscreen:'Fullscreen',close:'Close',youtube:'Watch on YouTube ↗',openMenu:'Open menu',closeMenu:'Close menu',description:'Storyboard work by Seungeun Kim.'}
  };
  let stored='ko';try{stored=localStorage.getItem('sk-language')||'ko';}catch{}
  let language=new URLSearchParams(location.search).get('lang')||stored;
  if(!words[language])language='ko';
  const film=document.querySelector('#storyboard-video');
  const dialog=document.querySelector('#film-dialog');
  const large=document.querySelector('#large-film');
  const heading=document.querySelector('h1').textContent;
  function update(){
    const text=words[language];document.documentElement.lang=language;
    document.querySelector('meta[name=description]').content=heading+' — '+text.description;
    document.querySelectorAll('[data-word]').forEach(node=>node.textContent=text[node.dataset.word]);
    document.querySelectorAll('[data-label]').forEach(node=>node.setAttribute('aria-label',text[node.dataset.label]));
    document.querySelectorAll('[data-detail-lang]').forEach(link=>{
      if(link.dataset.detailLang===language)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');
      const url=new URL(location.href);url.searchParams.set('lang',link.dataset.detailLang);link.href=url.href;
    });
    document.querySelectorAll('[data-index-link],[data-peer]').forEach(link=>{
      const url=new URL(link.href);url.searchParams.set('lang',language);link.href=url.href;
    });
    document.querySelector('#site-menu-toggle').setAttribute('aria-label',text.openMenu);
    document.querySelector('#site-menu-close').setAttribute('aria-label',text.closeMenu);
    document.querySelector('#showreel-close').setAttribute('aria-label',text.close);
  }
  document.querySelectorAll('[data-detail-lang]').forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault();language=link.dataset.detailLang;
    try{localStorage.setItem('sk-language',language);}catch{}
    const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(history.state,'',url);update();
  }));
  if(film){
    let resume=false;
    document.querySelector('#open-film').addEventListener('click',()=>{
      resume=!film.paused;const time=film.currentTime;
      large.src=film.currentSrc||film.src;large.muted=true;large.loop=true;large.currentTime=time;
      document.body.classList.add('modal-open');dialog.showModal();
      document.dispatchEvent(new Event('visibilitychange'));large.play().catch(()=>{});
    });
    document.querySelector('#film-close').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{
      if(Number.isFinite(large.currentTime))film.currentTime=large.currentTime;
      large.pause();large.removeAttribute('src');large.load();document.body.classList.remove('modal-open');
      document.dispatchEvent(new Event('visibilitychange'));if(resume)film.play().catch(()=>{});
      document.querySelector('#open-film').focus({preventScroll:true});
    });
    document.querySelector('#film-fullscreen').addEventListener('click',()=>{
      if(large.requestFullscreen)large.requestFullscreen().catch(()=>{});
      else if(large.webkitEnterFullscreen)large.webkitEnterFullscreen();
    });
  }
  update();
})();
