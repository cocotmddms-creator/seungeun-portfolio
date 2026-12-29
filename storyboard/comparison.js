(() => {
  const screen=document.querySelector('.storyboard-screen');
  const nativeFilm=document.querySelector('#storyboard-video');
  const youtube=document.querySelector('#storyboard-youtube');
  if(!screen||(!nativeFilm&&!youtube))return;
  const messages={
    ko:{board:'콘티',film:'영상',previous:'이전 컷',next:'다음 컷',play:'재생',pause:'일시정지',seek:'재생 위치',cut:'컷',expand:'콘티 크게 보기',close:'닫기',hold:'애니메이션 중 콘티 고정',skip:'애니메이션 건너뛰기',animation:'애니메이션 구간',boardOnly:'콘티만 보기 · 영상 시점 미확인'},
    ja:{board:'絵コンテ',film:'映像',previous:'前のカット',next:'次のカット',play:'再生',pause:'一時停止',seek:'再生位置',cut:'カット',expand:'絵コンテを拡大',close:'閉じる',hold:'アニメーション中は絵コンテを固定',skip:'アニメーションをスキップ',animation:'アニメーション区間',boardOnly:'絵コンテのみ・映像のタイミングは未確認'},
    en:{board:'Storyboard',film:'Film',previous:'Previous cut',next:'Next cut',play:'Play',pause:'Pause',seek:'Playback position',cut:'Cut',expand:'Enlarge storyboard',close:'Close',hold:'Hold storyboard during animation',skip:'Skip animation',animation:'Animation sequence',boardOnly:'View storyboard only · video timing unconfirmed'}
  };
  const words=()=>messages[document.documentElement.lang]||messages.en;
  const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  const icon=(name)=>name==='play'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z"/></svg>':name==='pause'?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zm6 0h4v14h-4z"/></svg>':`<svg viewBox="0 0 24 24" aria-hidden="true"><path class="stroke" d="${name==='previous'?'m14 6-6 6 6 6':'m10 6 6 6-6 6'}"/></svg>`;
  let userPaused=false,nativeSeekLoad=null,requestedNativeTime=0,nativeSeekPending=false;
  const originalNativeSource=nativeFilm?.src;
  function seekNative(time){
    requestedNativeTime=time;
    const ranges=nativeFilm.seekable;
    if(Array.from({length:ranges.length},(_,i)=>[ranges.start(i),ranges.end(i)]).some(([start,end])=>time>=start&&time<=end)){
      nativeFilm.currentTime=time;return;
    }
    // A complete-file fallback is only needed on hosts without byte ranges.
    // It must never gate rendering of the storyboard or the film controls.
    if(!nativeSeekLoad){
      nativeSeekPending=true;
      nativeSeekLoad=window.loadSeekableVideo(nativeFilm,originalNativeSource).then(()=>{
        nativeFilm.currentTime=requestedNativeTime;nativePlayback.refresh();
      }).catch(error=>{
        nativeFilm.currentTime=requestedNativeTime;console.warn('Video seeking fallback unavailable:',error.message);
      }).finally(()=>{nativeSeekPending=false;});
    }
  }
  const nativeAdapter=nativeFilm?{
    time:()=>nativeFilm.currentTime||0,duration:()=>nativeFilm.duration||0,playing:()=>!nativeFilm.paused,
    play:()=>nativeFilm.play().catch(()=>{}),pause:()=>nativeFilm.pause(),seek:seekNative
  }:null;
  // This player owns its pause state. The common visibility controller still
  // pauses it outside the viewport or while the shared site menu is open.
  const nativePlayback=nativeAdapter?window.observeVideoPlayback(screen,()=>{if(!userPaused)return nativeAdapter.play();},()=>nativeAdapter.pause()):null;
  async function youtubeAdapter(){
    if(!window.YT?.Player)await new Promise((resolve,reject)=>{
      const previous=window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady=()=>{previous?.();resolve();};
      const script=document.createElement('script');script.src='https://www.youtube.com/iframe_api';script.onerror=reject;document.head.append(script);
    });
    return new Promise(resolve=>{
      const player=new YT.Player(youtube,{events:{onReady:()=>{
        player.mute();
        resolve({time:()=>player.getCurrentTime()||0,duration:()=>player.getDuration()||0,playing:()=>player.getPlayerState()===YT.PlayerState.PLAYING,play:()=>player.playVideo(),pause:()=>player.pauseVideo(),seek:t=>player.seekTo(t,true)});
      }}});
    });
  }
  // Build the storyboard layout right away. The sheet images fill in as they
  // arrive, so a slow connection never leaves the film on its own.
  Promise.resolve().then(()=>{
    const config=window.StoryboardProjects?.[document.body.dataset.storyboard];if(!config)throw new Error('Unknown storyboard project');
    const sheets=config.sheets.map(src=>{
      const image=new Image();let retried=false;
      image.onerror=()=>{if(retried){screen.dataset.comparisonStatus='source-assets-unavailable';console.warn('Storyboard source image unavailable');return;}retried=true;setTimeout(()=>{image.src=src;},1200);};
      image.src=src;
      return {get src(){return image.src;},naturalWidth:config.sourceSize[0],naturalHeight:config.sourceSize[1]};
    });
    mount(config,sheets);
  }).catch(error=>{screen.dataset.comparisonStatus='source-assets-unavailable';console.warn(error.message);});
  function mount(config,sheets){
    const grid=document.createElement('div');grid.className='storyboard-comparison';
    grid.style.setProperty('--board-frame-ratio',`${config.frameGrid.width}/${config.frameGrid.height}`);
    grid.innerHTML='<div class="storyboard-panel"><div class="storyboard-panel-head"><span data-message="board"></span><output class="storyboard-cut-count"></output></div><button type="button" class="storyboard-current inspect" aria-haspopup="dialog"><span class="storyboard-crop"></span></button></div><div class="storyboard-panel storyboard-film-panel"><div class="storyboard-panel-head"><span data-message="film"></span><select class="storyboard-animation-mode" hidden></select></div></div>';
    const filmHost=screen.querySelector('.storyboard-film,.film-embed');grid.querySelector('.storyboard-film-panel').append(filmHost);
    screen.prepend(grid);
    const controls=document.createElement('div');controls.className='motion-controls storyboard-controls';
    controls.innerHTML=`<button type="button" class="motion-play" data-play>${icon('pause')}</button><input type="range" class="playback-scrubber" data-seek min="0" max="0" step="0.001" value="0" disabled><output class="motion-time" data-time>00:00 / 00:00</output><div class="storyboard-cut-controls"><button type="button" data-cut-previous>${icon('previous')}</button><button type="button" data-cut-next>${icon('next')}</button></div>`;
    const strip=document.createElement('nav');strip.className='storyboard-cut-strip';
    grid.after(controls,strip);
    const board=grid.querySelector('.storyboard-current');
    const frame=board.querySelector('.storyboard-crop');
    const count=grid.querySelector('.storyboard-cut-count');
    const mode=grid.querySelector('.storyboard-animation-mode');
    const play=controls.querySelector('[data-play]'),seek=controls.querySelector('[data-seek]'),time=controls.querySelector('[data-time]');play.disabled=!nativeAdapter;
    const previous=controls.querySelector('[data-cut-previous]'),next=controls.querySelector('[data-cut-next]');
    const dialog=document.createElement('dialog');dialog.className='storyboard-board-dialog';
    dialog.innerHTML='<div class="dialog-head"><span data-board-dialog-title></span><div class="dialog-actions"><button type="button" data-board-close></button></div></div><div class="lightbox-stage"><div class="storyboard-crop storyboard-large-crop"></div></div>';
    document.body.append(dialog);const largeFrame=dialog.querySelector('.storyboard-crop');
    let adapter=nativeAdapter,index=0,lastAuto=null,manual=false,animation='hold',raf=0,lastUpdate=0,wasPlaying=false,pendingSeek=null;
    const format=seconds=>{const s=Math.max(0,Math.floor(Number(seconds)||0));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};
    const scrubber=window.attachPlaybackScrubber(seek,{
      isReady:()=>Boolean(adapter&&adapter.duration()>0),isPlaying:()=>Boolean(adapter?.playing()),
      pause:()=>adapter?.pause(),resume:()=>adapter?.play(),
      seek:value=>{manual=false;lastAuto=null;pendingSeek={target:value,until:performance.now()+2500};adapter?.seek(value);}
    });
    const crop=(element,cut)=>{
      const image=sheets[cut.sheet];const column=cut.cell%5,row=Math.floor(cut.cell/5);
      const x=config.frameGrid.x[column],y=config.frameGrid.y[row],w=config.frameGrid.width,h=config.frameGrid.height;
      element.style.aspectRatio=`${w}/${h}`;
      element.style.backgroundImage=`url("${image.src}")`;element.style.backgroundSize=`${image.naturalWidth/w*100}% ${image.naturalHeight/h*100}%`;
      element.style.backgroundPosition=`${x/(image.naturalWidth-w)*100}% ${y/(image.naturalHeight-h)*100}%`;
    };
    config.cuts.forEach((cut,i)=>{
      const button=document.createElement('button');button.type='button';button.dataset.cut=String(i);
      const thumb=document.createElement('span');thumb.className='storyboard-crop';crop(thumb,cut);
      const number=document.createElement('span');number.className='storyboard-thumb-number';number.textContent=String(i+1).padStart(2,'0');
      button.append(thumb,number);button.addEventListener('click',()=>select(i,true));strip.append(button);
    });
    function select(i,fromUser=false){
      index=Math.max(0,Math.min(config.cuts.length-1,i));const cut=config.cuts[index];
      crop(frame,cut);crop(largeFrame,cut);count.textContent=`${String(index+1).padStart(2,'0')} / ${config.cuts.length}`;
      [...strip.children].forEach((button,j)=>{if(j===index)button.setAttribute('aria-current','true');else button.removeAttribute('aria-current');});
      previous.disabled=index===0;next.disabled=index===config.cuts.length-1;
      board.setAttribute('aria-label',`${words().expand} · ${words().cut} ${index+1}`);
      dialog.querySelector('[data-board-dialog-title]').textContent=`${words().board} · ${String(index+1).padStart(2,'0')} / ${config.cuts.length}`;
      const thumb=strip.children[index];
      if(thumb){const left=thumb.offsetLeft-strip.offsetLeft;if(left<strip.scrollLeft||left+thumb.offsetWidth>strip.scrollLeft+strip.clientWidth)strip.scrollTo({left:Math.max(0,left-strip.clientWidth/2+thumb.offsetWidth/2),behavior:fromUser&&!reduced()?'smooth':'instant'});}
      if(fromUser){manual=true;if(cut.range&&adapter){
        // Seek inside the first frame rather than onto its rounded boundary.
        // Keep the selected cut while an asynchronous YouTube seek catches up.
        const target=cut.range[0]+Math.min(.01,(cut.range[1]-cut.range[0])/4);
        pendingSeek={target,until:performance.now()+2500};adapter.seek(target);lastAuto=index;
      }}
    }
    function translate(){
      const t=words();grid.querySelectorAll('[data-message]').forEach(node=>node.textContent=t[node.dataset.message]);
      previous.setAttribute('aria-label',t.previous);next.setAttribute('aria-label',t.next);seek.setAttribute('aria-label',t.seek);strip.setAttribute('aria-label',t.board);
      dialog.querySelector('[data-board-close]').textContent=t.close;dialog.setAttribute('aria-label',t.expand);
      [...strip.children].forEach((button,i)=>{const label=`${t.cut} ${i+1}`+(config.cuts[i].range?'':` · ${t.boardOnly}`);button.setAttribute('aria-label',label);button.title=config.cuts[i].range?'':t.boardOnly;});
      mode.replaceChildren();for(const key of ['hold','skip']){const option=document.createElement('option');option.value=key;option.textContent=t[key];option.selected=key===animation;mode.append(option);}
      mode.setAttribute('aria-label',t.animation);select(index);
    }
    function sync(now){
      raf=requestAnimationFrame(sync);if(now-lastUpdate<75||!adapter)return;lastUpdate=now;
      if(nativeFilm&&(nativeFilm.seeking||nativeFilm.readyState<2))return;
      const current=adapter.time(),duration=adapter.duration(),playing=adapter.playing();
      if(pendingSeek&&!nativeSeekPending&&(Math.abs(current-pendingSeek.target)<.15||now>=pendingSeek.until))pendingSeek=null;
      const interval=config.animation;
      if(pendingSeek){
        // Preserve the requested storyboard until the media has reached it.
      }else if(interval&&current>=interval.start&&current<interval.end){
        if(animation==='skip'&&playing){adapter.seek(interval.end);manual=false;return;}
        if(!manual&&index!==interval.hold-1)select(interval.hold-1);
      }else{
        const matched=config.cuts.findIndex(cut=>cut.range&&current>=cut.range[0]&&current<cut.range[1]);
        if(matched>=0&&matched!==lastAuto){manual=false;lastAuto=matched;if(index!==matched)select(matched);}
      }
      seek.disabled=!(duration>0&&Number.isFinite(duration));if(!seek.disabled){seek.max=String(duration);scrubber.update(current);}
      time.textContent=`${format(current)} / ${format(duration)}`;
      if(play.dataset.playing!==String(playing)){play.dataset.playing=String(playing);play.innerHTML=icon(playing?'pause':'play');}
      play.setAttribute('aria-label',words()[playing?'pause':'play']);
    }
    play.addEventListener('click',()=>{if(!adapter)return;userPaused=adapter.playing();if(userPaused)adapter.pause();else adapter.play();});
    previous.addEventListener('click',()=>select(index-1,true));next.addEventListener('click',()=>select(index+1,true));
    strip.addEventListener('keydown',event=>{
      const direction=event.key==='ArrowLeft'?-1:event.key==='ArrowRight'?1:0;if(!direction)return;
      event.preventDefault();const focused=event.target.closest('[data-cut]');
      select((focused?Number(focused.dataset.cut):index)+direction,true);strip.children[index].focus({preventScroll:true});
    });
    mode.hidden=!config.animation;mode.addEventListener('change',()=>{animation=mode.value;manual=false;});
    board.addEventListener('click',()=>{wasPlaying=Boolean(adapter?.playing());adapter?.pause();document.body.classList.add('modal-open');dialog.showModal();document.dispatchEvent(new Event('visibilitychange'));});
    dialog.querySelector('[data-board-close]').addEventListener('click',()=>dialog.close());
    dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(wasPlaying&&!userPaused)adapter?.play();document.dispatchEvent(new Event('visibilitychange'));board.focus({preventScroll:true});});
    translate();select(0);raf=requestAnimationFrame(sync);
    new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
    if(youtube)youtubeAdapter().then(result=>{adapter=result;play.disabled=false;window.observeVideoPlayback(screen,()=>{if(!userPaused)adapter.play();},()=>adapter.pause());}).catch(()=>{play.disabled=true;});
    screen.dataset.comparisonStatus='ready';window.DetailStages.refresh();
    window.addEventListener('pagehide',()=>cancelAnimationFrame(raf));window.addEventListener('pageshow',event=>{if(event.persisted)raf=requestAnimationFrame(sync);});
  }
})();
