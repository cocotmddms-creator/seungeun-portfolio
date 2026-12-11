(() => {
  const copy={
    ko:{intro:'화면의 변화에 맞춰 블러나 오브젝트의 Transform을 조절할 때, 키프레임을 수동으로 잡는 반복 작업을 줄이기 위해 제작했습니다. 움직임을 분석해 키프레임 후보를 제안하고, 선택한 파라미터에 키를 추가하는 Nuke용 Python 툴입니다.',roleLabel:'작업',role:'Python 툴 개발',environmentLabel:'사용 환경',toolsLabel:'도구',analyzeNav:'움직임 분석',candidatesNav:'후보 프레임 조정',applyNav:'키 적용',analyzeTitle:'움직임에서 키프레임 후보 찾기',analyzeCopy:'분석 구간과 기준 프레임을 설정하면, 위치와 크기의 변화를 분석해 키프레임 후보를 찾습니다. Roto 마스크를 연결하면 선택한 영역을 기준으로 분석할 수 있습니다.',candidatesTitle:'장면에 맞게 후보 프레임 조정',candidatesCopy:'민감도와 최소 간격으로 후보의 밀도를 조절하고, 후보 프레임을 이동하며 장면을 확인합니다. 필요한 프레임을 추가하거나 제거하고, 가까운 후보의 위치를 옮겨 세부적으로 조정합니다.',applyTitle:'선택한 파라미터에 키 추가',applyCopy:'대상 노드와 파라미터를 선택하면, 후보 프레임에 현재 커브의 값을 기준으로 키를 추가합니다. 여러 노드에 함께 적용할 수 있으며, 기존 키는 덮어쓰지 않습니다.',expand:'시연 영상 크게 보기',top:'처음으로',close:'닫기',original:'원본 크기',fit:'화면에 맞춤',fullscreen:'전체화면',openMenu:'메뉴 열기',closeMenu:'메뉴 닫기'},
    ja:{intro:'画面の変化に合わせてブラーやオブジェクトのTransformを調整する際に、手動でキーフレームを設定する反復作業を減らすために制作しました。動きを解析してキーフレーム候補を提案し、選択したパラメータにキーを追加するNuke用Pythonツールです。',roleLabel:'担当',role:'Pythonツール開発',environmentLabel:'使用環境',toolsLabel:'ツール',analyzeNav:'動きの解析',candidatesNav:'候補フレームの調整',applyNav:'キーの適用',analyzeTitle:'動きからキーフレーム候補を検出',analyzeCopy:'解析範囲と基準フレームを設定し、位置とサイズの変化からキーフレーム候補を検出します。Rotoマスクを接続すると、指定した領域を基準に解析できます。',candidatesTitle:'シーンに合わせて候補フレームを調整',candidatesCopy:'感度と最小間隔で候補の密度を調整し、候補フレームに移動してシーンを確認します。必要なフレームを追加・削除し、近くの候補を移動して細かく調整します。',applyTitle:'選択したパラメータにキーを追加',applyCopy:'対象ノードとパラメータを選択すると、候補フレームに現在のカーブの値を使ってキーを追加します。複数のノードにまとめて適用でき、既存のキーは上書きしません。',expand:'デモ動画を拡大',top:'ページ上部へ',close:'閉じる',original:'元のサイズ',fit:'画面に合わせる',fullscreen:'全画面',openMenu:'メニューを開く',closeMenu:'メニューを閉じる'},
    en:{intro:'I built Motion Guide to reduce the repetitive work of manually setting keyframes when adjusting blur or an object’s Transform to match changes in a shot. This Python tool for Nuke analyzes motion to suggest keyframe times and adds keys to selected parameters.',roleLabel:'Role',role:'Python tool development',environmentLabel:'Environment',toolsLabel:'Tools',analyzeNav:'Motion analysis',candidatesNav:'Candidate adjustment',applyNav:'Apply keys',analyzeTitle:'Find keyframe candidates from motion',analyzeCopy:'Set the analysis range and reference frame to find keyframe candidates from changes in position and size. Connect a Roto mask to analyze a selected region.',candidatesTitle:'Refine candidates to suit the shot',candidatesCopy:'Adjust sensitivity and minimum spacing to control candidate density, then step through the candidates to review the shot. Add or remove frames and move the nearest candidate for finer control.',applyTitle:'Add keys to selected parameters',applyCopy:'Choose target nodes and parameters to add keys at candidate frames using the values of the current curves. Apply keys to multiple nodes together while preserving existing keys.',expand:'Expand demo video',top:'Back to top',close:'Close',original:'Original size',fit:'Fit to screen',fullscreen:'Fullscreen',openMenu:'Open menu',closeMenu:'Close menu'}
  };
  let saved='ko';try{saved=localStorage.getItem('sk-language')||'ko';}catch{}
  let language=new URLSearchParams(location.search).get('lang')||saved;if(!copy[language])language='ko';
  const hero=document.querySelector('#hero-video'),videoDialog=document.querySelector('#video-dialog'),largeVideo=document.querySelector('#large-video'),imageDialog=document.querySelector('#image-dialog'),largeImage=document.querySelector('#large-image');
  let trigger=null;
  const update=()=>{
    const words=copy[language];document.documentElement.lang=language;
    document.querySelectorAll('[data-text]').forEach(node=>{(node.querySelector('.detail-contents-label')||node).textContent=words[node.dataset.text];});
    document.querySelectorAll('[data-label]').forEach(node=>{node.setAttribute('aria-label',words[node.dataset.label]);});
    document.querySelectorAll('[data-detail-lang]').forEach(link=>{if(link.dataset.detailLang===language)link.setAttribute('aria-current','true');else link.removeAttribute('aria-current');link.href='?lang='+link.dataset.detailLang;});
    const home=new URL('../../',location.href);home.searchParams.set('lang',language);
    document.querySelector('[data-index-link]').href=home.href;
    home.searchParams.set('category','nuke-tools');home.hash='work';document.querySelector('[data-work-link]').href=home.href;
    document.querySelector('#image-close').textContent=words.close;document.querySelector('#video-close').textContent=words.close;
    document.querySelector('#native-fullscreen').textContent=words.fullscreen;document.querySelector('#image-zoom').textContent=words[imageDialog.classList.contains('zoomed')?'fit':'original'];
    document.querySelector('#site-menu-toggle').setAttribute('aria-label',words.openMenu);document.querySelector('#site-menu-close').setAttribute('aria-label',words.closeMenu);document.querySelector('#showreel-close').setAttribute('aria-label',words.close);
    window.DetailText.refresh(document);window.DetailStages.refresh();window.DetailOverview.refresh();
  };
  document.querySelectorAll('[data-detail-lang]').forEach(link=>link.addEventListener('click',event=>{
    event.preventDefault();language=link.dataset.detailLang;try{localStorage.setItem('sk-language',language);}catch{}
    const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(history.state,'',url);update();
  }));
  const open=dialog=>{document.body.classList.add('modal-open');dialog.showModal();document.dispatchEvent(new Event('visibilitychange'));};
  const unlock=()=>{document.body.classList.remove('modal-open');document.dispatchEvent(new Event('visibilitychange'));trigger?.focus({preventScroll:true});};
  document.querySelector('#open-player').addEventListener('click',event=>{
    trigger=event.currentTarget;largeVideo.src=hero.currentSrc||hero.src;largeVideo.muted=true;largeVideo.currentTime=hero.currentTime;largeVideo.loop=true;open(videoDialog);largeVideo.play().catch(()=>{});
  });
  document.querySelector('#video-close').addEventListener('click',()=>videoDialog.close());
  videoDialog.addEventListener('close',()=>{largeVideo.pause();largeVideo.removeAttribute('src');largeVideo.load();unlock();});
  document.querySelector('#native-fullscreen').addEventListener('click',()=>{if(largeVideo.requestFullscreen)largeVideo.requestFullscreen().catch(()=>{});else if(largeVideo.webkitEnterFullscreen)largeVideo.webkitEnterFullscreen();});
  document.querySelectorAll('[data-inspect]').forEach(button=>button.addEventListener('click',()=>{
    trigger=button;const image=button.querySelector('img');largeImage.src=image.src;largeImage.alt=image.alt;document.querySelector('#image-title').textContent=image.alt;imageDialog.classList.remove('zoomed');document.querySelector('#image-zoom').textContent=copy[language].original;open(imageDialog);
  }));
  document.querySelector('#image-close').addEventListener('click',()=>imageDialog.close());imageDialog.addEventListener('close',unlock);
  document.querySelector('#image-zoom').addEventListener('click',event=>{const zoom=imageDialog.classList.toggle('zoomed');event.currentTarget.textContent=copy[language][zoom?'fit':'original'];});
  window.DetailNavigation.mount(document.querySelector('.toc'));update();
})();
