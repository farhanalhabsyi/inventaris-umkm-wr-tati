import test from 'node:test';
import assert from 'node:assert/strict';
import { validasiBarangMasuk, prosesBarangMasuk } from '../src/transaksi_masuk.js';

test('validasiBarangMasuk menolak jumlah <= 0 dan pecahan non-integer', () => {
  assert.throws(() => validasiBarangMasuk({ tanggal: '2026-12-08', pemasokId: 'SUP-01', sku: 'BRG-001', jumlah: 0 }));
  assert.throws(() => validasiBarangMasuk({ tanggal: '2026-12-08', pemasokId: 'SUP-01', sku: 'BRG-001', jumlah: 2.5 }));
});

test('validasiBarangMasuk menolak input string spasi kosong', () => {
  assert.throws(() => validasiBarangMasuk({ tanggal: '   ', pemasokId: 'SUP-01', sku: 'BRG-001', jumlah: 5 }));
  assert.throws(() => validasiBarangMasuk({ tanggal: '2026-12-08', pemasokId: 'SUP-01', sku: '   ', jumlah: 5 }));
});

test('prosesBarangMasuk menjaga stok tidak bermutasi jika logMutasi tidak valid', () => {
  const inventaris = [{ sku: 'BRG-001', nama: 'Beras 5kg', stok: 10 }];
  assert.throws(() => prosesBarangMasuk(inventaris, null, {
    tanggal: '2026-12-08', pemasokId: 'SUP-01', sku: 'BRG-001', jumlah: 5
  }));
  assert.equal(inventaris[0].stok, 10);
});

test('prosesBarangMasuk menambah stok dan mencatat stokSebelum serta sisaAkhir', () => {
  const inventaris = [{ sku: 'BRG-001', nama: 'Beras 5kg', stok: 10 }];
  const logMutasi = [];
  const catatan = prosesBarangMasuk(inventaris, logMutasi, {
    tanggal: '2026-12-08', pemasokId: 'SUP-01', sku: 'BRG-001', jumlah: 5, penginput: 'Farhan'
  });
  assert.equal(inventaris[0].stok, 15);
  assert.equal(catatan.stokSebelum, 10);
  assert.equal(catatan.sisaAkhir, 15);
  assert.equal(logMutasi.length, 1);
});
