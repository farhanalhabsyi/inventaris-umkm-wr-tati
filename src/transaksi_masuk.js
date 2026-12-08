// US-03 (SRS: FR-03, NFR-03) — Validasi Input Transaksi Barang Masuk UMKM Wr Tati
export function validasiBarangMasuk({ tanggal, pemasokId, sku, jumlah }) {
  if (!tanggal || !pemasokId || !sku) {
    throw new Error("Tanggal, pemasok, dan SKU barang wajib diisi.");
  }
  if (!Number.isFinite(jumlah) || jumlah <= 0) {
    throw new Error("Jumlah barang masuk harus lebih besar dari 0.");
  }
  return true;
}

export function prosesBarangMasuk(inventaris, logMutasi, transaksi) {
  validasiBarangMasuk(transaksi);
  const item = inventaris.find((b) => b.sku === transaksi.sku);
  if (!item) throw new Error(`SKU ${transaksi.sku} tidak ditemukan.`);
  item.stok += transaksi.jumlah;
  const catatan = {
    waktu: transaksi.tanggal,
    jenis: "MASUK",
    sku: transaksi.sku,
    pemasokId: transaksi.pemasokId,
    jumlah: transaksi.jumlah,
    sisaAkhir: item.stok,
    penginput: transaksi.penginput || "Staf",
  };
  logMutasi.push(catatan);
  return catatan;
}
