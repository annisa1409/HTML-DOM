const close = document.querySelectorAll('.close');

close.forEach(function(el, i) {
    el.addEventListener('click', function(e) {
        alert('tombol ke-' + (i + 1));

        e.target.parentElement.style.display = 'none';

        e.preventDefault();
        e.stopPropagation();
    });
});

const nama = document.querySelector('.nama');
console.log(nama.parentElement.parentElement);