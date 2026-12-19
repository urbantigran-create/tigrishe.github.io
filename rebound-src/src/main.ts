import { Game } from './game';
import { t, getLang } from './core/i18n';
import { BUILD_ID } from './core/build';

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
  if (!boot) {
    showError(message);
    return;
  }
  boot.innerHTML = `<div class="boot-inner"><div class="boot-logo"><span class="b1">REBOUND</span><span class="b2">of the heart</span></div>
    <div class="boot-status" style="margin-top:18px;font-size:13px;line-height:1.6;color:#ffb3c8">${message}</div></div>`;
}

/** Loud, copy-pasteable error panel — a frozen game is worse than a visible error. */
let errorShown = false;
function showError(input: unknown) {
  const text = input instanceof Error ? `${input.message}\n${input.stack ?? ''}` : String(input);
  console.error('[rebound]', text);
  if (errorShown) return;
  errorShown = true;
  const panel = document.createElement('div');
  panel.id = 'crash-panel';
  panel.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483600;' +
    'max-height:42vh;overflow:auto;padding:14px 16px;border-radius:14px;background:rgba(18,6,12,.94);' +
    'border:1px solid rgba(255,120,150,.45);color:#ffd6e0;font:12px/1.5 ui-monospace,SFMono-Regular,monospace;' +
    'box-shadow:0 18px 50px rgba(0,0,0,.6)';
  const title = document.createElement('div');
  title.textContent = '⚠ ' + t('ui.crash_title');
  title.style.cssText = 'font:700 13px/1.4 system-ui,sans-serif;color:#ff9ab5;margin-bottom:6px';
  const body = document.createElement('pre');
  body.textContent = text.slice(0, 1200);
  body.style.cssText = 'margin:0;white-space:pre-wrap;word-break:break-word';
  const actions = document.createElement('div');
  actions.style.cssText = 'display:flex;gap:8px;margin-top:10px';
  const reload = document.createElement('button');
  reload.textContent = t('ui.crash_reload');
  reload.style.cssText = 'padding:7px 12px;border-radius:9px;border:0;background:#ff7c9c;color:#26070f;font:700 12px system-ui;cursor:pointer';
  reload.onclick = () => location.reload();
  const close = document.createElement('button');
  close.textContent = t('ui.cancel');
  close.style.cssText = 'padding:7px 12px;border-radius:9px;border:1px solid rgba(255,255,255,.25);background:transparent;color:#ffd6e0;font:600 12px system-ui;cursor:pointer';
  close.onclick = () => { panel.remove(); errorShown = false; };
  actions.append(reload, close);
  panel.append(title, body, actions);
  document.body.appendChild(panel);
}
(window as unknown as { __showGameError: (e: unknown) => void }).__showGameError = showError;
window.addEventListener('error', (e) => showError(e.error ?? e.message));
window.addEventListener('unhandledrejection', (e) => showError(e.reason));

function guardGestures() {
  document.addEventListener('gesturestart', (e) => e.preventDefault());
  document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
  document.addEventListener('contextmenu', (e) => {
    const target = e.target as HTMLElement;
    if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') e.preventDefault();
  });
  // keep the keyboard focused on the game even inside an iframe
  const focus = () => window.focus();
  window.addEventListener('pointerdown', focus);
  window.addEventListener('keydown', focus);
}

/**
 * A previous build may have left an old service worker + caches behind, which
 * would keep serving the old game. Detect a build change and purge once.
 */
async function healStaleBuild() {
  try {
    const key = 'rebound.build';
    const prev = localStorage.getItem(key);
    localStorage.setItem(key, BUILD_ID);
    if (!prev || prev === BUILD_ID) return;
    if (sessionStorage.getItem('rebound.healed') === BUILD_ID) return;
    sessionStorage.setItem('rebound.healed', BUILD_ID);
    const regs = (await navigator.serviceWorker?.getRegistrations?.()) ?? [];
    await Promise.all(regs.map((r) => r.unregister()));
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
    console.info('[rebound] build changed, reloading without stale caches');
    location.reload();
  } catch {
    /* private mode etc. — not fatal */
  }
}

async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
  try {
    const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
    reg.addEventListener('updatefound', () => {
      const next = reg.installing;
      next?.addEventListener('statechange', () => {
        if (next.state === 'activated' && navigator.serviceWorker.controller) {
          console.info('[rebound] new build available — reload to play it');
        }
      });
    });
  } catch {
    /* offline mode is optional */
  }
}

async function start() {
  guardGestures();
  await healStaleBuild();
  void registerServiceWorker();
  if (!webgl2Available()) {
    fail(t('ui.error_webgl'));
    return;
  }
  try {
    const game = new Game();
    (window as unknown as { __game: Game }).__game = game;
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
    showError(err);
    fail('Не удалось запустить игру. Обнови страницу. / Failed to start. Please reload.');
  }
}

void start();
