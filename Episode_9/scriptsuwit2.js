function getPilihanKomputer() {
    const comp = Math.random();
    if (comp < 0.34) return 'gajah';
    if (comp < 0.67) return 'orang';
    return 'semut';
}

// aturan permainan
function getHasil(comp, player) {
    if (player == comp) return 'SERI!';
    if (player == 'gajah') return (comp == 'orang') ? 'MENANG!' : 'KALAH!';
    if (player == 'orang') return (comp == 'gajah') ? 'KALAH!' : 'MENANG!';
    if (player == 'semut') return (comp == 'orang') ? 'KALAH!' : 'MENANG!';
}

// animasi komputer
function putar() {
    const imgKomputer = document.querySelector('.img-komputer');
    const gambar = ['gajah', 'orang', 'semut'];
    let i = 0;
    const waktuMulai = new Date().getTime();

    const interval = setInterval(function () {
        if (new Date().getTime() - waktuMulai > 1000) {
            clearInterval(interval);
            return;
        }
        imgKomputer.setAttribute('src', 'img/' + gambar[i] + '.png');
        i++;
        if (i == gambar.length) i = 0;
    }, 100);
}

// event klik player
const pilihan = document.querySelectorAll('.gajah, .orang, .semut');
pilihan.forEach(function (pil) {
    pil.addEventListener('click', function () {

        const pilihanKomputer = getPilihanKomputer();
        const pilihanPlayer = pil.className;
        const hasil = getHasil(pilihanKomputer, pilihanPlayer);

        putar();

        setTimeout(function () {
            const imgKomputer = document.querySelector('.img-komputer');
            imgKomputer.setAttribute('src', 'img/' + pilihanKomputer + '.png');

            const info = document.querySelector('.info');
            info.innerHTML = hasil;
        }, 1000);
    });
});