'use strict';

// A second, independent comparison keeps both filmed shots available on the page.
class SyncedComparison {
 constructor(prefix, getLabels) {
  const find=suffix=>document.querySelector(`#${prefix}-${suffix}`);
  this.getLabels=getLabels;this.before=find('before');this.after=find('after');
  this.clip=find('before-clip');this.wipe=find('wipe');this.divider=find('divider');
  this.toggle=find('toggle');this.seek=find('seek');this.time=find('time');this.status=find('status');
  this.duration=0;this.token=0;
  this.autoplay=window.observeVideoPlayback(this.after.closest('.comparison-frame'),()=>this.duration&&this.after.paused?this.playOrPause():undefined,()=>this.stop());
  this.wipe.addEventListener('input',()=>this.updateWipe());
  this.toggle.addEventListener('click',()=>this.playOrPause());
  this.scrubber=window.attachPlaybackScrubber(this.seek,{
   isReady:()=>this.duration>0,isPlaying:()=>!this.after.paused,pause:()=>this.stop(),
   seek:value=>{this.after.currentTime=value;this.before.currentTime=value;this.updateControls();},
   resume:()=>this.playOrPause()
  });
  this.after.addEventListener('timeupdate',()=>{this.sync();this.updateControls();if(this.duration&&this.after.currentTime>=this.duration-.025)this.stop();});
  this.after.addEventListener('seeked',()=>this.sync(true));
  this.after.addEventListener('ended',()=>this.stop());
  ['play','pause'].forEach(event=>this.after.addEventListener(event,()=>this.updateControls()));
 }
 reset(){this.token++;this.scrubber.cancel();this.stop();}
 stop(){this.before.pause();this.after.pause();this.updateControls();}
 async load(before,after){
  this.reset();const token=this.token;this.duration=0;this.wipe.value='50';this.updateWipe();
  this.toggle.disabled=true;this.status.hidden=false;this.status.textContent=this.getLabels().loading;
  const load=(video,file)=>window.loadSeekableVideo(video,`assets/media/${file}.mp4`);
  try{
   await Promise.all([load(this.before,before),load(this.after,after)]);
   if(token!==this.token)return;
   this.duration=Math.min(this.before.duration,this.after.duration);
   this.after.currentTime=0;this.sync(true);this.seek.max=String(this.duration);
   this.toggle.disabled=false;this.status.hidden=true;this.updateText();this.autoplay.refresh();
  }catch{if(token===this.token){this.status.textContent=this.getLabels().videoError;this.status.hidden=false;}}
 }
 sync(force=false){
  if(!Number.isFinite(this.before.duration))return;
  const target=Math.min(Math.max(0,this.before.duration-.001),this.after.currentTime||0);
  const drift=Math.abs(this.before.currentTime-target);if(force?drift>.001:!this.before.seeking&&drift>.08)this.before.currentTime=target;
 }
 async playOrPause(){
  if(!this.after.paused){this.stop();return;}
  this.onPlay?.();
  if(this.after.currentTime>=this.duration-.06)this.after.currentTime=0;
  this.sync(true);
  try{await window.waitForMediaSeek([this.after,this.before]);if(this.scrubber.active)return;await Promise.all([this.after.play(),this.before.play()]);}catch{this.stop();this.status.textContent=this.getLabels().videoError;this.status.hidden=false;}
  this.updateControls();
 }
 updateWipe(){
  const value=Number(this.wipe.value),labels=this.getLabels();
  this.clip.style.clipPath=`inset(0 ${100-value}% 0 0)`;this.divider.style.left=`${value}%`;
  this.wipe.setAttribute('aria-valuetext',`${labels.original} ${value}% / ${labels.final} ${100-value}%`);
 }
 updateControls(){
  const labels=this.getLabels(),paused=this.after.paused;
  if(this.drawnPaused!==paused){this.drawnPaused=paused;this.toggle.innerHTML=paused?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 5 11 7-11 7z"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>';}
  this.toggle.setAttribute('aria-label',paused?labels.comparePlay:labels.pause);
  this.scrubber.update(this.after.currentTime);
  const time=window.formatPlaybackTime;
  this.time.textContent=`${time(this.after.currentTime)} / ${time(this.duration)}`;
 }
 updateText(){
  const labels=this.getLabels();this.before.setAttribute('aria-label',labels.original);this.after.setAttribute('aria-label',labels.final);
  this.wipe.setAttribute('aria-label',labels.wipeLabel);this.seek.setAttribute('aria-label',labels.seekLabel);
  this.updateWipe();this.updateControls();
 }
}
