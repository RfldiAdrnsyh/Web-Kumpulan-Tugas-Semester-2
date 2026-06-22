function jalankanSimulasi() {
    let totalKebutuhan = 100000;
    let kapasitasTruk = 10000;
    let pengiriman = 1;

    let laporan = "";

    do {
        totalKebutuhan -= kapasitasTruk;

        laporan += `Pengiriman ke-${pengiriman}: Truk mengangkut ${kapasitasTruk} bata.
        Sisa kebutuhan saat ini: ${totalKebutuhan} bata <br>`;

        pengiriman++;
    } while (totalKebutuhan > 0);

    laporan += "<hr>"
    laporan += "<strong>Selamat! Semua kebutuhan bata telah terpenuhi.</strong>";

    document.getElementById("tempatHasil").innerHTML = laporan;
}