import { getTop } from './helpers/getTop.js';

/* Условие для элементов при прокрутке */
const headerBlock = document.querySelector('.header');
const btnUp = document.querySelector('.btn-up');
const offsetBtnUp = 1000;
let offset = 0;

window.addEventListener('scroll', function () {
  const scrolled = getTop();
  const scrollUp = scrolled - offset;
  if (headerBlock) {

    if (scrollUp > 0) {
      headerBlock.classList.add('header--hide');
      headerBlock.classList.add('header--scroll');
    } else {
      headerBlock.classList.remove('header--hide');
    }

    if (scrolled > 10) {
      headerBlock.classList.add('header--scroll');
    } else {
      headerBlock.classList.remove('header--scroll');
    }
  }
  
  offset = scrolled;

  if (btnUp) {
    if (scrolled > offsetBtnUp) {
      btnUp.classList.add('btn-up--show');
    } else {
      btnUp.classList.remove('btn-up--show');
      btnUp.classList.remove('btn-up--top');
    }
  }
});

if (getTop() > 0) {
  headerBlock.classList.add('header--scroll');
}