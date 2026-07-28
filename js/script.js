'use strict';

const emailForm = document.querySelector('#email-form');
const emailInput = document.querySelector('#email-input');
const emailError = document.querySelector('#email-error');
const formContainer = document.querySelector('#email-form-container');
const personalInfoContainer = document.querySelector('#personal-info-container');

const regex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

emailForm.addEventListener('submit', function (event) {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (email === '') {
    emailError.textContent = 'Vui lòng nhập email!';
    emailInput.focus();
  } else if (!regex.test(email)) {
    emailError.textContent =
      'Email không hợp lệ. Vui lòng nhập đúng định dạng email!';
    emailInput.focus();
  } else {
    emailError.textContent = '';

    formContainer.classList.add('hide');
    personalInfoContainer.classList.remove('hide');
  }
});

emailInput.addEventListener('input', function () {
  emailError.textContent = '';
});

// View more - view less
const careerCards = document.querySelectorAll('.career-card');

careerCards.forEach(function (card) {
  const button = card.querySelector('.view-toggle');

  if (!button) {
    return;
  }

  const buttonText = button.querySelector('span');

  button.addEventListener('click', function () {
    if (card.classList.contains('expanded')) {
      card.classList.remove('expanded');

      if (buttonText) {
        buttonText.textContent = 'View More';
      }
    } else {
      card.classList.add('expanded');

      if (buttonText) {
        buttonText.textContent = 'View Less';
      }
    }
  });
});