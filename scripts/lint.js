const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const files = [
  path.join(__dirname, '..', 'src', 'transaksi_masuk.js'),
  path.join(__dirname, '..', 'tests', 'transaksi_masuk.test.js')
];

let errors = 0;
for (const file of files) {
  if (!fs.existsSync(file)) continue;
  // 1. Cek sintaks JavaScript via Node
  execSync(`node --check "${file}"`, { stdio: 'inherit' });
  // 2. Cek aturan gaya sederhana: dilarang pakai 'var' atau '==' longgar
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, idx) => {
    if (/\bvar\s+/.test(line)) {
      console.error(`[LINT ERROR] ${path.basename(file)}:${idx + 1} - Gunakan const/let, bukan var.`);
      errors++;
    }
    if (/[^=!]==[^=]/.test(line)) {
      console.error(`[LINT ERROR] ${path.basename(file)}:${idx + 1} - Gunakan === (strict equality), bukan ==.`);
      errors++;
    }
  });
}

if (errors > 0) {
  console.error(`Lint gagal dengan ${errors} pelanggaran.`);
  process.exit(1);
}
console.log('Lint lulus: 0 pelanggaran sintaks dan gaya kode.');
