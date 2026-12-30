(() => {
  const copy={"ko":{"intro":"원하는 FPS를 입력하면 영상과 이미지 시퀀스를 변환하는 Nuke 노드입니다.","roleLabel":"작업","role":"Nuke 노드 제작","environmentLabel":"사용 환경","toolsLabel":"도구","purposeNav":"제작 의도","showcaseNav":"실행 화면","workflowNav":"사용 흐름","featuresNav":"주요 기능","purposeTitle":"목표 FPS만 입력하는 프레임 레이트 변환","purposeCopy":"RIFE for Nuke에는 목표 FPS를 직접 입력하는 항목이 없어, 배속을 계산하고 구간을 맞춰야 했습니다. 원본 FPS를 읽고 목표 FPS만 입력하면 되도록 하나의 노드로 묶었습니다. 프레임 보간에는 rafaelperez의 RIFE for Nuke를 사용합니다.","showcaseTitle":"일반 영상과 EXR 시퀀스 변환","full":"일반 영상","region":"AOV · Alpha","fullCopy":"23.976fps 영상의 200–283 구간(84프레임)을 29.97fps(105프레임)로 변환합니다.","regionCopy":"24fps EXR 시퀀스의 72프레임을 30fps(90프레임)로 변환하고 알파와 AOV를 확인합니다.","workflowTitle":"연결에서 변환까지","step1Title":"소스 연결","step1Copy":"영상이나 시퀀스에 FPS Convert 노드를 연결합니다. 파일에 FPS 정보가 있으면 원본 FPS를 자동으로 채우고, 없으면 프로젝트 설정값을 사용합니다.","step2Title":"목표 FPS와 구간 입력","step2Copy":"변환할 FPS를 입력합니다. 구간을 비워 두면 전체를 처리합니다.","step3Title":"Convert 실행","step3Copy":"지정 구간을 먼저 잘라낸 뒤 변환합니다. 정수 배수로 낮출 때는 프레임만 골라내고, 그 밖의 경우에는 RIFE로 보간합니다.","step4Title":"출력","step4Copy":"Write 노드의 FPS를 목표값에 맞춰 렌더합니다. 오디오는 처리하지 않으며, 보간 시 목표 FPS는 원본의 5배까지입니다.","featuresTitle":"알파와 AOV를 함께 변환","featuresCopy":"EXR의 여러 레이어를 한 번에 변환합니다. 테스트한 시퀀스에서는 103개 채널이 유지되었습니다.","preserveCopy":"Cryptomatte는 보간 프레임에서 ID가 깨지며, depth·normal 같은 데이터 패스는 결과를 따로 확인해야 합니다.","expand":"영상 크게 보기","imageExpand":"노드 설정 확대","demoType":"소스 종류 선택","close":"닫기","original":"원본 크기","fit":"화면에 맞춤","fullscreen":"전체화면","openMenu":"메뉴 열기","closeMenu":"메뉴 닫기"},"ja":{"intro":"目標FPSを入力するだけで、映像や連番画像を変換するNukeノードです。","roleLabel":"担当","role":"Nukeノード制作","environmentLabel":"使用環境","toolsLabel":"ツール","purposeNav":"制作意図","showcaseNav":"動作デモ","workflowNav":"使い方","featuresNav":"主な機能","purposeTitle":"目標FPSを入力するだけのフレームレート変換","purposeCopy":"RIFE for Nukeには目標FPSを直接入力する項目がなく、速度の計算と区間の調整が必要でした。素材のFPSを読み取り、目標FPSを入力するだけで済むように一つのノードにまとめました。フレーム補間にはrafaelperez氏のRIFE for Nukeを使用しています。","showcaseTitle":"映像とEXR連番の変換","full":"映像","region":"AOV · Alpha","fullCopy":"23.976fps映像の200～283フレーム（84フレーム）を29.97fps（105フレーム）に変換します。","regionCopy":"24fpsのEXR連番72フレームを30fps（90フレーム）に変換し、アルファとAOVを確認します。","workflowTitle":"接続から変換まで","step1Title":"素材を接続","step1Copy":"映像または連番画像にFPS Convertノードを接続します。ファイルに記録された元のFPSを自動で読み込み、FPS情報がない場合はプロジェクト設定のFPSを使用します。","step2Title":"変換後のFPSとフレーム範囲を指定","step2Copy":"変換後のFPSと処理するフレーム範囲を指定します。範囲を指定しない場合は、素材全体を処理します。","step3Title":"Convertを実行","step3Copy":"指定したフレーム範囲を切り出してから変換します。FPSを元の1/2や1/3などに下げる場合はフレームを間引き、それ以外はRIFEでフレームを補間します。","step4Title":"出力","step4Copy":"WriteノードのFPSを変換後の値に設定して書き出します。音声の変換には対応していません。フレーム補間で指定できるFPSは、元のFPSの5倍までです。","featuresTitle":"アルファとAOVをまとめて変換","featuresCopy":"EXRの複数レイヤーを一度に変換します。テストした連番では103チャンネルが維持されました。","preserveCopy":"Cryptomatteは補間フレームでIDが崩れます。depthやnormalなどのデータパスは別途確認が必要です。","expand":"動画を拡大","imageExpand":"ノード設定を拡大","demoType":"素材の種類を選択","close":"閉じる","original":"原寸","fit":"画面に合わせる","fullscreen":"全画面","openMenu":"メニューを開く","closeMenu":"メニューを閉じる"},"en":{"intro":"A Nuke node that converts video and image sequences to the frame rate you type in.","roleLabel":"Role","role":"Nuke node development","environmentLabel":"Environment","toolsLabel":"Tools","purposeNav":"Purpose","showcaseNav":"Demo","workflowNav":"Workflow","featuresNav":"Features","purposeTitle":"Frame rate conversion from a single target value","purposeCopy":"RIFE for Nuke has no field for a target FPS, so speed and frame range had to be worked out by hand. This node reads the source FPS and asks only for the target. Frame interpolation is done by RIFE for Nuke by rafaelperez.","showcaseTitle":"Video and EXR sequence conversion","full":"Video","region":"AOV · Alpha","fullCopy":"Frames 200–283 of a 23.976 fps clip (84 frames) become 105 frames at 29.97 fps.","regionCopy":"72 frames of a 24 fps EXR sequence become 90 frames at 30 fps, with alpha and AOVs checked.","workflowTitle":"From input to conversion","step1Title":"Connect the source","step1Copy":"Connect the FPS Convert node to a clip or sequence. The source FPS is filled from file metadata, or from the project setting when there is none.","step2Title":"Set target FPS and range","step2Copy":"Enter the output FPS. Leave the range empty to process everything.","step3Title":"Run Convert","step3Copy":"The range is trimmed first. Integer downrates only drop frames; every other case is interpolated with RIFE.","step4Title":"Render","step4Copy":"Set the Write node FPS to the target. Audio is not processed, and interpolation supports up to 5x the source FPS.","featuresTitle":"Alpha and AOVs converted together","featuresCopy":"All EXR layers are converted in one pass. The test sequence kept its 103 channels.","preserveCopy":"Cryptomatte IDs break on interpolated frames, and data passes such as depth or normals need their own check.","expand":"Expand video","imageExpand":"Enlarge node settings","demoType":"Choose source type","close":"Close","original":"Actual size","fit":"Fit to screen","fullscreen":"Fullscreen","openMenu":"Open menu","closeMenu":"Close menu"}};
  let demo="full";
  let saved='ko';try{saved=localStorage.getItem('sk-language')||'ko';}catch{}
  let language=new URLSearchParams(location.search).get('lang')||saved;if(!copy[language])language='ko';
  const hero=document.querySelector('#hero-video'),videoDialog=document.querySelector('#video-dialog'),largeVideo=document.querySelector('#large-video'),imageDialog=document.querySelector('#image-dialog'),largeImage=document.querySelector('#large-image');
  let trigger=null;
  const mediaExtension=hero.canPlayType('video/webm; codecs="vp9"')?'webm':'mp4';
  function syncCaptions(){
    document.querySelectorAll('#hero-video,#demo-video,#feature-video,#large-video').forEach(video=>{
      if(!video.dataset.captionClip)return;
      const track=video.querySelector('track');
      if(!track||track.srclang!==language)setCaptions(video,video.dataset.captionClip);
      else track.track.mode='showing';
    });
  }
  function setCaptions(video,clip){
    video.querySelectorAll('track').forEach(track=>{track.track.mode='disabled';track.remove();});
    video.dataset.captionClip=clip;
    const track=document.createElement('track');track.kind='captions';track.srclang=language;
    track.label={ko:'한국어',ja:'日本語',en:'English'}[language];
    track.src='captions/'+clip+'.'+language+'.vtt';track.default=true;
    video.append(track);track.track.mode='showing';
  }
  const update=()=>{
    const words=copy[language];document.documentElement.lang=language;document.querySelector('meta[name=description]').content=words.intro;
    document.querySelector('#showcase .copy p').dataset.text=demo==='full'?'fullCopy':'regionCopy';
        document.querySelectorAll('[data-text]').forEach(node=>{(node.querySelector('.detail-contents-label')||node).textContent=words[node.dataset.text];});
    document.querySelectorAll('[data-label]').forEach(node=>{node.setAttribute('aria-label',words[node.dataset.label]);});
    document.querySelectorAll('[data-detail-lang]').forEach(link=>{if(link.dataset.detailLang===language)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');link.href='?lang='+link.dataset.detailLang;});
    const home=new URL('../../',location.href);home.searchParams.set('lang',language);home.searchParams.set('v','60');
    document.querySelector('[data-index-link]').href=home.href;

    document.querySelector('#image-close').textContent=words.close;document.querySelector('#video-close').textContent=words.close;
    document.querySelector('#native-fullscreen').textContent=words.fullscreen;document.querySelector('#image-zoom').textContent=words[imageDialog.classList.contains('zoomed')?'fit':'original'];
    document.querySelector('#site-menu-toggle').setAttribute('aria-label',words.openMenu);document.querySelector('#site-menu-close').setAttribute('aria-label',words.closeMenu);document.querySelector('#showreel-close').setAttribute('aria-label',words.close);
    document.querySelectorAll('[data-demo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.demo===demo)));
        syncCaptions();window.DetailText.refresh(document);window.DetailStages.refresh();window.DetailOverview.refresh();
  };
  document.querySelectorAll('[data-detail-lang]').forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault();language=link.dataset.detailLang;try{localStorage.setItem('sk-language',language);}catch{}
    const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(history.state,'',url);update();
  }));
  const open=dialog=>{document.body.classList.add('modal-open');dialog.showModal();document.dispatchEvent(new Event('visibilitychange'));};
  const unlock=()=>{document.body.classList.remove('modal-open');document.dispatchEvent(new Event('visibilitychange'));trigger?.focus({preventScroll:true});};
  function expandVideo(event,video){
    trigger=event.currentTarget;largeVideo.src=video.currentSrc||video.src;setCaptions(largeVideo,video.dataset.captionClip);largeVideo.muted=true;largeVideo.currentTime=video.currentTime;largeVideo.loop=true;open(videoDialog);largeVideo.play().catch(()=>{});
  }
  document.querySelector('#open-player').addEventListener('click',event=>expandVideo(event,hero));
  document.querySelectorAll('[data-open-video]').forEach(button=>button.addEventListener('click',event=>expandVideo(event,document.getElementById(button.dataset.openVideo))));
  function setVideo(id,clip){
    const video=document.getElementById(id);video.pause();video.poster='../../assets/media/fps-convert/'+clip+'.webp';video.src='../../assets/media/fps-convert/'+clip+'.'+mediaExtension;setCaptions(video,clip);video.load();
  }
  document.querySelectorAll('[data-demo]').forEach(button=>button.addEventListener('click',()=>{if(demo===button.dataset.demo)return;demo=button.dataset.demo;setVideo('demo-video',demo==='full'?'run-video':'run-aov');update();}));
  document.querySelector('#video-close').addEventListener('click',()=>videoDialog.close());
  videoDialog.addEventListener('close',()=>{largeVideo.pause();largeVideo.removeAttribute('src');largeVideo.load();unlock();});
  document.querySelector('#native-fullscreen').addEventListener('click',()=>{if(largeVideo.requestFullscreen)largeVideo.requestFullscreen().catch(()=>{});else if(largeVideo.webkitEnterFullscreen)largeVideo.webkitEnterFullscreen();});
  document.querySelectorAll('[data-inspect]').forEach(button=>button.addEventListener('click',()=>{
    trigger=button;const image=button.querySelector('img');largeImage.src=image.src;largeImage.alt=image.alt;document.querySelector('#image-title').textContent=image.alt;imageDialog.classList.remove('zoomed');document.querySelector('#image-zoom').textContent=copy[language].original;open(imageDialog);
  }));
  document.querySelector('#image-close').addEventListener('click',()=>imageDialog.close());imageDialog.addEventListener('close',unlock);
  document.querySelector('#image-zoom').addEventListener('click',event=>{const zoom=imageDialog.classList.toggle('zoomed');event.currentTarget.textContent=copy[language][zoom?'fit':'original'];});
  setCaptions(hero,'compare');setCaptions(document.querySelector('#demo-video'),'run-video');setCaptions(document.querySelector('#feature-video'),'aov-grid');
  window.DetailNavigation.mount(document.querySelector('.toc'));update();
})();
