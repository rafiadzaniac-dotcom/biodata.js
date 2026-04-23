var nim = 15240866;
var nama = "Muhammad Rafi Adzani";
var usia = 20;
var hobi = ["Bermain Bola", "Coding"]

document.getElementById("nim").innerHTML = "NIM : "+nim;
document.getElementById("nama").innerHTML = "Nama : "+nama;
document.getElementById("usia").innerHTML = "Usia : "+usia;
document.getElementById("hobi").innerHTML = "Hobi : "+hobi.join(" , ");

document.getElementById("deskripsi").innerHTML =
    "Nama saya " + nama +
    ", NIM saya " + nim +
    ", saya berusia " + usia +
    " tahun, dan hobi saya adalah " + hobi.join(", ") + ".";