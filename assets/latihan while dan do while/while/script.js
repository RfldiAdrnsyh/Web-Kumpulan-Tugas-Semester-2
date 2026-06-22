function jalankanSimulasi() {
    let stok = 7;
    let transaksi = 0;
    let hasil ="";

    while (stok > 0) {
        transaksi++;
        stok--;
        hasil += `Transaksi ke-${transaksi}: Stok tersisa = ${stok} unit<br>`;
    }

    hasil += "<strong>Stok sudah 0, penjualan dihentikan. Barang habis!</strong>"

    document.getElementById("tempatHasil").innerHTML = hasil;
}