const comboBtn = document.querySelector('.combo-btn');
const comboList = document.querySelector('.combo-list');

comboBtn.addEventListener('click', function() {
    comboList.classList.toggle('open');
})

const comboItems = document.querySelectorAll('.combo-list li');
const btnCode = comboBtn.querySelector('.code');
const btnName = comboBtn.querySelector('.name');

comboItems.forEach(function (item) {
    item.addEventListener('click', function() {
        if (!item.classList.contains('disabled')) {
            btnCode.textContent = item.querySelector('.code').textContent;
            btnName.textContent = item.querySelector('.name').textContent;
            comboList.classList.remove('open');
        }
    })
})

flatpickr('#depart', {
    locale: 'ko',
    dateFormat: 'Y-m-d',
    minDate: 'today',
    disableMobile: true
});

flatpickr('#return', {
    locale: 'ko',
    dateFormat: 'Y-m-d',
    minDate: 'today',
    disableMobile: true
});

const routeSwiper = new Swiper('.route-swiper', {
    loop: true,
    autoplay: {
        delay: 4000
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev'
    }
});