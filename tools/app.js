/* Tiny "video" player: slides + narration, no dependencies. */
(() => {
  const SLIDES = [
    {
      caption: '01 · Браузер — главное: скриншоты, ошибки консоли, драг и тапы.',
      text: 'Главное, что мне нужно — браузер в песочнице. Playwright с Chromium. Тогда я сам открываю игру, делаю скриншоты, ловлю ошибки консоли и шейдеров, прогоняю драг и тапы. Без этого такие баги, как сломанная камера, первым видишь ты.',
      src: './audio/01.mp3',
      fallback: 13000,
    },
    {
      caption: '02 · Blender: скульптура и GLB вместо процедурных мешей.',
      text: 'Второй — Blender в headless-режиме. Он даёт скульптурные модели, UV, скелет и экспорт в GLB. Сейчас модели процедурные: быстро правится, но это не скульптура.',
      src: './audio/02.mp3',
      fallback: 11000,
    },
    {
      caption: '03 · Сеть до ассетов: CDN или папка с текстурами в репозитории.',
      text: 'Третий — сеть до ассетов. Разреши CDN или просто положи лицензированные текстуры, шрифты, HDRI и модели в папку public/assets — git мне доступен, этого достаточно.',
      src: './audio/03.mp3',
      fallback: 10000,
    },
    {
      caption: '04 · Озвучка: ключ TTS или готовые файлы в public/vo.',
      text: 'Четвёртый — озвучка. Встроенный инструмент даёт десять клипов за шаг, а кампании нужны сотни. Нужен либо ключ TTS-сервиса в окружении, либо готовые файлы в public/vo.',
      src: './audio/04.mp3',
      fallback: 11000,
    },
    {
      caption: '05 · Материалы: сканы страниц webtoon в высоком разрешении.',
      text: 'Пятый — материалы. Сканы страниц webtoon в высоком разрешении: лицо крупно и полный рост. Тогда костюмы и причёски совпадают с оригиналом, а не угадываются.',
      src: './audio/05.mp3',
      fallback: 10500,
    },
    {
      caption: '06 · Профиль устройства: телефон, браузер, цель по FPS.',
      text: 'Шестой — профиль устройства. Модель телефона, браузер, целевой FPS и удобная чувствительность камеры. Это одна строка информации, но она убирает половину догадок.',
      src: './audio/06.mp3',
      fallback: 9500,
    },
  ];

  const slides = Array.from(document.querySelectorAll('.slide'));
  const stage = document.querySelector('.stage');
  const playBtn = document.getElementById('play');
  const muteBtn = document.getElementById('mute');
  const fill = document.getElementById('fill');
  const timeEl = document.getElementById('time');
  const captions = document.getElementById('captions');
  const dots = document.getElementById('dots');
  const scriptList = document.getElementById('scriptList');

  const audio = new Audio();
  audio.preload = 'auto';
  let index = 0;
  let playing = false;
  let muted = false;
  let raf = 0;
  let timer = 0;

  // fill the "transcript" and the dots
  SLIDES.forEach((s, i) => {
    const li = document.createElement('li');
    li.textContent = s.text;
    scriptList.appendChild(li);
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Слайд ${i + 1}`);
    b.addEventListener('click', () => { stop(); go(i); play(); });
    dots.appendChild(b);
  });
  const dotEls = Array.from(dots.children);

  function go(i) {
    index = (i + SLIDES.length) % SLIDES.length;
    slides.forEach((el, k) => el.classList.toggle('on', k === index));
    dotEls.forEach((el, k) => el.classList.toggle('on', k === index));
    captions.textContent = SLIDES[index].caption;
    fill.style.width = '0%';
    timeEl.textContent = '0:00';
    audio.src = SLIDES[index].src;
    audio.currentTime = 0;
    audio.muted = muted;
  }

  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  function tickProgress() {
    if (!playing) return;
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : SLIDES[index].fallback / 1000;
    const cur = Math.min(dur, audio.currentTime || 0);
    fill.style.width = `${(cur / dur) * 100}%`;
    timeEl.textContent = fmt(cur);
    raf = requestAnimationFrame(tickProgress);
  }

  function play() {
    playing = true;
    playBtn.textContent = '❚❚ Пауза';
    audio.play().catch(() => {
      // autoplay blocked or file missing: fall back to a timed slideshow
      clearTimeout(timer);
      timer = window.setTimeout(() => next(), SLIDES[index].fallback);
    });
    cancelAnimationFrame(raf);
    tickProgress();
  }

  function pause() {
    playing = false;
    playBtn.textContent = '▶ Играть';
    audio.pause();
    clearTimeout(timer);
    cancelAnimationFrame(raf);
  }

  function stop() { pause(); }

  function next() {
    if (index === SLIDES.length - 1) { pause(); return; }
    go(index + 1);
    play();
  }

  audio.addEventListener('ended', () => {
    if (!playing) return;
    if (index === SLIDES.length - 1) { pause(); fill.style.width = '100%'; return; }
    next();
  });
  audio.addEventListener('error', () => {
    if (!playing) return;
    clearTimeout(timer);
    timer = window.setTimeout(() => next(), SLIDES[index].fallback);
  });

  playBtn.addEventListener('click', () => (playing ? pause() : play()));
  muteBtn.addEventListener('click', () => {
    muted = !muted;
    audio.muted = muted;
    muteBtn.textContent = muted ? '🔇' : '🔊';
  });
  stage.addEventListener('click', (e) => {
    if (e.target.closest('.controls')) return;
    playing ? pause() : play();
  });

  document.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement) return;
    if (e.code === 'Space') { e.preventDefault(); playing ? pause() : play(); }
    if (e.code === 'ArrowRight') { stop(); go(index + 1); play(); }
    if (e.code === 'ArrowLeft') { stop(); go(index - 1); play(); }
  });

  // deep-link to a slide: #video (start) or #video-3
  const m = location.hash.match(/^#video-(\d+)$/);
  go(m ? Number(m[1]) - 1 : 0);

  // ── copy buttons ───────────────────────────────────────
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = 'Скопировано';
  document.body.appendChild(toast);
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.card');
      const pre = card && card.querySelector('pre code');
      if (!pre) return;
      const text = pre.textContent || '';
      const done = () => {
        toast.classList.add('on');
        setTimeout(() => toast.classList.remove('on'), 1400);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(done);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch { /* ignore */ }
        ta.remove();
        done();
      }
    });
  });

  // ── checklist persistence ──────────────────────────────
  const KEY = 'rebound-tools-checklist';
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { saved = {}; }
  document.querySelectorAll('.checklist input[data-k]').forEach((box) => {
    const k = box.getAttribute('data-k');
    box.checked = Boolean(saved[k]);
    box.addEventListener('change', () => {
      saved[k] = box.checked;
      try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch { /* ignore */ }
    });
  });
})();
