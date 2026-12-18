function isValidEmail(email) {
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    return emailRegex.test(email.trim());
}

function isValidPhone(phone) {
    const phoneRegex = /^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/;
    return phoneRegex.test(phone.trim());
}

const submitBtn = document.querySelector('.submit-btn');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const nameField = document.querySelector('#nameField');
const emailField = document.querySelector('#emailField');
const phoneInput = document.querySelector('#phone');
const phoneField = document.querySelector('#phoneField');
const messageField = document.querySelector('#messageField');

const modal = document.querySelector('.modal');
const closeBtn = document.querySelector('.close');
const okBtn = document.querySelector('.modal-ok');

submitBtn.addEventListener('click', function () {
    let isValid = true;

    if (nameInput.value.trim() === '') {
        nameField.classList.add('error');
        isValid = false;
    } else {
        nameField.classList.remove('error');
    }

    if (isValidEmail(emailInput.value)) {
        emailField.classList.remove('error');
    } else {
        emailField.classList.add('error');
        isValid = false;
    }

    if (phoneInput.value.trim() === '') {
        phoneField.classList.remove('error');
    } else if (isValidPhone(phoneInput.value)) {
        phoneField.classList.remove('error');
    } else {
        phoneField.classList.add('error');
        isValid = false;
    }

    if (messageInput.value.trim() === '') {
        messageField.classList.add('error');
        isValid = false;
    } else {
        messageField.classList.remove('error');
    }

    if (isValid) {
        modal.classList.add('open');
    }
});

closeBtn.addEventListener('click', function () {
    modal.classList.remove('open');
});

okBtn.addEventListener('click', function () {
    modal.classList.remove('open');
});