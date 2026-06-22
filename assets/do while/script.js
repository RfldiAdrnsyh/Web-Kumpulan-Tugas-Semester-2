function jalankanDoWhile() {
    let teksHasil = "";
    let i = 0;

    do {
        teksHasil += "Hellow Wolrd! <br>";
        i ++;
    } while (i < 5);

    document.getElementById("tempatHasil").innerHTML = teksHasil;
}