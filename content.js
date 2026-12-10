const copy = {
  "ko": {
    "categories": [
      "매트 페인팅",
      "간판·문구 교체",
      "실사·CG 합성",
      "로토스코핑",
      "FX 합성"
    ],
    "descriptions": [
      "사진을 조합해 사막 행성의 풍경을 구성하고, 3D 프로젝션으로 공간감을 더했습니다. 거리별 레이어와 먼지, 안개를 조정해 깊이를 만들었습니다.",
      "한국어 간판과 문구를 일본어로 교체했습니다. 트래킹과 클린업을 바탕으로 원본의 질감과 색, 렌즈 특성에 맞춰 합성했습니다.",
      "실사 공간에 3D 시계를 더했습니다. 모델링과 텍스처링, 라이팅, 렌더링부터 최종 합성까지 진행하고, 촬영된 카메라 움직임에 맞췄습니다.",
      "인물과 운동기구를 로토스코핑으로 분리하고, 모션 블러와 가장자리를 다듬어 새 배경에 합성했습니다.",
      "실사 영상에 머리 폭발과 컨페티를 합성했습니다. 클린업부터 FX 제작과 최종 합성까지 진행했습니다."
    ]
  },
  "ja": {
    "categories": [
      "マットペイント",
      "看板・文字の差し替え",
      "実写とCGの合成",
      "ロトスコープ",
      "FX合成"
    ],
    "descriptions": [
      "写真素材を組み合わせて砂漠の惑星を構成し、3Dプロジェクションで空間の奥行きを表現しました。距離ごとのレイヤーに砂塵や霧を加えて調整しています。",
      "韓国語の看板や文字を日本語に差し替えました。トラッキングとクリーンアップを行い、元映像の質感・色・レンズ特性に合わせて合成しました。",
      "実写の空間に3Dの時計を追加しました。モデリング、テクスチャ、ライティング、レンダリングから最終合成まで担当し、撮影時のカメラの動きに合わせました。",
      "人物とフィットネスバイクをロトスコープで切り抜き、モーションブラーとエッジを整えて新しい背景に合成しました。",
      "実写映像に頭部の爆発とコンフェッティを合成しました。クリーンアップからFX制作、最終合成まで担当しました。"
    ]
  },
  "en": {
    "categories": [
      "Matte Painting",
      "Text Replacement",
      "CG Integration",
      "Rotoscoping",
      "FX Compositing"
    ],
    "descriptions": [
      "A desert planet built through photo-bashing and 3D projection. Layers separated by distance, with dust and fog, bring depth to the environment.",
      "Korean signs and lettering replaced with Japanese. Tracking and cleanup establish the base, with texture, color, and lens details matched to the original footage.",
      "3D clocks integrated into a live-action room. My work covers modeling, texturing, lighting, rendering, and final compositing, aligned with the filmed camera movement.",
      "The rider and exercise bike were isolated with rotoscoping, with motion blur and edges refined for integration into a new background.",
      "Head explosions and confetti were integrated into live-action footage, from cleanup and FX creation through final compositing."
    ]
  }
};
Object.assign(copy.ko,{
  home:'작품',showreel:'쇼릴',about:'소개',contact:'연락처',openDetail:'클릭하거나 스크롤해 작업 내용 보기',previous:'이전 작품',next:'다음 작품',back:'작품 목록으로',play:'재생',pause:'일시 정지',close:'닫기',final:'최종본',original:'원본',comparison:'원본·최종 비교',compareStage:'비교할 제작 단계',compareHint:'바를 움직여 같은 프레임을 비교하세요.',comparePlay:'비교 영상 재생',fullscreen:'전체 화면',role:'담당 작업',tools:'사용 도구',period:'제작 기간',process:'제작 과정',fullReel:'전체 쇼릴',videoError:'영상을 불러오지 못했습니다. 다시 재생해 주세요.',loading:'영상 불러오는 중',firstShot:'첫 번째 샷',secondShot:'두 번째 샷',cleanup:'클린업',cleanupNoShadow:'클린업 · 그림자 제거',alpha:'알파 매트',splines:'로토 스플라인',rotoNote:'인물의 크기와 위치를 맞춘 공통 영역입니다. 완성 영상은 전체 프레임으로 재생됩니다.',name:'김승은',job:'컴포지팅 아티스트',bio:'커뮤니케이션 디자인을 전공하고 스토리보드 작업을 거쳐, 3D 라이팅과 컴포지팅을 공부했습니다.',roleValues:['매트 페인팅 · 프로젝션 · 합성','트래킹 · 클린업 · 문구 교체','모델링 · 텍스처링 · 라이팅 · 합성','로토스코핑 · 모션 블러 · 합성','클린업 · FX 제작 · 합성'],periodValues:['3주','3일','1개월','3주','2주'],
  stages:['배경 하늘','후경 우주선','후경 우주선 보정','중경 지면','중경 잔해','전경 지면','전경 잔해','인물','먼지 1','먼지 2','먼지 3','먼지 4','먼지 5','피사계 심도','컬러 보정','카메라 흔들림'],
  processTitles:[['공간 구성','인물과 대기'],['트래킹과 클린업','질감과 색 맞추기'],['3D 시계 제작과 라이팅','카메라 움직임에 맞춘 합성'],['인물과 자전거 분리','움직이는 가장자리'],['폭발과 컨페티 제작','실사 장면에 합성']],
  processBodies:[['사진을 거리별로 나누어 배치하고, 지면과 우주선 잔해를 쌓아 공간을 구성했습니다.','인물과 먼지를 추가하고, 깊이에 따라 안개와 피사계 심도를 조정했습니다. HxField로 생성한 인물을 사용했습니다.'],['원본의 움직임을 추적하고, 교체할 문구와 그림자를 정리했습니다.','일본어 문구를 넣은 뒤 원본의 색, 선명도, 렌즈 특성에 맞춰 조정했습니다.'],['Maya에서 시계를 모델링하고 Substance 3D Painter로 재질을 제작했습니다. 촬영 공간의 빛에 맞춰 Arnold로 렌더링했습니다.','줌과 카메라 움직임에 맞춰 CG를 배치하고, Nuke에서 실사와 연결했습니다. 두 샷의 비교 영상을 확인할 수 있습니다.'],['인물과 자전거의 윤곽을 분리하고, 프레임별로 형태를 확인했습니다.','빠르게 움직이는 다리의 모션 블러와 페더를 조정해 배경에 자연스럽게 이어지도록 작업했습니다.'],['Unreal Engine에서 스파크, 컨페티와 연기를 제작했습니다.','Nuke에서 플레이트를 정리하고 폭발 전후의 밝기와 색, 효과의 타이밍을 조정했습니다.']]
});
Object.assign(copy.ja,{
  home:'作品',showreel:'リール',about:'プロフィール',contact:'お問い合わせ',openDetail:'クリック・スクロールで制作内容を見る',previous:'前の作品',next:'次の作品',back:'作品一覧へ',play:'再生',pause:'一時停止',close:'閉じる',final:'完成映像',original:'元映像',comparison:'元映像・完成映像の比較',compareStage:'比較する工程',compareHint:'バーを動かして同じフレームを比較できます。',comparePlay:'比較映像を再生',fullscreen:'全画面表示',role:'担当',tools:'使用ツール',period:'制作期間',process:'制作過程',fullReel:'ショーリール全編',videoError:'映像を読み込めませんでした。もう一度再生してください。',loading:'映像を読み込んでいます',firstShot:'1つ目のショット',secondShot:'2つ目のショット',cleanup:'クリーンアップ',cleanupNoShadow:'クリーンアップ・影の除去',alpha:'アルファマット',splines:'ロトスプライン',rotoNote:'人物の大きさと位置を合わせた共通範囲です。完成映像は全体のフレームで再生されます。',name:'キム・スンウン',job:'コンポジター',bio:'コミュニケーションデザインを専攻し、絵コンテ制作を経験した後、3Dライティングとコンポジットを学びました。',roleValues:['マットペイント・プロジェクション・合成','トラッキング・クリーンアップ・文字の差し替え','モデリング・テクスチャ・ライティング・合成','ロトスコープ・モーションブラー・合成','クリーンアップ・FX制作・合成'],periodValues:['3週間','3日間','1か月','3週間','2週間'],
  stages:['背景の空','後景の宇宙船','後景の宇宙船の調整','中景の地面','中景の残骸','前景の地面','前景の残骸','人物','砂塵 1','砂塵 2','砂塵 3','砂塵 4','砂塵 5','被写界深度','色調補正','カメラの揺れ'],
  processTitles:[['空間の構成','人物と大気'],['トラッキングとクリーンアップ','質感と色の調整'],['3Dの時計とライティング','カメラの動きに合わせた合成'],['人物と自転車の切り抜き','動くエッジの調整'],['爆発とコンフェッティの制作','実写との合成']],
  processBodies:[['写真素材を距離ごとに分け、地面や宇宙船の残骸を重ねて空間を構成しました。','人物と砂塵を加え、奥行きに応じて霧や被写界深度を調整しました。人物にはHxFieldで生成した素材を使用しました。'],['元映像の動きを追跡し、差し替える文字と影をクリーンアップしました。','日本語の文字を配置し、元映像の色・シャープネス・レンズ特性に合わせて調整しました。'],['Mayaで時計をモデリングし、Substance 3D Painterで質感を制作しました。撮影空間の光に合わせてArnoldでレンダリングしました。','ズームとカメラの動きに合わせてCGを配置し、Nukeで実写と合成しました。2つのショットを比較できます。'],['人物と自転車の輪郭を分離し、フレームごとに形を確認しました。','素早く動く脚のモーションブラーとフェザーを調整し、背景となじませました。'],['Unreal Engineでスパーク、コンフェッティ、煙を制作しました。','Nukeでプレートをクリーンアップし、爆発前後の明るさ・色・タイミングを調整しました。']]
});
Object.assign(copy.en,{
  home:'Work',showreel:'Reel',about:'About',contact:'Contact',openDetail:'Click or scroll to explore the work',previous:'Previous project',next:'Next project',back:'Back to work',play:'Play',pause:'Pause',close:'Close',final:'Final',original:'Original',comparison:'Original / Final',compareStage:'Comparison stage',compareHint:'Drag the bar to compare the same frame.',comparePlay:'Play comparison',fullscreen:'Full screen',role:'My work',tools:'Tools',period:'Duration',process:'Process',fullReel:'Full showreel',videoError:'The video could not load. Please try playing it again.',loading:'Loading video',firstShot:'First shot',secondShot:'Second shot',cleanup:'Cleanup',cleanupNoShadow:'Cleanup / shadow removal',alpha:'Alpha matte',splines:'Roto splines',rotoNote:'The shared area is aligned to the rider’s scale and position. Final playback shows the complete frame.',name:'Seungeun Kim',job:'Compositing Artist',bio:'After studying Communication Design and working in storyboard production, I trained in 3D lighting and compositing.',roleValues:['Matte painting · Projection · Compositing','Tracking · Cleanup · Text replacement','Modeling · Texturing · Lighting · Compositing','Rotoscoping · Motion blur · Compositing','Cleanup · FX creation · Compositing'],periodValues:['3 weeks','3 days','1 month','3 weeks','2 weeks'],
  stages:['Background sky','Background spaceship','Spaceship adjustment','Midground terrain','Midground wreckage','Foreground terrain','Foreground wreckage','Character','Dust 1','Dust 2','Dust 3','Dust 4','Dust 5','Depth of field','Color correction','Camera shake'],
  processTitles:[['Building the environment','Character and atmosphere'],['Tracking and cleanup','Matching texture and color'],['3D clocks and lighting','Matching the filmed camera'],['Isolating the rider and bicycle','Refining moving edges'],['Creating the explosion and confetti','Integrating with the plate']],
  processBodies:[['Photographs are arranged by distance, with terrain and spaceship wreckage layered to build the environment.','A character and dust add scale, with fog and depth of field adjusted by distance. The character was generated with HxField.'],['The footage is tracked, then the lettering and shadows are cleaned up for replacement.','Japanese lettering is integrated and adjusted to match the original color, sharpness, and lens characteristics.'],['Clocks are modeled in Maya, textured in Substance 3D Painter, and rendered in Arnold to match the filmed lighting.','The CG is aligned with the zoom and camera motion, then integrated in Nuke. Comparisons are available for both shots.'],['The rider and bicycle are isolated, with their shapes checked frame by frame.','Motion blur and feathering around the fast-moving legs are refined to connect naturally with the new background.'],['Sparks, confetti, and smoke are created in Unreal Engine.','The plate is cleaned in Nuke, then brightness, color, and effect timing are adjusted around the explosion.']]
});

Object.assign(copy.ko,{navigation:'주 메뉴',languageLabel:'언어',galleryLabel:'작품 갤러리',seekLabel:'재생 위치',wipeLabel:'원본·최종 비교 위치'});
Object.assign(copy.ja,{navigation:'メインメニュー',languageLabel:'言語',galleryLabel:'作品ギャラリー',seekLabel:'再生位置',wipeLabel:'元映像・完成映像の比較位置'});
Object.assign(copy.en,{navigation:'Main navigation',languageLabel:'Language',galleryLabel:'Work gallery',seekLabel:'Playback position',wipeLabel:'Original / final comparison position'});

Object.assign(copy.ko,{breakdown:'브레이크다운'});
Object.assign(copy.ja,{breakdown:'ブレイクダウン'});
Object.assign(copy.en,{breakdown:'Breakdown'});

Object.assign(copy.ko,{"playReel": "쇼릴 재생", "secondShot": "두 번째 샷", "firstShot": "첫 번째 샷", "secondShotSummary": "실사 카메라의 줌과 움직임에 맞춰 CG 시계의 위치와 크기, 색과 초점을 조정했습니다. 이 샷의 완성본과 원본을 같은 시점에서 비교할 수 있습니다.", "processCaptions": {"process-matte-layers": "거리별 지면 레이어", "process-matte-layout": "우주선 잔해와 공간 배치", "process-matte-character": "인물 소스와 합성 단계", "process-matte-depth": "대기와 깊이 표현 · 확대", "process-text-overview": "간판 교체 브레이크다운", "process-text-detail": "교체한 문구 · 확대", "process-text-second": "두 번째 장면의 문구 교체", "process-clocks-model": "첫 번째 샷 · 모델링 단계", "process-clocks-light": "첫 번째 샷 · 재질과 라이팅", "process-clocks-texture": "시계의 재질과 명암 · 확대", "process-clocks-second-overview": "두 번째 샷 · 합성 브레이크다운", "process-clocks-second-detail": "두 번째 샷 · 시계 합성 영역 확대", "process-clocks-second-final": "두 번째 샷 · 최종 합성 디테일", "process-roto-overview": "원본 · 스플라인 · 알파 매트", "process-roto-alpha-detail": "알파 매트의 다리 경계 · 확대", "process-fx-elements": "FX 요소별 브레이크다운", "process-fx-elements-detail": "FX 요소 · 확대", "process-fx-integration": "실사와 FX 합성 단계", "process-fx-integration-detail": "FX와 실사의 연결 · 확대", "roto-splines-v008": "로토 스플라인 · 작업 영상", "process-roto-spline-detail": "다리와 페달의 스플라인 · 확대"}});
copy.ko.processTitles[2]=["첫 번째 샷 · 모델링과 라이팅", "두 번째 샷 · 줌과 합성"];
copy.ko.processBodies[2]=["Maya에서 만든 시계의 모델링 단계와 재질·라이팅을 적용한 단계를 나란히 보여줍니다. 시계의 질감과 촬영 공간의 명암이 이어지도록 조정했습니다.", "줌에 따라 달라지는 구도에 맞춰 시계의 위치와 크기를 조정했습니다. 브레이크다운의 합성 영역과 확대 컷에서 실사와 CG가 연결되는 부분을 확인할 수 있습니다."];

Object.assign(copy.ja,{"playReel": "リールを再生", "secondShot": "2つ目のショット", "firstShot": "1つ目のショット", "secondShotSummary": "実写カメラのズームと動きに合わせ、CGの時計の位置・大きさ・色・ピントを調整しました。このショットの完成映像と元映像を同じ時点で比較できます。", "processCaptions": {"process-matte-layers": "距離ごとに分けた地面のレイヤー", "process-matte-layout": "宇宙船の残骸と空間の配置", "process-matte-character": "人物素材と合成工程", "process-matte-depth": "大気と奥行きの表現・拡大", "process-text-overview": "看板の差し替えのブレイクダウン", "process-text-detail": "差し替えた文字・拡大", "process-text-second": "2つ目の場面の文字の差し替え", "process-clocks-model": "1つ目のショット・モデリング", "process-clocks-light": "1つ目のショット・質感とライティング", "process-clocks-texture": "時計の質感と明暗・拡大", "process-clocks-second-overview": "2つ目のショット・合成のブレイクダウン", "process-clocks-second-detail": "2つ目のショット・時計の合成範囲の拡大", "process-clocks-second-final": "2つ目のショット・完成映像のディテール", "process-roto-overview": "元映像・スプライン・アルファマット", "process-roto-alpha-detail": "アルファマットの脚のエッジ・拡大", "process-fx-elements": "FX要素別のブレイクダウン", "process-fx-elements-detail": "FX要素・拡大", "process-fx-integration": "実写とFXの合成工程", "process-fx-integration-detail": "FXと実写のつなぎ目・拡大", "roto-splines-v008": "ロトスプライン・作業映像", "process-roto-spline-detail": "脚とペダルのスプライン・拡大"}});
copy.ja.processTitles[2]=["1つ目のショット・モデリングとライティング", "2つ目のショット・ズームに合わせた合成"];
copy.ja.processBodies[2]=["Mayaで制作した時計のモデリング段階と、質感・ライティングを加えた段階を並べています。時計の質感と撮影空間の明暗がつながるように調整しました。", "ズームによって変わる構図に合わせて時計の位置と大きさを調整しました。ブレイクダウンと拡大画像で、実写とCGのつなぎ目を確認できます。"];

Object.assign(copy.en,{"playReel": "Play reel", "secondShot": "Second shot", "firstShot": "First shot", "secondShotSummary": "The CG clocks are adjusted in position, scale, color, and focus to follow the filmed zoom and camera movement. Compare this shot’s final and original at the same point in time.", "processCaptions": {"process-matte-layers": "Terrain layers separated by distance", "process-matte-layout": "Spaceship wreckage and scene layout", "process-matte-character": "Character source and integration", "process-matte-depth": "Atmosphere and depth · Detail", "process-text-overview": "Sign replacement breakdown", "process-text-detail": "Replacement lettering · Detail", "process-text-second": "Text replacement in the second scene", "process-clocks-model": "First shot · Modeling stage", "process-clocks-light": "First shot · Materials and lighting", "process-clocks-texture": "Clock materials and shading · Detail", "process-clocks-second-overview": "Second shot · Compositing breakdown", "process-clocks-second-detail": "Second shot · Clock integration detail", "process-clocks-second-final": "Second shot · Final integration detail", "process-roto-overview": "Original · Splines · Alpha matte", "process-roto-alpha-detail": "Leg edges in the alpha matte · Detail", "process-fx-elements": "Individual FX elements", "process-fx-elements-detail": "FX elements · Detail", "process-fx-integration": "Live-action and FX integration", "process-fx-integration-detail": "FX integration · Detail", "roto-splines-v008": "Roto splines · Process video", "process-roto-spline-detail": "Leg and pedal splines · Detail"}});
copy.en.processTitles[2]=["First shot · Modeling and lighting", "Second shot · Matching the zoom"];
copy.en.processBodies[2]=["The clocks’ modeling stage is shown alongside the material and lighting stage. Their surfaces and shading are adjusted to connect with the filmed environment.", "Clock positions and scale are adjusted for the changing composition of the zoom. The breakdown and detail crop show how the CG meets the filmed plate."];
