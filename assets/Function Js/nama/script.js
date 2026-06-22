function cekNama() {
  let namaKetik = document.getElementById("inputNama").value;
  console.log("Nilai diketik:", namaKetik); // tambahin ini
  let pesan = "";

  if (namaKetik.toLowerCase() === "rifaldi") {  // tambahin .toLowerCase()
    pesan = "Ya, itu Saya!";
  } else {
    pesan = "Siapa Kamu?.";
  }

  document.getElementById("hasil").innerText = pesan;
}