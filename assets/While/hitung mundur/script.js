function mulaiHitungMundur() {
    let sisaHari = 10;
    let teksLaporan = "";

    while (sisaHari > 0) {
        sisaHari--;

        teksLaporan += `Hari berlalu... Sisa waktu persiapan: ${sisaHari} hari <br>`
    }

    teksLaporan += "<hr>"
        teksLaporan += "<strong> Waktu habis! Tahap konstruksi dimulai! </strong>"

        document.getElementById("tampilLaporan").innerHTML = teksLaporan;
}