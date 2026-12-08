const header = document.querySelector('header');
const hamburger = document.querySelector('.hamburger');

hamburger.addEventListener('click', function() {
    header.classList.toggle('open');
})