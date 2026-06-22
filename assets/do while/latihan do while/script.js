function jalankanSimulasi() {
    let totalHutang = 100000;
    let bayarCicilan = 25000;
    let bulan = 1;

    let laporan = "";

    do {
        totalHutang -= bayarCicilan;
        laporan += `Bulan ke-${bulan}: Anda membayar cicilan Rp ${bayarCicilan}.
        Sisa hutang  saat ini: Rp ${totalHutang} <br>`;

        bulan++;

    } while (totalHutang > 0);

    laporan += "<hr>"
    laporan += "<strong>Sealamat! Semua hutang telah lunas dibayar.</strong>"

    document.getElementById("tempatHasil").innerHTML = laporan;
}