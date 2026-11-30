#!/usr/bin/env tsx
/**
 * Uploads `dist/` to a Bunny Storage zone. Hashed build assets go first and
 * pages last, so a new page never references an asset that is not there yet.
 * Old files are kept: cached pages may still point at previous asset hashes.
 * Files whose SHA-256 matches the stored checksum are skipped, so a deploy
 * only sends what changed. The keys that changed go to
 * `dist-edge/storage-changes.json` for `scripts/purge-cdn.ts`.
 *
 * Env: BUNNY_STORAGE_ZONE, BUNNY_STORAGE_PASSWORD,
 *      BUNNY_STORAGE_HOST (default storage.bunnycdn.com, i.e. Frankfurt)
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

import { readEnv, requireEnv } from '../lib/env';

const DIST = 'dist';
const CONCURRENCY = 8;

const { BUNNY_STORAGE_ZONE: zone, BUNNY_STORAGE_PASSWORD: password } =
  requireEnv('BUNNY_STORAGE_ZONE', 'BUNNY_STORAGE_PASSWORD');
const host = readEnv('BUNNY_STORAGE_HOST', 'storage.bunnycdn.com');

const listFiles = (dir: string): string[] =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));

/** Assets before pages, so pages only go live once their assets are there. */
const rank = (path: string) => (/\.(html|md|xml|txt)$/.test(path) ? 1 : 0);

const keyOf = (file: string) => relative(DIST, file).split('\\').join('/');
const urlOf = (key: string) =>
  `https://${host}/${zone}/${key.split('/').map(encodeURIComponent).join('/')}`;

const sha256 = (file: string) =>
  createHash('sha256').update(readFileSync(file)).digest('hex').toUpperCase();

/** Stored checksums in one directory, by key; empty if it does not exist. */
async function listStored(dir: string): Promise<Map<string, string>> {
  const response = await fetch(urlOf(dir ? `${dir}/` : ''), {
    headers: { AccessKey: password, Accept: 'application/json' },
  });
  if (response.status === 404) {
    return new Map();
  }
  if (!response.ok) {
    throw new Error(
      `list ${dir}/: ${response.status} ${await response.text()}`,
    );
  }
  const objects = (await response.json()) as {
    ObjectName: string;
    IsDirectory: boolean;
    Checksum: string | null;
  }[];
  return new Map(
    objects
      .filter((object) => !object.IsDirectory && object.Checksum)
      .map((object) => [
        dir ? `${dir}/${object.ObjectName}` : object.ObjectName,
        (object.Checksum as string).toUpperCase(),
      ]),
  );
}

/** Local files whose content differs from storage, split by whether stored. */
async function changedFiles(
  files: string[],
): Promise<{ modified: string[]; added: string[] }> {
  const dirs = [...new Set(files.map((file) => dirname(keyOf(file))))];
  const stored = new Map<string, string>();
  for (const listing of await Promise.all(
    dirs.map((dir) => listStored(dir === '.' ? '' : dir)),
  )) {
    for (const [key, checksum] of listing) {
      stored.set(key, checksum);
    }
  }
  const changed = files.filter(
    (file) => stored.get(keyOf(file)) !== sha256(file),
  );
  return {
    modified: changed.filter((file) => stored.has(keyOf(file))),
    added: changed.filter((file) => !stored.has(keyOf(file))),
  };
}

async function upload(file: string) {
  const key = keyOf(file);
  const response = await fetch(urlOf(key), {
    method: 'PUT',
    headers: {
      AccessKey: password,
      'Content-Type': 'application/octet-stream',
    },
    body: readFileSync(file),
  });
  if (!response.ok) {
    throw new Error(`${key}: ${response.status} ${await response.text()}`);
  }
}

async function uploadAll(files: string[]) {
  const queue = [...files];
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    for (let file = queue.shift(); file; file = queue.shift()) {
      await upload(file);
    }
  });
  await Promise.all(workers);
}

async function main() {
  const files = listFiles(DIST);
  const { modified, added } = await changedFiles(files);
  const changed = [...modified, ...added];
  const assets = changed.filter((file) => rank(file) === 0);
  const pages = changed.filter((file) => rank(file) === 1);
  await uploadAll(assets);
  await uploadAll(pages);
  console.error(
    `deploy-storage: ${assets.length} assets + ${pages.length} pages → ${zone} (${files.length - changed.length} unchanged)`,
  );
  writeFileSync(
    'dist-edge/storage-changes.json',
    JSON.stringify({ modified: modified.map(keyOf), added: added.map(keyOf) }),
  );
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
