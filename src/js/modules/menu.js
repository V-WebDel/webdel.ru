import { cancelScroll } from './helpers/cancelScroll.js';
import { startScroll } from './helpers/startScroll.js';

const headerBlock = document.querySelector('.header');
const blockMenu = document.querySelector('.header__menu');
const openMenu = document.querySelector('.open-menu');
const closeMenu = document.querySelector('.close-menu');

/* Кнопки Показать/Скрыть меню на мобильных */
openMenu.addEventListener('click', function() {
  blockMenu.classList.add('show');
  headerBlock.setAttribute('aria-expanded', 'true');

  cancelScroll(); // Отключение скролла
});

closeMenu.addEventListener('click', function() {
  blockMenu.classList.remove('show');
  headerBlock.setAttribute('aria-expanded', 'false');

  startScroll(); // Включение скролла
});