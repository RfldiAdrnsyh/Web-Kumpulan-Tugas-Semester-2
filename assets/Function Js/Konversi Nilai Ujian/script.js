function prosesNilai() {
    let nilai = parseInt(document.getElementById("inputNilai").value);
    let grade = "";

    if (nilai > 84) {
        grade = "A";
    } else if (nilai >=70) {
        grade = "B";
    } else if (nilai >=51) {
        grade = "C";
    } else {
        grade = "D";
    }

    document.getElementById("hasil").innerText = "Hasil: Nilai Anda " + grade;
}