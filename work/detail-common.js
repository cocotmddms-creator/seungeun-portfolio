(() => {
  const project = location.pathname.split('/').filter(Boolean).slice(-1)[0];
  const valid = ['ko', 'ja', 'en'];
  let lang = new URLSearchParams(location.search).get('lang');
  try { if (!valid.includes(lang)) lang = localStorage.getItem('sk-language'); } catch {}
  if (!valid.includes(lang)) lang = 'ko';
  const dictionary = window.detailTranslations || {};
  const order=['matte','text','clocks','roto','fx'];
  const categories={ko:['매트 페인팅','리무빙·문구 교체','실사·CG 합성','로토스코핑','FX 합성'],ja:['マットペイント','文字の除去・差し替え','実写・CG合成','ロトスコープ','FX合成'],en:['Matte Painting','Cleanup / Text Replacement','CG Integration','Rotoscoping','FX Compositing']};
  const next=order[(order.indexOf(project)+1)%order.length];
  const footer=document.querySelector('.closing');
  if(footer){footer.dataset.noTranslate='';footer.innerHTML='<a class="detail-previous-work"><span></span><strong></strong></a><a class="detail-next-work"><span></span><strong></strong></a>';}
  function updateNavigation(){
    window.DetailProjectNavigation.mount(document.querySelector('.hero'),project,lang);
    if(footer){
      const previous=order[(order.indexOf(project)+order.length-1)%order.length];
      for(const [side,destination] of [['previous',previous],['next',next]]){
        const link=footer.querySelector(`.detail-${side}-work`);
        link.href=['matte','text','clocks'].includes(destination)?`../${destination}/?lang=${lang}&v=43`:`../../?lang=${lang}&v=43#work/${destination}`;
        const labels=side==='previous'?{ko:'이전 작품',ja:'前の作品',en:'Previous project'}:{ko:'다음 작품',ja:'次の作品',en:'Next project'};
        link.querySelector('span').textContent=labels[lang];link.querySelector('strong').textContent=categories[lang][order.indexOf(destination)];
      }
    }
    document.querySelectorAll('.clock-model-frame').forEach(frame=>{frame.title=frame.hasAttribute('data-environment')?{ko:'3D 환경',ja:'3D空間',en:'3D environment'}[lang]:{ko:'시계 3D 모델',ja:'時計3Dモデル',en:'Clock 3D models'}[lang];frame.contentWindow?.postMessage({type:'portfolio-language',language:lang},location.origin);});
  }
  window.addEventListener('message',event=>{if(event.origin===location.origin&&event.data?.type==='portfolio-viewer-ready')updateNavigation();});
  const nodeMemory = new WeakMap(), attributeMemory = new WeakMap();
  const containsKorean = s => /[가-힣]/.test(s);
  function translate(source) {
    if (lang === 'ko') return source;
    const key = source.trim(), pair = dictionary[key];
    if (pair) return source.replace(key, pair[lang === 'ja' ? 0 : 1]);
    const frame = key.match(/^(원본 영상|최종 영상|원본|문구 교체와 밝기 조정을 마친 최종 합성) · (\d+)프레임\.?$/);
    if (frame) {
      const names = {'원본 영상':['元映像','Original video'],'최종 영상':['完成映像','Final video'],'원본':['元映像','Original'],'문구 교체와 밝기 조정을 마친 최종 합성':['文字と明るさを調整した最終合成','Final text replacement and brightness adjustment']};
      return `${names[frame[1]][lang==='ja'?0:1]} · ${lang==='ja'?frame[2]+'フレーム':'frame '+frame[2]}`;
    }
    if (/^\d+프레임$/.test(key)) return lang==='ja'?key.replace('프레임','フレーム'):'Frame '+key.replace('프레임','');
    if(key.includes(' · ')) {
      const parts=key.split(' · ');
      const converted=parts.map(p=>dictionary[p]?.[lang==='ja'?0:1]||p);
      if(converted.some((p,i)=>p!==parts[i])) return converted.join(' · ');
    }
    return source;
  }
  function updateText(node) {
    const value=node.nodeValue;
    let memory=nodeMemory.get(node);
    if(!memory || (value!==memory.last && value!==memory.source)) memory={source:value,last:value};
    const result=translate(memory.source);
    if(value!==result) node.nodeValue=result;
    memory.last=result;nodeMemory.set(node,memory);
  }
  function translatePage() {
    window.DetailText.refresh(document.querySelector('main'),translate);
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest('script,style,[data-no-translate],[data-formatted-prose]')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});
    let node;while(node=walker.nextNode()) updateText(node);
    document.querySelectorAll('[alt],[aria-label]').forEach(el=>{
      const memory=attributeMemory.get(el)||{};
      for(const attr of ['alt','aria-label']) {
        if(!el.hasAttribute(attr)) continue;
        const value=el.getAttribute(attr);
        let state=memory[attr];
        if(!state || (value!==state.last && value!==state.source)) state={source:value,last:value};
        let translated=translate(state.source);
        if(lang!=='ko' && containsKorean(translated)) {
          translated=attr==='alt'?(lang==='ja'?'制作過程の画像':'Production process image'):(lang==='ja'?'作品の比較・再生':'Project comparison and playback');
        }
        if(value!==translated) el.setAttribute(attr,translated);
        state.last=translated;memory[attr]=state;
      }
      attributeMemory.set(el,memory);
    });
    const pageTitle={'matte':'매트 페인팅 · Seungeun Kim','text':'리무빙·문구 교체 · Seungeun Kim','clocks':'실사·CG 합성 · Seungeun Kim'}[project];
    document.title=translate(pageTitle);
    if(document.documentElement.lang!==lang)document.documentElement.lang=lang;
    updateNavigation();
    document.querySelectorAll('[data-detail-lang]').forEach(a=>{
      a.href='?lang='+a.dataset.detailLang+location.hash;
      if(a.dataset.detailLang===lang)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('[data-index-link]').forEach(a=>a.href=`../../?lang=${lang}&project=${project}#home`);
  }
  let scheduled=false;
  const observer=new MutationObserver(()=>{
    if(scheduled)return;scheduled=true;
    requestAnimationFrame(()=>{scheduled=false;observer.disconnect();translatePage();watch();});
  });
  function watch(){observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['alt','aria-label']});}
  document.querySelectorAll('[data-detail-lang]').forEach(a=>a.addEventListener('click',e=>{
    e.preventDefault();lang=a.dataset.detailLang;
    try{localStorage.setItem('sk-language',lang);}catch{}
    const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
    observer.disconnect();translatePage();watch();
  }));
  translatePage();watch();
  function back(){location.assign(`../../?lang=${lang}&project=${project}#home`);}
  let amount=0,last=0;
  window.addEventListener('wheel',e=>{
    if(e.ctrlKey||document.querySelector('dialog[open]')||e.deltaY>=0||scrollY>1){amount=0;return;}
    const now=performance.now();if(now-last>180)amount=0;last=now;
    amount+=Math.abs(e.deltaY)*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);
    if(amount>=70){e.preventDefault();back();}
  },{passive:false});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]'))back();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('video').forEach(v=>v.pause());});
  // Preserve work-specific fullscreen playback in browsers that support it.
  document.addEventListener('click',e=>{
    if(!e.target.closest('#open-player,#play-final'))return;
    queueMicrotask(()=>{const d=document.querySelector('#video-dialog[open]');if(d?.requestFullscreen&&document.fullscreenEnabled)d.requestFullscreen().catch(()=>{});});
  });
  const vd=document.querySelector('#video-dialog');
  vd?.addEventListener('close',()=>{if(document.fullscreenElement===vd)document.exitFullscreen().catch(()=>{});});
})();
