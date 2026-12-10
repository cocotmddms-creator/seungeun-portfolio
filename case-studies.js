/* Each image is evidence for the production step immediately above it. */
const caseStudies={
ko:{
 matte:[
  {title:'사진 소스로 환경 구성',body:['사진을 포토배싱해 사막과 우주선 잔해가 있는 풍경을 구성했습니다. 하늘, 지면, 잔해를 원경·중경·전경으로 나누어 거리별로 배치하고, HxField로 만든 인물 소스를 더해 장면의 스케일을 잡았습니다.'],images:[['assets/posters/process-matte-layers.jpg','하늘과 지면을 구성한 단계'],['assets/posters/process-matte-layout.jpg','우주선 잔해를 배치한 단계']]},
  {title:'3D 프로젝션으로 공간 구성',body:['레이어를 3D 공간에 배치하고 카메라에서 이미지를 투사했습니다. 배경과 지면, 잔해의 거리를 나누어 카메라가 움직일 때 깊이가 느껴지도록 구성했습니다. 프로젝션 경계가 드러나지 않도록 확인하며 배치와 합성 영역을 조정했습니다.'],images:[['assets/process/matte-projection.webp','Nuke 3D 뷰 — 카메라와 프로젝션 지오메트리의 배치']]},
  {title:'Z-depth를 알파 마스크로 가공',body:['장면의 깊이에 따라 먼지가 나타나는 범위를 제어하기 위해 Z-depth를 활용했습니다. 추출한 깊이 정보의 명암과 경계를 Grade와 Blur로 조정해, 모래 소스에 적용할 알파 마스크를 만들었습니다.'],images:[['assets/process/matte-depth.webp','장면에서 추출한 Z-depth'],['assets/process/matte-alpha.webp','명암과 경계를 조정한 알파 마스크']]},
  {title:'모래 소스에 마스크 적용',body:['모래 영상의 위치와 크기, 색과 재생 타이밍을 장면에 맞춰 조정했습니다. 가공한 알파 마스크를 적용해 모래가 화면 전체에 균일하게 겹치지 않도록 하고, 공간의 깊이에 맞춰 합성되는 범위를 제어했습니다. 여러 먼지 레이어를 쌓은 뒤 안개, 피사계 심도, 색보정과 카메라 흔들림을 조정했습니다.'],images:[['assets/process/matte-dust-source.webp','마스크 적용 전 모래 소스'],['assets/process/matte-dust-masked.webp','알파 마스크를 적용한 모래'],['assets/process/matte-dust-nodes.webp','깊이 정보와 여러 모래 소스를 연결한 Nuke 노드 구성']],wideLast:true}
 ],
 text:[
  {title:'문구가 놓일 면과 움직임 정렬',body:['촬영된 화면의 움직임을 트래킹하고, 문구를 교체할 면에 맞춰 모서리와 위치를 정렬했습니다. 화면 속 안내문마다 다른 위치와 원근을 따라가도록 조정했습니다.'],images:[['assets/process/text-tracking.webp','교체할 안내문의 모서리와 움직임을 맞춘 작업 화면']]},
  {title:'기존 문구를 정리하고 일본어 그래픽 제작',body:['기존 한국어 문구를 클린업하고 Photoshop에서 일본어 그래픽을 제작했습니다. 원래 안내문이 놓인 면과 주변 배경이 이어지도록 정리한 뒤, 새 문구를 Nuke에서 합성했습니다.'],images:[['assets/process/text-cleanup.jpg','문구를 교체하기 위한 클린업 단계']]},
  {title:'색과 렌즈 특성에 맞춰 합성',body:['새 그래픽의 색과 선명도를 촬영된 화면에 맞추고, 원본과의 이질감을 줄이기 위해 색수차를 추가했습니다. 간판의 색 변화 애니메이션도 작업해 교체한 요소가 영상의 변화와 함께 이어지도록 조정했습니다.'],images:[['assets/posters/process-text-detail.jpg','일본어 문구의 색과 질감'],['assets/posters/process-text-second.jpg','다른 구도에서의 문구 교체']]}
 ],
 clocks:[
  {title:'촬영에서 구현하지 못한 공간을 CG로 재구성',body:['콘티와 미술 작업으로 참여했던 촬영에서 구현하지 못한 시계 공간을 포트폴리오에서 다시 제작했습니다. Maya에서 시계를 모델링하고, 실사 공간의 구도에 맞춰 배치했습니다.'],images:[['assets/posters/process-clocks-model.jpg','재질을 적용하기 전 시계 모델링 단계']]},
  {title:'Substance Painter에서 재질 제작',body:['시계의 목재와 금속, 유리 등 재질을 Substance Painter에서 제작했습니다. 표면의 색뿐 아니라 거칠기와 노멀 정보를 조정하고, 재질별 텍스처를 Maya로 가져와 룩을 맞췄습니다.'],images:[['assets/process/clocks-texturing.webp','Substance Painter — 시계의 재질과 텍스처 레이어']]},
  {title:'시계 모델을 직접 살펴보기',body:['실제 제작한 시계 모델을 회전하고 확대해 볼 수 있습니다. 재질과 와이어프레임을 전환해 표면 표현과 모델링 구조를 확인할 수 있습니다.'],type:'model'},
  {title:'두 샷의 구도와 조명에 맞춰 배치',body:['촬영된 공간의 빛 방향과 명암에 맞춰 조명을 구성하고 Arnold로 렌더했습니다. 각 샷의 카메라 구도에서 시계의 위치와 크기, 조명 배치를 확인하며 실사 공간과 이어지도록 조정했습니다.'],images:[['assets/process/clocks-scene-first.webp','첫 번째 샷 — Maya의 시계와 조명 배치'],['assets/process/clocks-scene-second.webp','두 번째 샷 — 다른 구도에 맞춘 배치']]},
  {title:'Nuke에서 실사와 CG 연결',body:['렌더한 시계를 Nuke에서 실사 플레이트와 합성했습니다. 색과 명암, 초점이 촬영된 공간과 이어지도록 조정했습니다. 두 번째 샷은 수동 줌과 카메라 움직임에 따라 달라지는 구도에 맞춰 CG의 위치와 크기를 조정했습니다.'],images:[['assets/posters/process-clocks-light.jpg','첫 번째 샷 — 재질과 라이팅을 적용한 합성'],['assets/posters/process-clocks-second-overview.jpg','두 번째 샷 — 실사와 CG 합성 브레이크다운']]}
 ],
 roto:[
  {
    "title": "부위별로 매트 분리",
    "body": [
      "얼굴, 모자의 윗부분과 챙, 티셔츠, 팔과 손, 바지와 다리, 앞뒤 발을 나누어 로토 작업을 진행했습니다. 각 부위의 움직임에 맞춰 키를 잡고, 마스크를 합쳐 인물과 운동기구를 배경에서 분리했습니다."
    ],
    "images": [],
    "extra": "rotoVideos"
  },
  {
    "title": "빠르게 움직이는 다리와 발",
    "body": [
      "페달을 밟는 동안 다리와 발의 형태가 바뀌고 서로 겹치는 구간을 프레임별로 조정했습니다. 앞쪽 발과 뒤쪽 발을 따로 작업하고, 변화가 큰 구간은 여러 마스크로 나누어 형태를 맞췄습니다.",
      "모션 블러가 있는 발은 선명한 윤곽뿐 아니라 흐려진 범위까지 확인하며 마스크 위치와 Feather 폭을 조정했습니다."
    ],
    "images": [
      [
        "assets/process/roto-feather.webp",
        "발의 로토 곡선과 Feather 범위"
      ],
      [
        "assets/process/roto-edge-result.webp",
        "곡선을 숨기고 확인한 발의 경계"
      ]
    ]
  },
  {
    "title": "머리카락과 팔의 잔털 살리기",
    "body": [
      "스플라인만으로 표현하기 어려운 머리카락과 팔의 잔털은 밝기 차이를 이용한 키잉으로 보완했습니다. 키를 추출할 소스의 노이즈를 줄인 뒤, Roto로 필요한 영역만 제한해 수동으로 만든 매트와 합쳤습니다.",
      "합성할 색상 이미지는 원본을 사용하고, 추출한 알파를 적용했습니다. 아래 이미지는 이 과정을 거친 최종 합성의 머리와 팔 부분입니다."
    ],
    "images": [
      [
        "assets/process/roto/hair-final.webp",
        "최종 합성 — 머리카락 경계"
      ],
      [
        "assets/process/roto/arm-final.webp",
        "최종 합성 — 팔과 손의 경계"
      ]
    ],
    "compact": true
  },
  {
    "title": "부위별로 경계 정리",
    "body": [
      "각 부위의 경계에 Dilate와 Blur를 따로 적용해 매트의 크기와 부드러움을 조정했습니다. 모자의 윗부분과 챙에도 서로 다른 값을 적용하고, 잔털 키의 경계도 별도로 다듬었습니다.",
      "아래는 경계를 정리한 완성 알파 매트의 확대 이미지입니다."
    ],
    "images": [
      [
        "assets/process/roto/cap-alpha.webp",
        "완성 알파 매트 — 모자와 머리"
      ],
      [
        "assets/process/roto/arm-alpha.webp",
        "완성 알파 매트 — 팔과 손"
      ]
    ],
    "compact": true
  },
  {
    "title": "새 배경에 합성하고 마무리",
    "body": [
      "완성한 알파를 원본 영상에 적용하고 인물의 채도, 대비, 감마를 조정했습니다. 세로 원본을 가로 화면에 맞춰 크기와 위치를 조정하고, 새 배경도 별도로 색보정했습니다.",
      "전경과 배경을 합친 뒤 MotionBlur를 적용해 마무리했습니다. 위의 원본·최종 비교에서 두 영상을 함께 재생하며 결과를 확인할 수 있습니다."
    ],
    "images": [
      [
        "assets/posters/roto.jpg",
        "새 배경에 합성한 최종본"
      ]
    ]
  }
],
 fx:[
  {
    "title": "머리 제거와 배경·의상 복원",
    "body": [
      "폭발 시점에 맞춰 머리를 제거하고, 드러난 배경과 의상을 복원했습니다."
    ],
    "images": [
      [
        "assets/process/fx/cleanup.webp",
        "38번 샷 — 머리 제거와 배경·옷깃 복원"
      ],
      [
        "assets/process/fx/cleanup-wide-0108.webp",
        "96번 샷 — 머리 제거와 배경·의상 복원"
      ]
    ]
  },
  {
    "title": "폭발 전 혈관과 색 변화",
    "body": [
      "머리와 목에 혈관 표현을 더하고, 폭발 직전의 피부색과 밝기를 조절했습니다."
    ],
    "images": [
      [
        "assets/process/fx/veins-left.webp",
        "왼쪽 인물 — 폭발 전 혈관 표현 확대"
      ],
      [
        "assets/process/fx/veins.webp",
        "가운데 인물 — 폭발 전 혈관 표현 확대"
      ],
      [
        "assets/process/fx/veins-right.webp",
        "오른쪽 인물 — 폭발 전 혈관 표현 확대"
      ]
    ],
    "columns": 3
  },
  {
    "title": "폭발·스파크·컨페티 제작",
    "body": [
      "Unreal Engine의 Niagara로 폭발·스파크·컨페티를 제작하고, Nuke에서 샷별 위치와 타이밍을 맞췄습니다."
    ],
    "images": [
      [
        "assets/posters/process-fx-elements-detail.jpg",
        "실사에 합성하기 전 폭발·스파크 요소"
      ]
    ]
  },
  {
    "title": "폭발의 빛을 실사에 연결",
    "body": [
      "폭발 순간의 빛과 색이 인물과 실사 공간에도 이어지도록 밝기 변화를 조절했습니다."
    ],
    "images": [
      [
        "assets/process/fx/explosion-light.webp",
        "폭발의 빛과 색 변화를 실사에 연결한 최종 합성"
      ]
    ]
  },
  {
    "title": "컨페티의 앞뒤 관계와 그림자",
    "body": [],
    "groups": [
      {
        "title": "앞·중간·뒤 레이어",
        "body": [
          "컨페티를 앞·뒤 또는 앞·중간·뒤로 나누고, 인물과의 가림 관계와 흐림을 조절해 깊이를 만들었습니다."
        ],
        "images": [
          [
            "assets/process/fx/confetti-front.webp",
            "방 전체 샷 — 앞 레이어"
          ],
          [
            "assets/process/fx/confetti-middle.webp",
            "방 전체 샷 — 중간 레이어"
          ],
          [
            "assets/process/fx/confetti-back.webp",
            "방 전체 샷 — 뒤 레이어"
          ]
        ],
        "columns": 3
      },
      {
        "title": "의상 위의 그림자",
        "body": [
          "컨페티로 만든 마스크로 의상 위에 그림자를 더했습니다. 같은 85프레임에서 적용 전후를 비교할 수 있습니다."
        ],
        "images": [
          [
            "assets/process/fx/shadow-before.webp",
            "그림자 적용 전 — 85프레임"
          ],
          [
            "assets/process/fx/shadow-after.webp",
            "그림자 적용 후 — 85프레임"
          ]
        ]
      }
    ]
  },
  {
    "title": "색·움직임·그레인 마무리",
    "body": [
      "샷별 색과 밝기를 맞추고, 모션 블러와 그레인을 조절해 최종 합성을 마무리했습니다."
    ],
    "images": [
      [
        "assets/process/fx/final-wide.webp",
        "컨페티와 인물을 앞뒤로 배치한 방 전체 샷의 최종 합성"
      ]
    ]
  }
]
},
ja:{
 matte:[
  {title:'写真素材から環境を構成',body:['写真をフォトバッシュし、砂漠と宇宙船の残骸がある風景を制作しました。空、地面、残骸を遠景・中景・前景に分けて配置し、HxFieldで生成した人物素材を加えてスケール感を整えました。'],images:[['assets/posters/process-matte-layers.jpg','空と地面の構成段階'],['assets/posters/process-matte-layout.jpg','宇宙船の残骸を配置した段階']]},
  {title:'3Dプロジェクションで空間を構成',body:['レイヤーを3D空間に配置し、カメラから画像を投影しました。背景、地面、残骸の距離を分け、カメラの動きで奥行きが感じられるように構成しました。投影の境界が見えないよう、配置と合成範囲を確認して調整しました。'],images:[['assets/process/matte-projection.webp','Nuke 3Dビュー・カメラと投影用ジオメトリの配置']]},
  {title:'Z-depthをアルファマスクに加工',body:['奥行きに応じて砂塵が現れる範囲を制御するため、Z-depthを利用しました。抽出した深度情報の明暗と境界をGradeとBlurで調整し、砂塵素材に適用するアルファマスクを作りました。'],images:[['assets/process/matte-depth.webp','シーンから抽出したZ-depth'],['assets/process/matte-alpha.webp','明暗と境界を調整したアルファマスク']]},
  {title:'砂塵素材にマスクを適用',body:['砂塵映像の位置、大きさ、色、再生タイミングをシーンに合わせました。加工したアルファマスクで砂塵が重なる範囲を制御し、奥行きに合わせて合成しました。複数の砂塵レイヤーを重ね、霧、被写界深度、色調補正、カメラの揺れを調整しました。'],images:[['assets/process/matte-dust-source.webp','マスク適用前の砂塵素材'],['assets/process/matte-dust-masked.webp','アルファマスクを適用した砂塵'],['assets/process/matte-dust-nodes.webp','深度情報と砂塵素材を組み合わせたNukeノード']],wideLast:true}
 ],
 text:[
  {title:'文字を置く面と動きを合わせる',body:['撮影映像をトラッキングし、差し替える面に合わせて四隅と位置を調整しました。案内文ごとに異なる位置とパースに合わせ、新しい文字が映像の動きについていくようにしました。'],images:[['assets/process/text-tracking.webp','案内文の四隅と動きを合わせた作業画面']]},
  {title:'元の文字を除去し、日本語の素材を制作',body:['韓国語の文字をクリーンアップし、Photoshopで日本語のグラフィックを制作しました。元の案内文があった面と周囲の背景を整え、Nukeで新しい文字を合成しました。'],images:[['assets/process/text-cleanup.jpg','文字を差し替えるためのクリーンアップ工程']]},
  {title:'色とレンズ特性に合わせて合成',body:['文字の色とシャープネスを元映像に合わせ、なじませるために色収差を追加しました。看板の色が変わるアニメーションも制作し、映像の変化に合わせて調整しました。'],images:[['assets/posters/process-text-detail.jpg','日本語の文字の色と質感'],['assets/posters/process-text-second.jpg','別の構図での文字の差し替え']]}
 ],
 clocks:[
  {title:'撮影時に実現できなかった空間をCGで再構成',body:['絵コンテと美術で参加した撮影で実現できなかった時計の空間を、ポートフォリオとして再制作しました。Mayaで時計をモデリングし、実写の構図に合わせて配置しました。'],images:[['assets/posters/process-clocks-model.jpg','マテリアル適用前のモデリング段階']]},
  {title:'Substance Painterで質感を制作',body:['木材、金属、ガラスなどの質感をSubstance Painterで制作しました。色だけでなくラフネスとノーマルも調整し、マテリアルごとのテクスチャをMayaに読み込んでルックを整えました。'],images:[['assets/process/clocks-texturing.webp','Substance Painter・時計の質感とテクスチャレイヤー']]},
  {title:'時計の3Dモデルを見る',body:['制作した時計を回転・拡大して確認できます。マテリアルとワイヤーフレームを切り替え、表面表現とモデルの構造を見ることができます。'],type:'model'},
  {title:'2つのショットの構図と光に合わせる',body:['撮影空間の光の方向と明暗に合わせてライティングし、Arnoldでレンダリングしました。各ショットのカメラから時計の位置、大きさ、照明の配置を確認して調整しました。'],images:[['assets/process/clocks-scene-first.webp','1つ目のショット・Mayaの時計と照明配置'],['assets/process/clocks-scene-second.webp','2つ目のショット・異なる構図に合わせた配置']]},
  {title:'Nukeで実写とCGをつなぐ',body:['レンダリングした時計をNukeで実写プレートに合成し、色、明暗、ピントを調整しました。2つ目のショットは手動ズームとカメラの動きで変わる構図に合わせ、CGの位置と大きさを調整しました。'],images:[['assets/posters/process-clocks-light.jpg','1つ目のショット・質感とライティングを加えた合成'],['assets/posters/process-clocks-second-overview.jpg','2つ目のショット・実写とCGのブレイクダウン']]}
 ],
 roto:[
  {
    "title": "部位ごとにマットを分ける",
    "body": [
      "顔、帽子の頭部とつば、Tシャツ、腕と手、パンツと脚、手前と奥の足に分けてロト作業を行いました。各部位の動きに合わせてキーを打ち、マスクを組み合わせて人物とフィットネスバイクを背景から切り抜きました。"
    ],
    "images": [],
    "extra": "rotoVideos"
  },
  {
    "title": "素早く動く脚と足を調整",
    "body": [
      "ペダルをこぐ動きで脚や足の形が変わり、重なる部分をフレームごとに調整しました。手前と奥の足は別々に作業し、変化の大きい区間は複数のマスクに分けて形を合わせました。",
      "モーションブラーのある足は、明瞭な輪郭とぼけた範囲の両方を確認し、マスクの位置とフェザー幅を調整しました。"
    ],
    "images": [
      [
        "assets/process/roto-feather.webp",
        "足のロト曲線とフェザー範囲"
      ],
      [
        "assets/process/roto-edge-result.webp",
        "曲線を非表示にして確認した足のエッジ"
      ]
    ]
  },
  {
    "title": "髪の毛と腕の産毛を残す",
    "body": [
      "スプラインだけでは表現しにくい髪の毛と腕の産毛は、輝度差を利用したキーイングで補いました。キー抽出用の素材をデノイズし、Rotoで必要な範囲に限定して、手作業のマットと組み合わせました。",
      "合成するカラー画像には元映像を使い、抽出したアルファを適用しました。下の画像は、この工程を経た最終合成の頭部と腕の部分です。"
    ],
    "images": [
      [
        "assets/process/roto/hair-final.webp",
        "最終合成 — 髪の毛のエッジ"
      ],
      [
        "assets/process/roto/arm-final.webp",
        "最終合成 — 腕と手のエッジ"
      ]
    ],
    "compact": true
  },
  {
    "title": "部位に合わせてエッジを整える",
    "body": [
      "部位ごとにDilateとBlurを適用し、マットの広がりとエッジの柔らかさを調整しました。帽子の頭部とつばには異なる値を使い、産毛のキーも個別に整えました。",
      "下の画像は、エッジを整えた完成アルファマットの拡大です。"
    ],
    "images": [
      [
        "assets/process/roto/cap-alpha.webp",
        "完成アルファマット — 帽子と頭部"
      ],
      [
        "assets/process/roto/arm-alpha.webp",
        "完成アルファマット — 腕と手"
      ]
    ],
    "compact": true
  },
  {
    "title": "新しい背景への合成と仕上げ",
    "body": [
      "完成したアルファを元映像に適用し、人物の彩度、コントラスト、ガンマを調整しました。縦長の素材を横長の画面に合わせて拡大・配置し、新しい背景にも個別に色調補正を加えました。",
      "前景と背景を合成した後、MotionBlurを適用して仕上げました。上の「元映像・完成映像の比較」で、両方の映像を同時に再生して確認できます。"
    ],
    "images": [
      [
        "assets/posters/roto.jpg",
        "新しい背景に合成した完成映像"
      ]
    ]
  }
],
 fx:[
  {
    "title": "頭部の除去と背景・衣装の復元",
    "body": [
      "爆発のタイミングに合わせて頭部を除去し、見えるようになる背景と衣装を復元しました。"
    ],
    "images": [
      [
        "assets/process/fx/cleanup.webp",
        "38からのショット・頭部の除去と背景・襟元の復元"
      ],
      [
        "assets/process/fx/cleanup-wide-0108.webp",
        "96からのショット・頭部の除去と背景・衣装の復元"
      ]
    ]
  },
  {
    "title": "爆発前の血管と色の変化",
    "body": [
      "頭と首に血管の表現を加え、爆発直前の肌の色と明るさを調整しました。"
    ],
    "images": [
      [
        "assets/process/fx/veins-left.webp",
        "左の人物・爆発前の血管表現"
      ],
      [
        "assets/process/fx/veins.webp",
        "中央の人物・爆発前の血管表現"
      ],
      [
        "assets/process/fx/veins-right.webp",
        "右の人物・爆発前の血管表現"
      ]
    ],
    "columns": 3
  },
  {
    "title": "爆発・スパーク・コンフェッティの制作",
    "body": [
      "Unreal EngineのNiagaraで爆発・スパーク・コンフェッティを制作し、Nukeで各ショットの位置とタイミングを合わせました。"
    ],
    "images": [
      [
        "assets/posters/process-fx-elements-detail.jpg",
        "実写に合成する前の爆発・スパーク素材"
      ]
    ]
  },
  {
    "title": "爆発の光を実写になじませる",
    "body": [
      "爆発時の光と色が人物と実写空間につながるよう、明るさの変化を調整しました。"
    ],
    "images": [
      [
        "assets/process/fx/explosion-light.webp",
        "爆発の光と色の変化を実写になじませた最終合成"
      ]
    ]
  },
  {
    "title": "コンフェッティの前後関係と影",
    "body": [],
    "groups": [
      {
        "title": "前景・中景・後景のレイヤー",
        "body": [
          "コンフェッティを前後、または前・中・後に分け、人物との遮蔽とぼけを調整して奥行きを作りました。"
        ],
        "images": [
          [
            "assets/process/fx/confetti-front.webp",
            "ワイドショット・前景レイヤー"
          ],
          [
            "assets/process/fx/confetti-middle.webp",
            "ワイドショット・中景レイヤー"
          ],
          [
            "assets/process/fx/confetti-back.webp",
            "ワイドショット・後景レイヤー"
          ]
        ],
        "columns": 3
      },
      {
        "title": "衣装に落ちる影",
        "body": [
          "コンフェッティから作ったマスクで衣装に影を加えました。同じ85フレームで適用前後を比較できます。"
        ],
        "images": [
          [
            "assets/process/fx/shadow-before.webp",
            "影の適用前・85フレーム目"
          ],
          [
            "assets/process/fx/shadow-after.webp",
            "影の適用後・85フレーム目"
          ]
        ]
      }
    ]
  },
  {
    "title": "色・動き・グレインの仕上げ",
    "body": [
      "ショットごとの色と明るさを合わせ、モーションブラーとグレインを調整して仕上げました。"
    ],
    "images": [
      [
        "assets/process/fx/final-wide.webp",
        "コンフェッティと人物の前後関係を整えたワイドショットの最終合成"
      ]
    ]
  }
]
},
en:{
 matte:[
  {title:'Building the environment from photographs',body:['I photo-bashed a desert landscape with spaceship wreckage. Sky, terrain, and debris are arranged as background, midground, and foreground layers. A character generated with HxField establishes the scale of the scene.'],images:[['assets/posters/process-matte-layers.jpg','Sky and terrain assembly'],['assets/posters/process-matte-layout.jpg','Placing the spaceship wreckage']]},
  {title:'Constructing space with 3D projection',body:['I arranged the layers in 3D space and projected the images from a camera. Separating the background, terrain, and wreckage creates depth as the camera moves. I checked the projection boundaries and adjusted the placement and compositing area to keep seams out of view.'],images:[['assets/process/matte-projection.webp','Nuke 3D view — camera and projection geometry']]},
  {title:'Turning Z-depth into an alpha mask',body:['I used Z-depth to control where dust appears at different distances. Grade and Blur adjust the values and edges of the extracted depth information, producing an alpha mask for the dust footage.'],images:[['assets/process/matte-depth.webp','Z-depth extracted from the scene'],['assets/process/matte-alpha.webp','Alpha mask after value and edge adjustments']]},
  {title:'Masking and integrating the dust',body:['I adjusted the dust footage’s position, scale, color, and playback timing. The processed alpha controls where the dust overlaps the scene according to depth. I combined several dust layers, then refined fog, depth of field, color, and camera shake.'],images:[['assets/process/matte-dust-source.webp','Dust footage before masking'],['assets/process/matte-dust-masked.webp','Dust after applying the alpha mask'],['assets/process/matte-dust-nodes.webp','Nuke setup combining depth information and dust footage']],wideLast:true}
 ],
 text:[
  {title:'Aligning the replacement surface and motion',body:['I tracked the footage and aligned the replacement’s corners and position with each sign. Each piece of lettering follows its own placement and perspective in the filmed scene.'],images:[['assets/process/text-tracking.webp','Aligning the signs’ corners and motion']]},
  {title:'Cleaning up the lettering and creating Japanese graphics',body:['I cleaned up the Korean lettering and created Japanese graphics in Photoshop. After preparing the sign surfaces and surrounding background, I integrated the replacement lettering in Nuke.'],images:[['assets/process/text-cleanup.jpg','Cleanup stage before lettering replacement']]},
  {title:'Matching color and lens characteristics',body:['I matched the new graphics’ color and sharpness to the footage, adding chromatic aberration to reduce the visual difference. I also animated the sign’s color change so the replacement follows the changes in the shot.'],images:[['assets/posters/process-text-detail.jpg','Color and texture of the Japanese lettering'],['assets/posters/process-text-second.jpg','Lettering replacement from another composition']]}
 ],
 clocks:[
  {title:'Recreating an unrealized set idea in CG',body:['I returned to a clock-filled room concept that could not be realized during a shoot where I worked on storyboards and art. For this portfolio project, I modeled the clocks in Maya and arranged them to match the filmed composition.'],images:[['assets/posters/process-clocks-model.jpg','Clock models before material application']]},
  {title:'Creating materials in Substance Painter',body:['I created wood, metal, glass, and other clock materials in Substance Painter. I adjusted color, roughness, and normal information, then brought the material textures into Maya for look development.'],images:[['assets/process/clocks-texturing.webp','Substance Painter — clock materials and texture layers']]},
  {title:'Explore the clock model',body:['Rotate and zoom into a clock made for the project. Switch between materials and wireframe to inspect the surface treatment and modeling structure.'],type:'model'},
  {title:'Matching the composition and lighting of both shots',body:['I matched the lighting direction and tonal structure of the filmed room and rendered in Arnold. For each camera composition, I checked the clocks’ placement, scale, and lighting against the live-action environment.'],images:[['assets/process/clocks-scene-first.webp','First shot — clock and light placement in Maya'],['assets/process/clocks-scene-second.webp','Second shot — setup for the different composition']]},
  {title:'Connecting the CG and plate in Nuke',body:['I composited the rendered clocks into the footage in Nuke, adjusting color, shading, and focus. In the second shot, I adjusted the CG position and scale for the changing composition of the manual zoom and camera movement.'],images:[['assets/posters/process-clocks-light.jpg','First shot — materials, lighting, and integration'],['assets/posters/process-clocks-second-overview.jpg','Second shot — live-action and CG breakdown']]}
 ],
 roto:[
  {
    "title": "Separating the matte by body part",
    "body": [
      "I rotoed the face, cap crown and brim, shirt, arms and hands, shorts and legs, and near and far feet separately. I keyed each mask to its movement, then combined the masks to isolate the rider and exercise bike from the background."
    ],
    "images": [],
    "extra": "rotoVideos"
  },
  {
    "title": "Following fast-moving legs and feet",
    "body": [
      "I adjusted the changing shapes and overlaps of the pedaling legs and feet frame by frame. The near and far feet have separate masks, with multiple shapes used where the contours change substantially.",
      "For motion-blurred feet, I checked both the defined contours and the blurred areas, adjusting mask positions and feather widths."
    ],
    "images": [
      [
        "assets/process/roto-feather.webp",
        "Foot roto curves and feather widths"
      ],
      [
        "assets/process/roto-edge-result.webp",
        "Foot edges with the curves hidden"
      ]
    ]
  },
  {
    "title": "Preserving hair and fine arm hair",
    "body": [
      "I supplemented the hand-drawn masks with luminance keys for hair and fine arm hair that splines alone could not capture. I denoised the key sources, limited them to the required regions with Roto, and combined the keys with the manual mattes.",
      "The original footage supplies the color image, with the extracted alpha applied to it. The images below show the head and arm edges in the final composite."
    ],
    "images": [
      [
        "assets/process/roto/hair-final.webp",
        "Final composite — hair edges"
      ],
      [
        "assets/process/roto/arm-final.webp",
        "Final composite — arm and hand edges"
      ]
    ],
    "compact": true
  },
  {
    "title": "Refining edges by region",
    "body": [
      "I applied Dilate and Blur separately to adjust matte size and edge softness in each region. The cap crown and brim use different settings, and the fine-hair key edges received their own adjustments.",
      "The close-ups below show the completed alpha matte after edge refinement."
    ],
    "images": [
      [
        "assets/process/roto/cap-alpha.webp",
        "Completed alpha matte — cap and head"
      ],
      [
        "assets/process/roto/arm-alpha.webp",
        "Completed alpha matte — arms and hands"
      ]
    ],
    "compact": true
  },
  {
    "title": "Compositing over the new background",
    "body": [
      "I applied the completed alpha to the original footage and adjusted the rider’s saturation, contrast, and gamma. I scaled and positioned the portrait source for a landscape frame and graded the new background separately.",
      "After combining foreground and background, I applied MotionBlur to finish the shot. The Original / Final comparison above plays both videos together."
    ],
    "images": [
      [
        "assets/posters/roto.jpg",
        "Final composite over the new background"
      ]
    ]
  }
],
 fx:[
  {
    "title": "Removing heads and restoring the background and clothing",
    "body": [
      "Heads were removed at the start of each explosion, and the revealed background and clothing were restored."
    ],
    "images": [
      [
        "assets/process/fx/cleanup.webp",
        "Shot from frame 38 — head removal and background and collar restoration"
      ],
      [
        "assets/process/fx/cleanup-wide-0108.webp",
        "Shot from frame 96 — head removal and background and clothing restoration"
      ]
    ]
  },
  {
    "title": "Veins and color changes before the explosion",
    "body": [
      "Veins were added to the head and neck, with skin color and brightness adjusted just before the explosion."
    ],
    "images": [
      [
        "assets/process/fx/veins-left.webp",
        "Left figure — vein detail before the explosion"
      ],
      [
        "assets/process/fx/veins.webp",
        "Center figure — vein detail before the explosion"
      ],
      [
        "assets/process/fx/veins-right.webp",
        "Right figure — vein detail before the explosion"
      ]
    ],
    "columns": 3
  },
  {
    "title": "Creating explosions, sparks, and confetti",
    "body": [
      "Explosions, sparks and confetti were created in Unreal Engine Niagara, then positioned and timed for each shot in Nuke."
    ],
    "images": [
      [
        "assets/posters/process-fx-elements-detail.jpg",
        "Explosion and spark elements before integration"
      ]
    ]
  },
  {
    "title": "Integrating the explosion light with the plate",
    "body": [
      "Brightness changes carry the light and color of each explosion onto the actors and the live-action environment."
    ],
    "images": [
      [
        "assets/process/fx/explosion-light.webp",
        "Final composite with the explosion light and color changes integrated"
      ]
    ]
  },
  {
    "title": "Confetti depth and shadows",
    "body": [],
    "groups": [
      {
        "title": "Foreground, middle, and background layers",
        "body": [
          "Confetti was split into front/back or front/middle/back layers, with occlusion and blur adjusted to create depth."
        ],
        "images": [
          [
            "assets/process/fx/confetti-front.webp",
            "Wide shot — foreground layer"
          ],
          [
            "assets/process/fx/confetti-middle.webp",
            "Wide shot — middle layer"
          ],
          [
            "assets/process/fx/confetti-back.webp",
            "Wide shot — background layer"
          ]
        ],
        "columns": 3
      },
      {
        "title": "Shadows on the clothing",
        "body": [
          "A mask made from the confetti adds shadows to the clothing. The images compare the same frame 85 before and after."
        ],
        "images": [
          [
            "assets/process/fx/shadow-before.webp",
            "Before shadows — frame 85"
          ],
          [
            "assets/process/fx/shadow-after.webp",
            "After shadows — frame 85"
          ]
        ]
      }
    ]
  },
  {
    "title": "Finishing color, motion, and grain",
    "body": [
      "Color and brightness were matched across shots, then motion blur and grain were refined for the final composite."
    ],
    "images": [
      [
        "assets/process/fx/final-wide.webp",
        "Final wide shot with confetti layered around the figures"
      ]
    ]
  }
]
}
};

const caseImageSizes={"assets/posters/process-clocks-light.jpg":[1600,900],"assets/posters/process-clocks-model.jpg":[1600,900],"assets/posters/process-clocks-second-overview.jpg":[1600,900],"assets/posters/process-fx-elements.jpg":[1600,900],"assets/posters/process-fx-integration.jpg":[1600,900],"assets/posters/process-matte-layers.jpg":[1600,900],"assets/posters/process-matte-layout.jpg":[1600,900],"assets/posters/process-roto-alpha-detail.jpg":[1600,900],"assets/posters/process-roto-overview.jpg":[1600,900],"assets/posters/process-text-detail.jpg":[1600,900],"assets/posters/process-text-second.jpg":[1600,900],"assets/process/clocks-scene-first.webp":[1137,767],"assets/process/clocks-scene-second.webp":[1132,771],"assets/process/clocks-texturing.webp":[1670,1005],"assets/process/fx-plate.jpg":[1920,1080],"assets/process/matte-alpha.webp":[1442,757],"assets/process/matte-depth.webp":[1434,746],"assets/process/matte-dust-masked.webp":[772,428],"assets/process/matte-dust-nodes.webp":[908,465],"assets/process/matte-dust-source.webp":[797,479],"assets/process/matte-projection.webp":[1501,728],"assets/process/roto-edge-result.webp":[1188,717],"assets/process/roto-feather.webp":[1695,772],"assets/process/text-cleanup.jpg":[1920,1080],"assets/process/text-tracking.webp":[1141,658]};

Object.assign(caseImageSizes,{"assets/process/roto/body-splines.webp":[608,1080],"assets/process/roto/body-alpha.webp":[680,1080],"assets/process/roto/hair-final.webp":[320,240],"assets/process/roto/arm-final.webp":[320,240],"assets/process/roto/cap-alpha.webp":[320,240],"assets/process/roto/arm-alpha.webp":[320,240],"assets/posters/roto.jpg":[1920,1080]});

Object.assign(caseImageSizes,{"assets/process/fx/cleanup.webp":[1440,1080],"assets/process/fx/veins.webp":[540,540],"assets/process/fx/explosion-light.webp":[1440,1080],"assets/process/fx/final-wide.webp":[1440,1080],"assets/process/fx/confetti-front.webp":[1920,1080],"assets/process/fx/confetti-middle.webp":[1920,1080],"assets/process/fx/confetti-back.webp":[1920,1080],"assets/process/fx/shadow-before.webp":[1440,1080],"assets/process/fx/shadow-after.webp":[1440,1080]});

caseImageSizes['assets/posters/process-fx-elements-detail.jpg']=[1600,900];


caseImageSizes["assets/process/fx/cleanup-wide-0108.webp"]=[1440,1080];

Object.assign(caseImageSizes,{"assets/process/fx/veins-left.webp":[540,540],"assets/process/fx/veins-right.webp":[540,540]});
