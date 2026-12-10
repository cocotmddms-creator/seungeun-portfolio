const assetUrl = path => path;
const $ = (s, n = document) => n.querySelector(s);
const $$ = (s, n = document) => [...n.querySelectorAll(s)];
const hero = $('#hero');
const heroPause = $('#hero-pause');
heroPause.addEventListener('click', () => hero.paused ? hero.play().catch(()=>{}) : hero.pause());
hero.addEventListener('play', () => heroPause.textContent = '일시정지');
hero.addEventListener('pause', () => heroPause.textContent = '재생');
if (matchMedia('(prefers-reduced-motion: reduce)').matches) hero.pause();

$$('.comparison').forEach(n => {
  $('input', n).addEventListener('input', e => n.style.setProperty('--split', `${e.target.value}%`));
});

const descriptions = {"cryptomatte": "Cryptomatte · 오브젝트 ID", "beauty": "Beauty · 원본 CG 렌더", "diffuse": "Diffuse · 표면의 기본 명암", "specular": "Specular · 반사 하이라이트", "transmission": "Transmission · 유리 투과", "transmission_direct": "Transmission direct · 투과 직접광", "direct": "Direct · 직접광", "indirect": "Indirect · 간접광", "ambientocclusion": "AO · 접촉부의 차폐"};
$$('.aov-gallery').forEach(g => {
  let request = 0;
  const cache = new Map();
  const decode = key => {
    if (!cache.has(key)) {
      const im = new Image(); im.src = assetUrl(`assets/scene-${g.dataset.scene}-${key}.webp`);
      cache.set(key, im.decode().then(() => im).catch(e => {cache.delete(key); throw e}));
    }
    return cache.get(key);
  };
  $$('[data-pass]', g).forEach(b => {
    b.addEventListener('pointerenter', () => decode(b.dataset.pass).catch(()=>{}), {once: true});
    b.addEventListener('click', async () => {
      const serial = ++request, key = b.dataset.pass;
      g.setAttribute('aria-busy', 'true');
      try {
        const im = await decode(key);
        if (serial !== request) return;
        const next = im.cloneNode();
        next.alt = `씬 ${g.dataset.scene} · ${b.textContent} 원본 패스`;
        $('.aov-stage img', g).replaceWith(next);
        const stage = $('.aov-stage', g);
        stage.dataset.inspect = im.src;
        stage.dataset.title = next.alt;
        $('.aov-copy', g).textContent = descriptions[key];
        $$('[data-pass]', g).forEach(t => t.setAttribute('aria-pressed', String(t === b)));
      } catch { $('.aov-copy', g).textContent = '이미지를 불러오지 못했습니다. 다시 선택해 주세요.'; }
      finally { if(serial === request) g.setAttribute('aria-busy', 'false'); }
    });
  });
});

const imageDialog = $('#image-dialog'), filmDialog = $('#film-dialog');
let resumeHero = false;
function openModal(d) {
  resumeHero = !hero.paused; hero.pause();
  document.body.classList.add('modal-open');
  d.showModal();
}
function onClose(d) {
  document.body.classList.remove('modal-open');
  if (resumeHero) hero.play().catch(()=>{});
  if(document.fullscreenElement === d) document.exitFullscreen().catch(()=>{});
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-inspect]');
  if (!b) return;
  $('#image-title').textContent = b.dataset.title;
  $('#lightbox').src = b.dataset.inspect;
  $('#lightbox').alt = b.dataset.title;
  imageDialog.classList.remove('zoomed');
  $('#zoom-toggle').textContent = '원본 크기';
  openModal(imageDialog);
});
$('#zoom-toggle').addEventListener('click', e => {
  const zoomed = imageDialog.classList.toggle('zoomed');
  e.currentTarget.textContent = zoomed ? '화면에 맞춤' : '원본 크기';
});
$$('[data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
imageDialog.addEventListener('close', () => onClose(imageDialog));

const film = $('#film'), choices = $('.video-choices', filmDialog);
const films = {
  cleanup: {title: '씬 1 · 클린업·그림자 복원', initial: 1, stages: [
    ['원본','assets/scene-1-original.mp4'], ['클린업·그림자 복원','assets/scene-1-clean.mp4']
  ]},
  scene1: {title:'씬 1 · 정면 구도', initial: 2, stages: [
    ['원본','assets/scene-1-original.mp4'], ['클린업','assets/scene-1-clean.mp4'], ['최종 합성','../../assets/media/clocks-final.mp4']
  ]},
  scene2: {title:'씬 2 · 줌 구도', initial: 1, stages: [
    ['원본','../../assets/media/clocks-second-original.mp4'], ['최종 합성','../../assets/media/clocks-second-final.mp4']
  ]}
};
let filmRequest = 0;
function setFilm(src, position = 0, playing = true) {
  const generation = ++filmRequest;
  film.pause();
  film.src = src;
  film.onloadedmetadata = () => {
    if(generation !== filmRequest) return;
    film.currentTime = Math.min(position, Math.max(0, film.duration - 1/24));
    if(playing) film.play().catch(()=>{});
  };
  film.load();
}
$$('[data-film]').forEach(b => b.addEventListener('click', () => {
  const data = films[b.dataset.film];
  $('#film-title').textContent = data.title;
  choices.replaceChildren();
  data.stages.forEach(([name, src], i) => {
    const choice = document.createElement('button');
    choice.type = 'button'; choice.textContent = name;
    choice.setAttribute('aria-pressed', String(i === data.initial));
    choice.addEventListener('click', () => {
      const position = film.currentTime || 0, playing = !film.paused;
      $$('button', choices).forEach(x => x.setAttribute('aria-pressed', String(x === choice)));
      setFilm(src, position, playing);
    });
    choices.append(choice);
  });
  openModal(filmDialog);
  // Request only from the user's click; dialog still fills viewport where unsupported.
  if (filmDialog.requestFullscreen && document.fullscreenEnabled) filmDialog.requestFullscreen().catch(()=>{});
  setFilm(data.stages[data.initial][1]);
}));
filmDialog.addEventListener('close', () => {
  ++filmRequest; film.pause(); film.onloadedmetadata = null;
  onClose(filmDialog);
});
