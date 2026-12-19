import { Game } from './game';
import { t, getLang } from './core/i18n';

function webgl2Available() {
  try {
    const c = document.createElement('canvas');
    return Boolean(c.getContext('webgl2'));
  } catch {
    return false;
  }
}

function fail(message: string) {
  const boot = document.getElementById('boot');
  if (!boot) return;
  boot.innerHTML = `<div class="boot-inner"><div class="boot-logo"><span class="b1">REBOUND</span><span class="b2">of the heart</span></div>
    <div class="boot-status" style="margin-top:18px;font-size:13px;line-height:1.6;color:#ffb3c8">${message}</div></div>`;
}

function guardGestures() {
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('contextmenu', (e) => {
    const target = e.target as HTMLElement;
    if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') e.preventDefault();
  });
}

async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
  try {
    await navigator.serviceWorker.register('./sw.js', { scope: './' });
  } catch {
    /* offline mode is optional */
  }
}

async function start() {
  guardGestures();
  void registerServiceWorker();
  if (!webgl2Available()) {
    fail(t('ui.error_webgl'));
    return;
  }
  try {
    const game = new Game();
    (window as unknown as { __game: Game }).__game = game;
    // WebAudio needs a user gesture on many browsers
    const unlock = () => {
      void game.audio.init();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    await game.boot();
    document.documentElement.lang = getLang();
  } catch (err) {
    console.error(err);
    fail('Не удалось запустить игру. Обнови страницу. / Failed to start. Please reload.');
  }
}

void start();
