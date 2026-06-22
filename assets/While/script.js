function jalankanPerulangan() {
    let teksHasil = "";
    let i = 0;

    while (i < 5) {
        teksHasil += "Hellow Wolrd! <br>";
        i++;
    }

    document.getElementById("tempatHasil").innerHTML = teksHasil;
}