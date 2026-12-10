(() => {
  const instances=[];
  const words={
    ko:{play:'비교 영상 재생',pause:'일시정지',seek:'비교 영상 재생 위치',expand:'크게 보기',close:'원래 크기로',loading:'비교 영상 불러오는 중',error:'비교 영상을 불러오지 못했습니다. 다시 재생해 주세요.'},
    ja:{play:'比較映像を再生',pause:'一時停止',seek:'比較映像の再生位置',expand:'全画面で比較',close:'元の大きさに戻す',loading:'比較映像を読み込み中',error:'比較映像を読み込めませんでした。もう一度再生してください。'},
    en:{play:'Play comparison',pause:'Pause',seek:'Comparison playback position',expand:'Expand comparison',close:'Return to page',loading:'Loading comparison',error:'The comparison could not load. Please try again.'}
  };
  const labels=()=>words[document.documentElement.lang]||words.ko;
  const time=window.formatPlaybackTime;

  class MotionComparison {
    constructor(root){
      this.root=root;this.pair=root.dataset.motionMode==='pair';this.token=0;this.duration=0;this.ready=false;
      this.shell=document.createElement('div');this.shell.className='motion-shell';
      root.before(this.shell);this.shell.append(root);
      if(!this.pair&&this.shell.nextElementSibling?.classList.contains('compare-labels'))this.shell.append(this.shell.nextElementSibling);
      this.before=this.video(false);this.after=this.video(true);
      const cells=this.pair?[...root.querySelectorAll('.motion-cell')]:[root,root];
      cells[0].append(this.before);cells[1].append(this.after);
      this.controls=document.createElement('div');this.controls.className='motion-controls';this.controls.dataset.noTranslate='';
      this.controls.innerHTML='<button type="button" class="motion-play"></button><input class="motion-seek" type="range" min="0" max="1" step="0.001" value="0" disabled><span class="motion-time">00:00 / 00:00</span><button type="button" class="motion-expand"></button><span class="motion-status" role="status" hidden></span>';
      this.shell.append(this.controls);this.playButton=this.controls.querySelector('.motion-play');this.seek=this.controls.querySelector('input');this.stamp=this.controls.querySelector('.motion-time');this.expandButton=this.controls.querySelector('.motion-expand');this.status=this.controls.querySelector('.motion-status');
      this.playButton.addEventListener('click',()=>this.toggle());
      this.scrubber=window.attachPlaybackScrubber(this.seek,{
        isReady:()=>this.ready,isPlaying:()=>!this.after.paused,pause:()=>this.pause(),
        seek:value=>{this.after.currentTime=value;this.before.currentTime=value;this.root.classList.add('motion-started');this.draw();},
        resume:()=>this.toggle()
      });
      this.expandButton.addEventListener('click',()=>this.expand());
      this.after.addEventListener('timeupdate',()=>{this.sync();this.draw();});
      for(const event of ['play','pause','seeked'])this.after.addEventListener(event,()=>this.draw());
      this.after.addEventListener('seeked',()=>this.sync(true));
      this.after.addEventListener('ended',()=>this.pause());
      for(const v of [this.before,this.after])v.addEventListener('error',()=>{if(v.getAttribute('src'))this.failed();});
      root.querySelector('input[type=range]')?.addEventListener('input',e=>root.style.setProperty('--split',e.target.value+'%'));
      root.motionComparison=this;this.draw();instances.push(this);
      this.preloader=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){this.preloader.disconnect();this.prepare();}},{rootMargin:'200px'});
      this.preloader.observe(this.shell);
      this.autoplay=window.observeVideoPlayback(this.shell,()=>this.after.paused&&!this.scrubber.active?this.toggle():undefined,()=>this.pause());
    }
    video(after){const v=document.createElement('video');v.className='motion-video'+(!this.pair&&after?' motion-video-after':'');v.muted=true;v.playsInline=true;v.preload='none';v.setAttribute('disablepictureinpicture','');return v;}
    source(v,src){
      return window.loadSeekableVideo(v,src);
    }
    async load(){
      const token=++this.token;this.playButton.disabled=true;this.status.hidden=false;this.status.textContent=labels().loading;
      await Promise.all([this.source(this.before,this.root.dataset.motionBefore),this.source(this.after,this.root.dataset.motionAfter)]);
      if(token!==this.token)return false;
      this.duration=Math.min(this.before.duration,this.after.duration,Number(this.root.dataset.motionEnd)||Infinity);
      const start=Math.min(Number(this.root.dataset.motionStart||0),Math.max(0,this.duration-.04));
      this.before.currentTime=this.after.currentTime=start;
      this.seek.min=String(start);this.seek.max=String(this.duration);this.seek.disabled=false;this.ready=true;this.playButton.disabled=false;this.status.hidden=true;this.draw();return true;
    }
    prepare(){
      if(this.ready)return Promise.resolve(true);
      if(!this.loading)this.loading=this.load().catch(()=>{this.failed();return false;}).finally(()=>{this.loading=null;});
      return this.loading;
    }
    async toggle(){
      if(!this.after.paused){this.pause();return;}
      try{
        if(!await this.prepare())return;
        if(this.after.currentTime>=this.duration-.04)this.after.currentTime=Number(this.root.dataset.motionStart||0);
        this.sync(true);
        await window.waitForMediaSeek([this.before,this.after]);
        if(this.scrubber.active)return;
        await Promise.all([this.before.play(),this.after.play()]);
        this.root.classList.add('motion-started');this.syncLoop();this.draw();
      }catch{this.failed();}
    }
    sync(force=false){const target=this.after.currentTime,drift=Math.abs(this.before.currentTime-target);if(this.ready&&Number.isFinite(target)&&(force?drift>.001:!this.before.seeking&&drift>.08))this.before.currentTime=Math.min(target,this.before.duration-.001);}
    syncLoop(){cancelAnimationFrame(this.raf);if(this.after.paused)return;if(this.after.currentTime>=this.duration){this.pause();this.after.currentTime=this.before.currentTime=Math.max(0,this.duration-.001);return;}this.sync();this.raf=requestAnimationFrame(()=>this.syncLoop());}
    pause(){this.before.pause();this.after.pause();cancelAnimationFrame(this.raf);this.draw();}
    failed(){this.pause();this.playButton.disabled=false;this.status.hidden=false;this.status.textContent=labels().error;}
    async reset(before,after,start=0,end=0){this.pause();this.scrubber.cancel();++this.token;this.ready=false;this.duration=0;this.root.dataset.motionBefore=before;this.root.dataset.motionAfter=after;this.root.dataset.motionStart=String(start);this.root.dataset.motionEnd=String(end);this.seek.min='0';this.root.classList.remove('motion-started');this.seek.disabled=true;this.seek.value='0';this.status.hidden=true;this.draw();if(this.loading)await this.loading;await this.prepare();this.autoplay.refresh();}
    draw(){const t=labels(),playing=!this.after.paused;if(this.drawnPlaying!==playing){this.drawnPlaying=playing;this.playButton.innerHTML=playing?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z"/></svg>';}const playLabel=playing?t.pause:t.play;if(this.playButton.getAttribute('aria-label')!==playLabel)this.playButton.setAttribute('aria-label',playLabel);if(this.seek.getAttribute('aria-label')!==t.seek)this.seek.setAttribute('aria-label',t.seek);const expandLabel=this.shell.classList.contains('motion-expanded')?t.close:t.expand;if(this.expandButton.textContent!==expandLabel)this.expandButton.textContent=expandLabel;const start=this.ready?Number(this.seek.min):0;const stamp=`${time(this.ready?(this.scrubber?.active?Number(this.seek.value):this.after.currentTime)-start:0)} / ${time(this.ready?this.duration-start:0)}`;if(this.stamp.textContent!==stamp)this.stamp.textContent=stamp;if(this.ready)this.scrubber?.update(this.after.currentTime);}
    async expand(){
      if(this.shell.classList.contains('motion-expanded')){
        this.shell.classList.remove('motion-expanded');document.body.classList.remove('motion-expanded-open');
        if(document.fullscreenElement===this.shell)await document.exitFullscreen().catch(()=>{});
      }else{
        this.shell.classList.add('motion-expanded');document.body.classList.add('motion-expanded-open');
        if(this.shell.requestFullscreen&&document.fullscreenEnabled)await this.shell.requestFullscreen().catch(()=>{});
      }
      this.draw();
    }
  }
  document.querySelectorAll('[data-motion-compare]').forEach(root=>new MotionComparison(root));
  window.DetailStages.refresh();
  document.querySelectorAll('[data-scene=front],[data-scene=side]').forEach(b=>b.addEventListener('click',()=>{
    document.querySelector('#comparison .comparison')?.motionComparison?.reset('../../assets/media/text-original.mp4','../../assets/media/text-final.mp4',b.dataset.scene==='side'?279*1001/30000:0,b.dataset.scene==='side'?0:279*1001/30000);
  }));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){const c=instances.find(c=>c.shell.classList.contains('motion-expanded'));if(c){e.preventDefault();e.stopImmediatePropagation();c.expand();}}},true);
  document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement){for(const c of instances){c.shell.classList.remove('motion-expanded');c.draw();}document.body.classList.remove('motion-expanded-open');}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)instances.forEach(c=>c.pause());});
  new MutationObserver(()=>instances.forEach(c=>c.draw())).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  window.portfolioComparisons=instances;
})();
