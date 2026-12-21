#!/usr/bin/env node
/**
 * Забрать свежую Unity-сборку из GitHub Actions в песочницу и снять кадр.
 *
 *   node scripts/unity-pull.mjs                # скачать последний rebound-webgl
 *   node scripts/unity-pull.mjs --list         # что вообще есть в артефактах
 *   node scripts/unity-pull.mjs --shot         # скачать, поднять сервер, снять кадр
 *
 * Зачем: Unity живёт на раннере GitHub (в песочнице её нет), но артефакт
 * скачивается через api.github.com — а это единственный внешний хост, кроме
 * npm/pypi, который агенту доступен. Поэтому цикл «правка → сборка → кадр»
 * замыкается без Unity на машине агента.
 *
 * Раскладка: preview/unity/webgl/** (каталог в .gitignore — это сборка,
 * а не исходники), кадр — preview/unity/webgl-shot.png.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const OWNER_REPO = process.env.GH_REPO || 'urbantigran-create/tigrishe.github.io';
const ARTIFACT = process.env.UNITY_ARTIFACT || 'rebound-webgl';
const OUT = resolve('preview/unity/webgl');
const SHOT = resolve('preview/unity/webgl-shot.png');
const PORT = Number(process.env.UNITY_PORT || 5191);

const argv = process.argv.slice(2);
const has = (flag) => argv.includes(flag);

const gh = (args, opts = {}) =>
  execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024, ...opts });

function listArtifacts() {
  const json = gh(['api', `repos/${OWNER_REPO}/actions/artifacts?per_page=50`]);
  const { artifacts = [] } = JSON.parse(json);
  return artifacts.filter((a) => !a.expired);
}

function download(artifact) {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  const zip = resolve('preview/unity/.artifact.zip');
  mkdirSync(resolve('preview/unity'), { recursive: true });

  // archive_download_url — отдельный редирект на codeload; gh api отдаёт байты
  // в stdout, дальше обычный unzip.
  const bytes = spawnSync(
    'gh',
    ['api', '-H', 'Accept: application/vnd.github+json', artifact.archive_download_url],
    { maxBuffer: 512 * 1024 * 1024 },
  );
  if (bytes.status !== 0) {
    throw new Error(`gh api artifact: ${bytes.stderr?.toString().slice(0, 400)}`);
  }
  writeFileSync(zip, bytes.stdout);

  const unzip = spawnSync('unzip', ['-q', '-o', zip, '-d', OUT], { encoding: 'utf8' });
  if (unzip.status !== 0) throw new Error(`unzip: ${unzip.stderr?.slice(0, 400)}`);
  rmSync(zip, { force: true });

  const index = resolve(OUT, 'index.html');
  if (!existsSync(index)) {
    throw new Error(`в артефакте нет index.html — распаковалось в ${OUT}`);
  }
  return index;
}

function serveAndShoot() {
  // сервер на 0.0.0.0: превью в браузере пользователя ходит через прокси
  // платформы, localhost из его браузера недоступен.
  const server = spawnSync('python3', ['-m', 'http.server', String(PORT), '--bind', '0.0.0.0', '--directory', OUT], {
    detached: true,
    stdio: 'ignore',
  });
  if (server.status !== 0) throw new Error('не поднялся http.server');

  const shot = spawnSync(
    'node',
    ['scripts/unity-shot.mjs', `--url`, `http://127.0.0.1:${PORT}/`, `--out`, SHOT],
    { stdio: 'inherit' },
  );
  return shot.status === 0;
}

const artifacts = listArtifacts();
if (has('--list')) {
  if (!artifacts.length) console.log('артефактов нет — CI ещё не собирал (нет лицензии в секретах?)');
  for (const a of artifacts) {
    console.log(`${a.name}\t${(a.size_in_bytes / 1048576).toFixed(1)} MB\t${a.created_at}\t${a.workflow_run?.head_branch ?? ''}`);
  }
  process.exit(0);
}

const pick = artifacts
  .filter((a) => a.name === ARTIFACT)
  .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))[0];

if (!pick) {
  console.error(`Артефакта «${ARTIFACT}» нет.`);
  console.error('Причины по частоте: нет секретов UNITY_LICENSE/UNITY_EMAIL, упала сборка,');
  console.error('либо прогон ещё идёт. Проверить: gh run list --workflow=unity.yml');
  process.exit(1);
}

console.log(`артефакт: ${pick.name} от ${pick.created_at} (${(pick.size_in_bytes / 1048576).toFixed(1)} MB)`);
const index = download(pick);
console.log(`распаковано: ${index}`);

if (has('--shot')) {
  console.log(serveAndShoot() ? `кадр: ${SHOT}` : 'кадр не снялся');
}
