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
