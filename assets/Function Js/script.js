function cekKelulusan() {
    // Mengambil nilai dari input HTML
    let nilai = document.getElementById("inputNilai").value;
    let pesan = "";

    // Logika if..else
    if (nilai >= 75) {
        pesan = "Selamat, Kamu lulus!";
        console.log("Selamat, Kamu lulus!");
    } else {
        pesan = "Maaf, Kamu harus mengulang.";
        console.log("Maf, KAmu harus mengulang.");
    }

    //Menampilkan hasil ke elemen HTML dengan ID 'hasil'
    document.getElementById("hasil").innerText = pesan;
}