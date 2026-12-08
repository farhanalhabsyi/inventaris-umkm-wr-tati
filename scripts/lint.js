import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const files = [
  path.resolve('src/transaksi_masuk.js'),
  path.resolve('tests/transaksi_masuk.test.js'),
];

let errors = 0;
for (const file of files) {
  if (!fs.existsSync(file)) continue;
  execSync(`node --check "${file}"`, { stdio: 'inherit' });
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, idx) => {
    if (/\bvar\s+/.test(line)) {
      console.error(`[LINT ERROR] ${path.basename(file)}:${idx + 1} - Gunakan const/let, bukan var.`);
      errors++;
    }
    if (/[^=!]==[^=]/.test(line)) {
      console.error(`[LINT ERROR] ${path.basename(file)}:${idx + 1} - Gunakan ===, bukan ==.`);
      errors++;
    }
  });
}

if (errors > 0) process.exit(1);
console.log('Lint lulus: 0 pelanggaran sintaks dan gaya kode.');
