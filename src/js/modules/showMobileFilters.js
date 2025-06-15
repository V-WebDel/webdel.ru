import { startScroll } from './helpers/startScroll.js';
import { cancelScroll } from './helpers/cancelScroll.js';

/* Показать фильтры на мобильных экранах */
const formFilters = document.querySelector('.form-filters');

if(formFilters) {

  const sidebarFilters = formFilters.querySelector('.form-filters__filters');
  const sidebarOverlay = formFilters.querySelector('.form-filters__overlay');
  const sidebarList = formFilters.querySelector('.form-filters__list--hide');
  const btnShowFilters = formFilters.querySelector('.form-filters__btn-show');

  if(btnShowFilters) {
    btnShowFilters.addEventListener('click', function (event) {
      event.preventDefault();
      sidebarFilters.classList.add('show');
      sidebarOverlay.classList.remove('hidden');
  
      setTimeout(() => { sidebarList.classList.add('show'); }, 200);
  
      cancelScroll(); // Отключение скролла
    });
  }

  if(sidebarOverlay) {
    sidebarOverlay.addEventListener('click', function (event) {
      event.preventDefault();
      sidebarFilters.classList.remove('show');
      sidebarList.classList.remove('show');
      sidebarOverlay.classList.add('hidden');
  
      startScroll(); // Включение скролла
    });
  }
}