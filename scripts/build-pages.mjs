// Builds the GitHub Pages site: copies site/ to _site/ and writes the unlock
// code's key into index.html. The code comes from the UNLOCK_CODE secret and
// never lands in the repository or the page, only its PBKDF2 key does.
import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pbkdf2Sync } from 'node:crypto';

const SRC = 'site';
const OUT = '_site';
const PLACEHOLDER = '__UNLOCK_HASH__';

rmSync(OUT, { recursive: true, force: true });
cpSync(SRC, OUT, { recursive: true });

const indexPath = `${OUT}/index.html`;
let html = readFileSync(indexPath, 'utf8');
if (!html.includes(`'${PLACEHOLDER}'`)) {
  console.error(`index.html has no '${PLACEHOLDER}' placeholder`);
  process.exit(1);
}

// Same normalization and key derivation as checkCode() and codeKey() in index.html.
const code = String(process.env.UNLOCK_CODE || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
let hash = '';
if (!code) {
  console.log('::warning::UNLOCK_CODE secret is not set: the unlock code is disabled on the site.');
} else if (code.length < 4) {
  console.error('::error::UNLOCK_CODE must have at least 4 letters or digits.');
  process.exit(1);
} else {
  hash = pbkdf2Sync(code, 'yoel-letters/unlock/v1', 150000, 32, 'sha256').toString('hex');
  console.log('Unlock code is set.');
}

html = html.replace(`'${PLACEHOLDER}'`, `'${hash}'`);
writeFileSync(indexPath, html);
console.log(`Built ${OUT}/`);
