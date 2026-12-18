const header = document.querySelector('header');
const hamburger = document.querySelector('.hamburger');
const menuLinks = document.querySelectorAll('.menu a');

hamburger.addEventListener('click', function() {
    header.classList.toggle('open');
});

menuLinks.forEach(function (link) {
    link.addEventListener('click', function() {
        header.classList.remove('open');
    })
})

const themeBtn = document.querySelector('#theme');

themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark');
});