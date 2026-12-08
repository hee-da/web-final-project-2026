const header = document.querySelector('header');
const hamburger = document.querySelector('.hamburger');

hamburger.addEventListener('click', function() {
    header.classList.toggle('open');
});

const themeBtn = document.querySelector('#theme');

themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark');
});