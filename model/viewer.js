import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const copy={
 ko:{fallback:'이 브라우저에서는 3D를 표시할 수 없어 모델 이미지를 보여드립니다.',fallbackHelp:'모델 이미지를 보고 있습니다',title:'시계 모델',model:'모델 선택',material:'재질',shape:'형태',wireframe:'와이어프레임',reset:'시점 초기화',expand:'크게 보기',exit:'돌아가기',help:'드래그하여 회전 · 휠 또는 핀치로 확대',note:'실시간 3D 미리보기',loading:'시계 모델을 불러오는 중',error:'3D 모델을 불러오지 못했습니다. 다시 선택해 주세요.'},
 ja:{fallback:'このブラウザーでは3Dを表示できないため、モデル画像を表示しています。',fallbackHelp:'モデル画像を表示中',title:'時計モデル',model:'モデルを選択',material:'マテリアル',shape:'形状',wireframe:'ワイヤーフレーム',reset:'視点をリセット',expand:'全画面表示',exit:'戻る',help:'ドラッグで回転・ホイールまたはピンチで拡大',note:'リアルタイム3Dプレビュー',loading:'時計モデルを読み込み中',error:'モデルを読み込めませんでした。もう一度選んでください。'},
 en:{fallback:'3D is unavailable in this browser. Showing a model image instead.',fallbackHelp:'Viewing a model image',title:'Clock models',model:'Select model',material:'Material',shape:'Shape',wireframe:'Wireframe',reset:'Reset view',expand:'Expand',exit:'Return',help:'Drag to rotate · Scroll or pinch to zoom',note:'Real-time 3D preview',loading:'Loading clock model',error:'The model could not load. Please select it again.'}
};
const isEnvironment=new URLSearchParams(location.search).get('scene')==='environment';
const assetBase=isEnvironment?'../assets/environment-3d/':'../assets/clocks-3d/';
if(isEnvironment){
 for(const [lang,title,loading] of [['ko','3D 환경','3D 환경을 불러오는 중'],['ja','3D空間','3D空間を読み込み中'],['en','3D environment','Loading 3D environment']]){
  copy[lang].title=title;copy[lang].loading=loading;
 }
 for(const lang of ['ko','ja','en'])copy[lang].fallbackHelp='';
 copy.ko.fallback='이 브라우저에서는 3D 미리보기를 사용할 수 없습니다.';
 copy.ja.fallback='このブラウザーでは3Dプレビューを表示できません。';
 copy.en.fallback='3D preview is unavailable in this browser.';
 document.querySelector('#model-select').hidden=true;
 document.querySelector('[data-mode=material]').hidden=true;
}
let language=new URLSearchParams(location.search).get('lang')||'ko';if(!copy[language])language='ko';
const host=document.querySelector('#viewer'),canvas=document.querySelector('#clock-canvas'),status=document.querySelector('#viewer-status'),select=document.querySelector('#model-select');
let renderer,scene,camera,controls,environment,model,polygonWire,manifest=[],active=null,request=0,visible=true,disposed=false,mode='material';
let webglUnavailable=false;
const poster=document.querySelector('#model-poster');
const originals=new Map(),clay=new THREE.MeshStandardMaterial({color:0x9b9c9d,roughness:.65,metalness:0,side:THREE.DoubleSide}),wire=new THREE.LineBasicMaterial({color:0xc8cdcd});
function text(){return copy[language];}
function updateText(){
 document.documentElement.lang=language;host.setAttribute('aria-label',text().title);document.title=text().title+' · Seungeun Kim';
 document.querySelectorAll('[data-text]').forEach(e=>e.textContent=text()[e.dataset.text]);
 select.setAttribute('aria-label',text().model);canvas.setAttribute('aria-label',text().title+'. '+text().help);
 document.querySelector('#expand').textContent=document.fullscreenElement?text().exit:text().expand;
 if(host.dataset.state==='loading')status.textContent=text().loading;
 if(host.dataset.state==='error')status.textContent=text().error;
 if(webglUnavailable){status.textContent=text().fallback;document.querySelector('[data-text=help]').textContent=text().fallbackHelp;}
}
function updateCamera(){canvas.dataset.camera=[...camera.position.toArray(),...controls.target.toArray()].map(n=>n.toFixed(4)).join(',');}
function resize(){if(!renderer)return;camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight,false);}
function animate(){if(disposed)return;if(visible&&!document.hidden){controls.update();renderer.render(scene,camera);}requestAnimationFrame(animate);}
function disposeTree(root){
 const mats=new Set(),textures=new Set();root.traverse(o=>{if(!o.isMesh&&!o.isLine)return;o.geometry.dispose();const values=originals.get(o)||o.material;for(const m of Array.isArray(values)?values:[values])if(m&&m!==clay&&m!==wire)mats.add(m);originals.delete(o);});
 mats.forEach(m=>{Object.values(m).forEach(v=>{if(v?.isTexture)textures.add(v);});m.dispose();});textures.forEach(t=>t.dispose());
}
function setMode(next){
 if(!active?.textured&&next==='material')next='shape';mode=next;
 originals.forEach((mat,mesh)=>{mesh.visible=mode!=='wireframe';mesh.material=mode==='shape'?clay:mat;});
 if(polygonWire)polygonWire.visible=mode==='wireframe';
 document.querySelectorAll('[data-mode]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.mode===mode));b.disabled=host.dataset.state!=='ready'||(b.dataset.mode==='material'&&!active?.textured);});
 canvas.dataset.mode=mode;
}
async function loadModel(entry){
 const serial=++request;active=entry;host.dataset.model=entry.id;
 if(webglUnavailable){host.dataset.state='unsupported';if(entry.preview){poster.src=assetBase+entry.preview;poster.hidden=false;}else poster.hidden=true;status.hidden=false;updateText();return;}
 poster.hidden=true;host.dataset.state='loading';status.hidden=false;status.textContent=text().loading;
 document.querySelectorAll('[data-mode],#reset').forEach(b=>b.disabled=true);
 try{
  const [gltf,wireGltf]=await Promise.all([
   new GLTFLoader().loadAsync(assetBase+entry.file),
   new GLTFLoader().loadAsync(assetBase+entry.wireframe)
  ]);
  if(serial!==request){disposeTree(gltf.scene);disposeTree(wireGltf.scene);return;}
  if(model){scene.remove(model);disposeTree(model);}
  model=gltf.scene;
  let box=new THREE.Box3().setFromObject(model),size=box.getSize(new THREE.Vector3());
  if(!isEnvironment){model.scale.multiplyScalar(2.7/Math.max(size.x,size.y,size.z));box.setFromObject(model);model.position.sub(box.getCenter(new THREE.Vector3()));}
  model.traverse(o=>{if(o.isMesh)originals.set(o,o.material);});
  polygonWire=wireGltf.scene;
  polygonWire.traverse(o=>{if(o.isLine){o.material.dispose();o.material=wire;}});
  polygonWire.visible=false;model.add(polygonWire);scene.add(model);
  canvas.dataset.wireframeTopology='source-polygons';
  const sphere=new THREE.Box3().setFromObject(model).getBoundingSphere(new THREE.Sphere());
  const distance=sphere.radius/Math.sin(THREE.MathUtils.degToRad(camera.fov/2))*1.15;
  if(isEnvironment){
   model.updateMatrixWorld(true);
   const originalCamera=gltf.cameras.find(c=>c.name===entry.cameraName);
   if(!originalCamera)throw new Error('The saved environment camera is missing');
   originalCamera.getWorldPosition(camera.position);
   originalCamera.getWorldQuaternion(camera.quaternion);
   camera.up.set(0,1,0).applyQuaternion(camera.quaternion).normalize();
   camera.fov=originalCamera.fov;camera.near=originalCamera.near;camera.far=originalCamera.far;
   const direction=originalCamera.getWorldDirection(new THREE.Vector3());
   const targetDistance=Math.max(sphere.radius*.1,new THREE.Vector3().subVectors(sphere.center,camera.position).dot(direction));
   controls.target.copy(camera.position).addScaledVector(direction,targetDistance);
   controls.minDistance=sphere.radius*.015;controls.maxDistance=sphere.radius*8;
   camera.updateProjectionMatrix();
   canvas.dataset.sourceCamera=entry.cameraName;
  }else{
   camera.position.set(distance*.12,distance*.06,distance);controls.target.set(0,0,0);controls.minDistance=sphere.radius*.5;controls.maxDistance=distance*4;
  }
  controls.update();controls.saveState();updateCamera();
  active=entry;host.dataset.state='ready';host.dataset.model=entry.id;canvas.dataset.meshes=String(originals.size);status.hidden=true;document.querySelector('#reset').disabled=false;
  setMode(entry.textured?'material':'shape');
 }catch(error){if(serial!==request)return;console.error('Clock model:',error);host.dataset.state='error';status.textContent=text().error;status.hidden=false;}
}
try{
 renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=isEnvironment?1.05:.85;
 scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(35,1,.01,100);controls=new OrbitControls(camera,canvas);controls.enableDamping=true;controls.dampingFactor=.08;controls.addEventListener('change',updateCamera);
 const pmrem=new THREE.PMREMGenerator(renderer),room=new RoomEnvironment();environment=pmrem.fromScene(room,.04).texture;scene.environment=environment;scene.environmentIntensity=isEnvironment?.85:.5;room.dispose();pmrem.dispose();
 scene.add(new THREE.HemisphereLight(0xf5f5ef,0x2d3032,isEnvironment?1.15:.55));const key=new THREE.DirectionalLight(0xfff4e6,isEnvironment?2.2:1.1);key.position.set(-3,4,5);scene.add(key);const fill=new THREE.DirectionalLight(0xd5e4ff,isEnvironment?1.1:.5);fill.position.set(4,1,-2);scene.add(fill);
 new ResizeObserver(resize).observe(host);new IntersectionObserver(e=>visible=e[0].isIntersecting).observe(host);resize();animate();
}catch(error){webglUnavailable=true;host.dataset.state='unsupported';document.querySelectorAll('[data-mode],#reset').forEach(b=>b.disabled=true);status.hidden=false;console.error('Clock viewer:',error);}
try{
 const response=await fetch(assetBase+'manifest.json',{cache:'no-cache'});if(!response.ok)throw new Error('Model list unavailable');manifest=await response.json();
 select.replaceChildren(...manifest.map(entry=>{const o=document.createElement('option');o.value=entry.id;o.textContent='Clock '+entry.id;return o;}));select.disabled=false;
 select.addEventListener('change',()=>loadModel(manifest.find(e=>e.id===select.value)));
 document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
 document.querySelector('#reset').addEventListener('click',()=>{controls.reset();updateCamera();});
 document.querySelector('#expand').addEventListener('click',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await host.requestFullscreen();}catch{}});
 document.addEventListener('fullscreenchange',updateText);
 const requested=new URLSearchParams(location.search).get('model');await loadModel(manifest.find(e=>e.id===requested)||manifest[0]);
}catch(error){host.dataset.state='error';status.textContent=text().error;status.hidden=false;console.error('Clock model list:',error);}

updateText();
window.addEventListener('message',event=>{if(event.origin!==location.origin||event.data?.type!=='portfolio-language'||!copy[event.data.language])return;language=event.data.language;updateText();});
window.parent.postMessage({type:'portfolio-viewer-ready'},location.origin);
window.addEventListener('pagehide',()=>{disposed=true;++request;if(model)disposeTree(model);originals.clear();controls?.dispose();environment?.dispose();clay.dispose();wire.dispose();renderer?.dispose();},{once:true});
