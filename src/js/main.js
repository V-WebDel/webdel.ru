import { onResizeBreakpoints } from './modules/onResizeBreakpoints.js';
import { enableSwipeToClose } from './modules/swipeToClose.js';
import { initTypeLine } from './modules/typeline.js';
import { startScroll } from './modules/helpers/startScroll.js';
import { cancelScroll } from './modules/helpers/cancelScroll.js';

import './modules/menu.js';
import './modules/btnEscape.js';
import './modules/btnUp.js';
import './modules/headerScroll.js';
import './modules/showMobileFilters.js';
import './modules/toc.js';
import './modules/swiper.js';
import './modules/animationGSAP.js';
import './modules/sidebar.js';
import './modules/consentCookies.js';

// элементы
const btn = document.querySelector('.form-filters__btn-show');
const filters = document.querySelector('.form-filters__filters');
const overlay = document.querySelector('.form-filters__overlay');
const sheet = document.querySelector('.form-filters__list--hide');

// чтобы не навесить слушатели дважды
let swipeInitialized = false;

function initSwipeOnce() {
  if (swipeInitialized) return;
  // проверим, что нужные ноды есть в DOM
  if (!document.querySelector('.form-filters')
    || !overlay || !filters || !sheet) return;

  // ВАЖНО: передаём 5 аргументов (последний — коллбэк onClose)
  enableSwipeToClose(
    '.form-filters', // main (родитель для всех частей)
    '.form-filters__overlay', // overlay (тёмный фон)
    '.form-filters__filters', // wrapper (fixed-контейнер полноэкранный)
    '.form-filters__list--hide', // inner (сама нижняя шторка, которую тянем)
    () => {
      startScroll();
    }
  );

  swipeInitialized = true;
}

// Инициализация один раз на старте
initSwipeOnce();

// Инициализация печать и удаление слов
initTypeLine('.typeline', {
  deleteDelay: 80,
  typeDelay: 90,
  holdBefore: 400,
  holdAfter: 300
});

// (опционально) если вам нужно включать поведение только < 800px —
// используйте брейкпоинт, но с защитой от повторной инициализации.
onResizeBreakpoints({
  800: () => {
    initSwipeOnce();
  }
});

// Кнопка «Фильтры проектов (5)» — открываем шторку
btn?.addEventListener('click', () => {
  // классы показа — как в вашей вёрстке/SCSS
  document.querySelector('.form-filters')?.classList.add('show');
  overlay?.classList.remove('hidden');
  filters?.classList.add('show');
  sheet?.classList.add('show');

  // блокируем скролл фона
  cancelScroll();
});