import test from 'node:test';
import assert from 'node:assert/strict';
import { validasiBarangMasuk, prosesBarangMasuk } from '../src/transaksi_masuk.js';

test('validasiBarangMasuk menolak jumlah <= 0', () => {
  assert.throws(() => validasiBarangMasuk({ tanggal: '2026-12-08', pemasokId: 'SUP-01', sku: 'BRG-001', jumlah: 0 }));
});

test('prosesBarangMasuk menambah stok dan mencatat logMutasi', () => {
  const inventaris = [{ sku: 'BRG-001', nama: 'Beras 5kg', stok: 10 }];
  const logMutasi = [];
  const catatan = prosesBarangMasuk(inventaris, logMutasi, {
    tanggal: '2026-12-08', pemasokId: 'SUP-01', sku: 'BRG-001', jumlah: 5, penginput: 'Farhan'
  });
  assert.equal(inventaris[0].stok, 15);
  assert.equal(catatan.sisaAkhir, 15);
  assert.equal(logMutasi.length, 1);
});
