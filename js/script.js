//Mengembalikan ke halaman paling atas//
const btnTop = document.getElementById("btnTop");

window.addEventListener("scroll", function() {
    if (window.scrollY > 200) {
        btnTop.style.display = "block";
    } else {
        btnTop.style.display = "none";
    }
});

btnTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

function tampilJam() {
    const sekarang = new Date();

    const jam = String(sekarang.getHours()).padStart(2, '0');
    const menit = String(sekarang.getMinutes()).padStart(2, '0');
    const detik = String(sekarang.getSeconds()).padStart(2, '0');

    document.getElementById("jam").innerHTML =
        jam + ":" + menit + ":" + detik;
}
setInterval(tampilJam, 1000);
tampilJam();

const foto = document.querySelector(".foto-profil");

foto.addEventListener("mouseover", function(){
    foto.style.transform = "scale(1.1)";
});

foto.addEventListener("mouseout", function(){
    foto.style.transform = "scale(1)";
});

function bukaEmail() {
    window.location.href = "mailto:rifdahmnfh@gmail.com";
}

function bukaIG() {
    window.open("https://instagram.com/rifdahmnfh", "_blank");
}

function bukaWA() {
    window.open("https://wa.me/6285189416949", "_blank");
}
