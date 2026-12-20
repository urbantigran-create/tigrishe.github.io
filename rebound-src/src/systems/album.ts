/**
 * Альбом: один PNG-лист из всех снимков игры.
 *
 * Зачем не «сохранить каждую картинку»: игрок делает 12 кадров за прохождение,
 * и скачивать их по одному — это двенадцать диалогов браузера и папка с
 * безымянными файлами. Один лист с подписями читается как страница альбома:
 * видно и сами кадры, и то, что о них думает игра.
 *
 * Раскладка вынесена в чистую функцию (`albumLayout`), чтобы её можно было
 * проверить без браузера: счёт размеров — единственное место, где легко
 * ошибиться на единицу и получить обрезанный край.
 */
import type { LString } from '../core/i18n';

export interface AlbumImage {
  url: string;
  subject: string;
  score: number;
}

export interface AlbumOptions {
  /** Ширина одной ячейки в пикселях. */
  cell?: number;
  /** Колонок в сетке. */
  cols?: number;
  gap?: number;
  pad?: number;
  /** Подпись под листом. */
  caption?: string;
}

export interface AlbumCell {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Высота подписи под кадром. */
  label: number;
}

export interface AlbumLayout {
  width: number;
  height: number;
  cols: number;
  rows: number;
  cells: AlbumCell[];
  captionHeight: number;
  pad: number;
}

/**
 * Сетка листа. Фотографии в игре сняты в 16:9, подпись — 34 px под кадром,
 * сверху и по краям — поля `pad`.
 */
export function albumLayout(count: number, opts: AlbumOptions = {}): AlbumLayout {
  const cell = Math.max(120, Math.round(opts.cell ?? 340));
  const cols = Math.max(1, Math.min(count || 1, Math.round(opts.cols ?? 3)));
  const gap = Math.max(0, Math.round(opts.gap ?? 18));
  const pad = Math.max(0, Math.round(opts.pad ?? 24));
  const label = 34;
  const rows = Math.max(1, Math.ceil(Math.max(1, count) / cols));
  const cellH = Math.round((cell * 9) / 16) + label;
  const captionHeight = opts.caption ? 52 : 0;
  const width = pad * 2 + cols * cell + (cols - 1) * gap;
  const height = pad * 2 + captionHeight + rows * cellH + (rows - 1) * gap;
  const cells: AlbumCell[] = [];
  for (let i = 0; i < count; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    cells.push({
      x: pad + c * (cell + gap),
      y: pad + captionHeight + r * (cellH + gap),
      w: cell,
      h: cellH,
      label,
    });
  }
  return { width, height, cols, rows, cells, captionHeight, pad };
}

/** Минимальный холст, которого хватает альбому: и браузерный, и node-canvas. */
export interface AlbumCanvas {
  width: number;
  height: number;
  getContext(kind: '2d'): AlbumCtx | null;
}

export interface AlbumCtx {
  fillStyle: string | CanvasGradient;
  font: string;
  textAlign: string;
  textBaseline: string;
  fillRect(x: number, y: number, w: number, h: number): void;
  drawImage(img: unknown, x: number, y: number, w: number, h: number): void;
  fillText(text: string, x: number, y: number): void;
  measureText?(text: string): { width: number };
}

export interface AlbumDeps {
  create?: (w: number, h: number) => AlbumCanvas;
  /** Загрузчик картинок: в браузере — HTMLImageElement, в пробе — node-canvas. */
  load?: (url: string) => Promise<unknown>;
}

const BG = '#0b1018';
const CARD = '#131b26';
const INK = '#e7eef8';
const DIM = '#8fa3bb';
const ACCENT = '#ff8fb3';

/**
 * Собирает лист. Возвращает холст (в браузере — `HTMLCanvasElement`) или null,
 * если рисовать нечего. Ошибки отдельных кадров не валят лист: битая картинка
 * остаётся подписанной плашкой, иначе один сломанный dataURL стирает альбом.
 */
export async function composeAlbum(
  photos: AlbumImage[],
  opts: AlbumOptions & AlbumDeps = {},
): Promise<AlbumCanvas | null> {
  if (!photos.length) return null;
  const layout = albumLayout(photos.length, opts);
  const create = opts.create ?? defaultCreate();
  if (!create) return null;
  const canvas = create(layout.width, layout.height);
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const load = opts.load ?? defaultLoad();

  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, layout.width, layout.height);

  if (opts.caption) {
    ctx.fillStyle = INK;
    ctx.font = '600 24px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(opts.caption, layout.pad, 24);
  }

  for (let i = 0; i < photos.length; i++) {
    const p = photos[i];
    const cell = layout.cells[i];
    const imgH = cell.h - cell.label;
    ctx.fillStyle = CARD;
    ctx.fillRect(cell.x, cell.y, cell.w, cell.h);
    let drawn = false;
    if (load) {
      try {
        const img = await load(p.url);
        if (img) {
          ctx.drawImage(img, cell.x, cell.y, cell.w, imgH);
          drawn = true;
        }
      } catch { /* кадр остаётся пустым */ }
    }
    if (!drawn) {
      ctx.fillStyle = '#1c2836';
      ctx.fillRect(cell.x, cell.y, cell.w, imgH);
    }
    ctx.fillStyle = INK;
    ctx.font = '500 15px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    const label = fit(p.subject, cell.w - 74, ctx);
    ctx.fillText(label, cell.x + 14, cell.y + imgH + cell.label / 2);
    ctx.fillStyle = p.score >= 85 ? ACCENT : DIM;
    ctx.textAlign = 'right';
    ctx.fillText(`${p.score}`, cell.x + cell.w - 14, cell.y + imgH + cell.label / 2);
  }
  return canvas;
}

/** Подпись листа на текущем языке. */
export function albumCaption(photos: number, title: LString): string {
  return `${title.ru} · ${photos}`;
}

/** Обрезка подписи по ширине: длинное имя субъекта не должно лезть в оценку. */
export function fit(text: string, width: number, ctx: AlbumCtx): string {
  if (!ctx.measureText) return text;
  if (ctx.measureText(text).width <= width) return text;
  let cut = text;
  while (cut.length > 1 && ctx.measureText(`${cut}…`).width > width) cut = cut.slice(0, -1);
  return `${cut}…`;
}

function defaultCreate(): ((w: number, h: number) => AlbumCanvas) | null {
  if (typeof document === 'undefined') return null;
  return (w, h) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c as unknown as AlbumCanvas;
  };
}

function defaultLoad(): ((url: string) => Promise<unknown>) | null {
  if (typeof Image === 'undefined') return null;
  return (url) => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

/** Скачивание листа в браузере. Возвращает false, если браузер не дал файл. */
export async function downloadAlbum(photos: AlbumImage[], opts: AlbumOptions & AlbumDeps = {}): Promise<boolean> {
  const canvas = await composeAlbum(photos, opts) as (AlbumCanvas & {
    toBlob?(cb: (b: Blob | null) => void, type?: string, q?: number): void;
    toDataURL?(type?: string): string;
  }) | null;
  if (!canvas || typeof document === 'undefined') return false;
  const save = (href: string, revoke: boolean) => {
    const a = document.createElement('a');
    a.href = href;
    a.download = `rebound-album-${new Date().toISOString().slice(0, 10)}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    if (revoke && href.startsWith('blob:')) setTimeout(() => URL.revokeObjectURL(href), 4000);
  };
  if (canvas.toBlob) {
    await new Promise<void>((resolve) => {
      canvas.toBlob!((blob) => {
        if (blob) save(URL.createObjectURL(blob), true);
        resolve();
      }, 'image/png');
    });
    return true;
  }
  if (canvas.toDataURL) {
    save(canvas.toDataURL('image/png'), false);
    return true;
  }
  return false;
}
