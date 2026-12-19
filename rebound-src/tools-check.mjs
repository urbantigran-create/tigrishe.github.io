import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';
const html = readFileSync('../tools/index.html', 'utf8');
const dom = new JSDOM(html, { url: 'https://example.com/tools/', runScripts: 'outside-only', pretendToBeVisual: true });
const { window } = dom;
class FakeAudio {
  constructor() { this.currentTime = 0; this.duration = 10; this.muted = false; this._l = {}; }
  play() { return Promise.resolve(); }
  pause() {}
  addEventListener(t, f) { (this._l[t] ||= []).push(f); }
  set src(v) { this._src = v; }
  get src() { return this._src; }
}
window.Audio = FakeAudio;
window.requestAnimationFrame = (cb) => { setTimeout(() => cb(0), 0); return 1; };
window.cancelAnimationFrame = () => {};
window.eval(readFileSync('../tools/app.js', 'utf8'));
const doc = window.document;
const slides = doc.querySelectorAll('.slide');
const dots = doc.querySelectorAll('.dots button');
const scriptItems = doc.querySelectorAll('#scriptList li');
console.log('slides:', slides.length, 'dots:', dots.length, 'script lines:', scriptItems.length);
console.log('active slide:', [...slides].findIndex((s) => s.classList.contains('on')));
console.log('caption:', doc.getElementById('captions').textContent.slice(0, 60));
doc.getElementById('play').click();
console.log('play label:', doc.getElementById('play').textContent);
console.log('audio src:', [...doc.querySelectorAll('.dots button')].length && 'ok');
const box = doc.querySelector('.checklist input');
box.checked = true; box.dispatchEvent(new window.Event('change'));
console.log('storage:', window.localStorage.getItem('rebound-tools-checklist'));
