// US-03 (SRS: FR-03, NFR-03) — Validasi & Proses Transaksi Barang Masuk UMKM Wr Tati
export function validasiBarangMasuk({ tanggal, pemasokId, sku, jumlah }) {
  if (!String(tanggal || '').trim() || !String(pemasokId || '').trim() || !String(sku || '').trim()) {
    throw new Error('Tanggal, pemasok, dan SKU barang wajib diisi.');
  }
  if (typeof jumlah !== 'number' || !Number.isInteger(jumlah) || jumlah <= 0) {
    throw new Error('Jumlah barang masuk harus berupa bilangan bulat lebih besar dari 0.');
  }
  return true;
}

export function prosesBarangMasuk(inventaris, logMutasi, transaksi) {
  validasiBarangMasuk(transaksi);
  if (!Array.isArray(inventaris) || !Array.isArray(logMutasi)) {
    throw new Error('Data inventaris dan log mutasi harus berupa array yang valid.');
  }
  const skuBersih = transaksi.sku.trim();
  const item = inventaris.find((b) => b.sku === skuBersih);
  if (!item) throw new Error(`SKU ${skuBersih} tidak ditemukan.`);
  if (typeof item.stok !== 'number' || !Number.isFinite(item.stok)) {
    throw new Error(`Stok awal SKU ${skuBersih} tidak valid.`);
  }
  const stokSebelum = item.stok;
  const sisaAkhir = stokSebelum + transaksi.jumlah;
  const catatan = {
    waktu: transaksi.tanggal.trim(),
    jenis: 'MASUK',
    sku: skuBersih,
    pemasokId: transaksi.pemasokId.trim(),
    stokSebelum,
    jumlah: transaksi.jumlah,
    sisaAkhir,
    penginput: transaksi.penginput || 'Staf',
  };
  item.stok = sisaAkhir;
  logMutasi.push(catatan);
  return catatan;
}
