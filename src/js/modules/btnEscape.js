import { startScroll } from './helpers/startScroll.js';

/* Нажатие кнопки Esc */
const headerBlock = document.querySelector('.header');
const blockMenu = document.querySelector('.header__menu');

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const sidebarFilters = document.querySelector('.form-filters__filters');
    
    if(sidebarFilters && sidebarFilters.classList.contains('show')){
      sidebarFilters.classList.remove('show');
  
      startScroll(); // Включение скролла
    }

    if(blockMenu.classList.contains('show')){
      blockMenu.classList.remove('show');
      headerBlock.setAttribute('aria-expanded', 'false');

      startScroll(); // Включение скролла
    }
  }
});