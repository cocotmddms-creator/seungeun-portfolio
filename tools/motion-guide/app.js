(() => {
  const copy={"ko":{"intro":"영상의 움직임을 분석해 키프레임을 넣을 시점을 제안하는 Nuke용 Python 툴입니다.","roleLabel":"작업","role":"Python 툴 개발","environmentLabel":"사용 환경","toolsLabel":"도구","purposeNav":"제작 의도","showcaseNav":"실행 화면","workflowNav":"사용 흐름","featuresNav":"주요 기능","purposeTitle":"키를 잡을 시점을 찾는 반복 작업","purposeCopy":"블러나 Transform을 화면 변화에 맞춰 조절할 때, 키를 넣을 시점을 수동으로 찾는 일이 오래 걸렸습니다. 반복적인 탐색을 줄이고 장면의 조정에 집중하기 위해 제작했습니다.","showcaseTitle":"전체 화면과 지정 영역에서 분석","full":"전체 화면","region":"영역 지정","fullCopy":"마스크 연결 없이 전체 프레임의 위치·크기 변화를 분석해, 움직임의 흐름이 달라지는 시점을 찾습니다.","regionCopy":"Roto 마스크로 분석 영역을 지정할 수 있습니다. 기준 프레임의 영역을 이동·크기 변화에 맞춰 따라가며 분석합니다.","workflowTitle":"분석에서 키 생성까지","step1Title":"소스와 분석 범위 설정","step1Copy":"원본을 plate에 연결하고 분석 구간과 기준 프레임을 정합니다. 특정 영역을 분석할 때는 mask에 Roto를 연결합니다.","step2Title":"후보 프레임 확인","step2Copy":"Run analysis로 분석한 뒤, 후보 프레임을 이동하며 장면을 확인합니다. 민감도와 최소 간격으로 후보 수를 조절할 수 있습니다.","step3Title":"대상 노드와 파라미터 선택","step3Copy":"Apply Keys에서 대상 노드를 고르고, 키를 추가할 파라미터를 선택합니다.","step4Title":"키 생성 후 값 조절","step4Copy":"Create keys로 후보 시점에 키를 만듭니다. 각 프레임의 현재 커브 값을 사용하며, 이후 값은 장면에 맞게 직접 조절합니다.","featuresTitle":"필요한 노드의 파라미터에 적용","transformCopy":"Transform의 translate·rotate·scale처럼 여러 성분을 가진 파라미터에 후보 시점의 키를 추가할 수 있습니다.","blurCopy":"Blur의 mix 등 일반 수치 파라미터에도 같은 후보 시점을 적용할 수 있습니다. 블러 값은 작업에 맞게 직접 조절합니다.","rotoCopy":"분석한 후보 시점에 Roto 도형의 Bézier 포인트 키를 생성합니다. 생성한 키의 값은 장면에 맞춰 직접 조절합니다.","preserveCopy":"기존 키는 유지하며 최대 6개 노드에 적용합니다. 후보 프레임은 직접 추가·삭제·이동할 수 있습니다.","expand":"영상 크게 보기","imageExpand":"분석 결과 확대","demoType":"분석 범위 선택","featureType":"적용 노드 선택","close":"닫기","original":"원본 크기","fit":"화면에 맞춤","fullscreen":"전체화면","openMenu":"메뉴 열기","closeMenu":"메뉴 닫기"},"ja":{"intro":"映像の動きを解析し、キーフレームを設定するタイミングを提案するNuke用Pythonツールです。","roleLabel":"担当","role":"Pythonツール開発","environmentLabel":"使用環境","toolsLabel":"ツール","purposeNav":"制作意図","showcaseNav":"動作デモ","workflowNav":"使い方","featuresNav":"主な機能","purposeTitle":"キーを設定するタイミング探しを効率化","purposeCopy":"画面の変化に合わせてブラーやTransformを調整する際、キーを設定するタイミングを手作業で探すことに時間がかかりました。反復的な確認を減らし、シーンの調整に集中するために制作しました。","showcaseTitle":"画面全体と指定領域を解析","full":"画面全体","region":"指定領域","fullCopy":"マスクなしで画面全体の位置・サイズの変化を解析し、動きの傾向が変わるタイミングを検出します。","regionCopy":"Rotoマスクで解析領域を指定できます。基準フレームの領域を位置とサイズの変化に合わせて追従させながら解析します。","workflowTitle":"解析からキーの生成まで","step1Title":"素材と解析範囲を設定","step1Copy":"素材をplateに接続し、解析区間と基準フレームを指定します。特定の領域を解析する場合は、maskにRotoを接続します。","step2Title":"候補フレームを確認","step2Copy":"Run analysisで解析し、候補フレームに移動してシーンを確認します。感度と最小間隔で候補の数を調整できます。","step3Title":"対象ノードとパラメータを選択","step3Copy":"Apply Keysで対象ノードを選び、キーを追加するパラメータを指定します。","step4Title":"キーを生成して値を調整","step4Copy":"Create keysで候補のタイミングにキーを生成します。各フレームの現在のカーブ値を使い、その後の値はシーンに合わせて手動で調整します。","featuresTitle":"必要なノードのパラメータに適用","transformCopy":"Transformのtranslate・rotate・scaleなど、複数の成分を持つパラメータに候補フレームのキーを追加できます。","blurCopy":"Blurのmixなど、一般的な数値パラメータにも同じ候補フレームを適用できます。ブラーの値は作業に合わせて手動で調整します。","rotoCopy":"解析で得た候補フレームに、Rotoシェイプのベジェポイントのキーを生成します。生成後のキーの値はシーンに合わせて手動で調整します。","preserveCopy":"既存のキーを保持したまま、最大6つのノードに適用できます。候補フレームは追加・削除・移動して調整できます。","expand":"動画を拡大","imageExpand":"解析結果を拡大","demoType":"解析範囲の選択","featureType":"適用するノードの選択","close":"閉じる","original":"元のサイズ","fit":"画面に合わせる","fullscreen":"全画面","openMenu":"メニューを開く","closeMenu":"メニューを閉じる"},"en":{"intro":"A Python tool for Nuke that analyzes motion and suggests when to place keyframes.","roleLabel":"Role","role":"Python tool development","environmentLabel":"Environment","toolsLabel":"Tools","purposeNav":"Purpose","showcaseNav":"Demo","workflowNav":"Workflow","featuresNav":"Features","purposeTitle":"Spend less time finding where to key","purposeCopy":"Finding keyframe times by hand was slow when adjusting blur or Transform to changes in a shot. I built Motion Guide to reduce that repeated searching and spend more time refining the shot.","showcaseTitle":"Analyze the full frame or a selected region","full":"Full frame","region":"Selected region","fullCopy":"Without a mask, the tool analyzes changes in position and size across the full frame to find shifts in the motion trend.","regionCopy":"A Roto mask defines the region to analyze. The region from the reference frame follows changes in position and size during analysis.","workflowTitle":"From analysis to key creation","step1Title":"Set the source and analysis range","step1Copy":"Connect the source to plate and set the frame range and reference frame. Connect a Roto to mask when analyzing a selected region.","step2Title":"Review candidate frames","step2Copy":"Run analysis, then step through the candidates to review the shot. Sensitivity and minimum spacing control how many candidates are found.","step3Title":"Choose target nodes and parameters","step3Copy":"In Apply Keys, choose the target node and select the parameters that need keys.","step4Title":"Create keys, then adjust the values","step4Copy":"Create keys at candidate times using each frame’s current curve values. Adjust the values by hand to suit the shot afterward.","featuresTitle":"Apply keys to the parameters you need","transformCopy":"Add keys at candidate times to multi-component parameters such as Transform translate, rotate and scale.","blurCopy":"Use the same candidate times on numeric parameters such as Blur mix. Adjust the blur values by hand to suit the shot.","rotoCopy":"Create keys on the Roto shape’s Bézier points at the candidate frames found by the analysis. Adjust the key values by hand to suit the shot afterward.","preserveCopy":"Preserve existing keys when applying to up to six nodes. Add or remove candidate frames and adjust their timing.","expand":"Expand video","imageExpand":"Enlarge analysis result","demoType":"Choose analysis region","featureType":"Choose target node","close":"Close","original":"Original size","fit":"Fit to screen","fullscreen":"Fullscreen","openMenu":"Open menu","closeMenu":"Close menu"}};
  let demo="full",feature="transform";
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
    document.querySelector('#features .section-head .copy p').dataset.text=feature+'Copy';
    document.querySelectorAll('[data-text]').forEach(node=>{(node.querySelector('.detail-contents-label')||node).textContent=words[node.dataset.text];});
    document.querySelectorAll('[data-label]').forEach(node=>{node.setAttribute('aria-label',words[node.dataset.label]);});
    document.querySelectorAll('[data-detail-lang]').forEach(link=>{if(link.dataset.detailLang===language)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');link.href='?lang='+link.dataset.detailLang;});
    const home=new URL('../../',location.href);home.searchParams.set('lang',language);home.searchParams.set('v','55');
    document.querySelector('[data-index-link]').href=home.href;

    document.querySelector('#image-close').textContent=words.close;document.querySelector('#video-close').textContent=words.close;
    document.querySelector('#native-fullscreen').textContent=words.fullscreen;document.querySelector('#image-zoom').textContent=words[imageDialog.classList.contains('zoomed')?'fit':'original'];
    document.querySelector('#site-menu-toggle').setAttribute('aria-label',words.openMenu);document.querySelector('#site-menu-close').setAttribute('aria-label',words.closeMenu);document.querySelector('#showreel-close').setAttribute('aria-label',words.close);
    document.querySelectorAll('[data-demo]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.demo===demo)));
    document.querySelectorAll('[data-feature]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.feature===feature)));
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
  function setVideo(id,file,poster){
    const video=document.getElementById(id);video.pause();video.poster='../../assets/media/motion-guide/'+poster+'.webp';video.src='../../assets/media/motion-guide/'+file+'-hq.'+mediaExtension;setCaptions(video,file);video.load();
  }
  document.querySelectorAll('[data-demo]').forEach(button=>button.addEventListener('click',()=>{if(demo===button.dataset.demo)return;demo=button.dataset.demo;setVideo('demo-video',demo==='full'?'full-frame':'masked-region',demo==='full'?'poster-hq':'region-poster-hq');update();}));
  document.querySelectorAll('[data-feature]').forEach(button=>button.addEventListener('click',()=>{if(feature===button.dataset.feature)return;feature=button.dataset.feature;setVideo('feature-video','apply-'+feature,feature==='transform'?'poster-hq':feature+'-poster-hq');update();}));
  document.querySelector('#video-close').addEventListener('click',()=>videoDialog.close());
  videoDialog.addEventListener('close',()=>{largeVideo.pause();largeVideo.removeAttribute('src');largeVideo.load();unlock();});
  document.querySelector('#native-fullscreen').addEventListener('click',()=>{if(largeVideo.requestFullscreen)largeVideo.requestFullscreen().catch(()=>{});else if(largeVideo.webkitEnterFullscreen)largeVideo.webkitEnterFullscreen();});
  document.querySelectorAll('[data-inspect]').forEach(button=>button.addEventListener('click',()=>{
    trigger=button;const image=button.querySelector('img');largeImage.src=image.src;largeImage.alt=image.alt;document.querySelector('#image-title').textContent=image.alt;imageDialog.classList.remove('zoomed');document.querySelector('#image-zoom').textContent=copy[language].original;open(imageDialog);
  }));
  document.querySelector('#image-close').addEventListener('click',()=>imageDialog.close());imageDialog.addEventListener('close',unlock);
  document.querySelector('#image-zoom').addEventListener('click',event=>{const zoom=imageDialog.classList.toggle('zoomed');event.currentTarget.textContent=copy[language][zoom?'fit':'original'];});
  setCaptions(hero,'overview');setCaptions(document.querySelector('#demo-video'),'full-frame');setCaptions(document.querySelector('#feature-video'),'apply-transform');
  window.DetailNavigation.mount(document.querySelector('.toc'));update();
})();
