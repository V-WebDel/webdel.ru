import { startScroll } from './helpers/startScroll.js';

export const enableSwipeToClose = (elementMain, overlay, elementWrap, elementInner, onClose = () => {}) => {
  let startY = 0;
  let currentY = 0;
  let translateY = 0;
  const threshold = 50;

  const mainElement = document.querySelector(elementMain);
  const modalOverlay = mainElement?.querySelector(overlay);
  const wrapper = mainElement?.querySelector(elementWrap);
  const inner = mainElement?.querySelector(elementInner);

  if (!mainElement || !modalOverlay || !wrapper || !inner) return;

  function isScreenSmall() {
    return window.innerWidth < 800;
  }

  function resetModalPosition() {
    inner.style.transition = 'transform 0.3s ease';
    inner.style.transform = 'translateY(0)';
    setTimeout(() => {
      inner.style.transition = '';
      inner.style.transform = '';
    }, 300);
  }

  inner.addEventListener('touchstart', (evt) => {
    if (!isScreenSmall()) return;
    startY = evt.touches[0].clientY;
  });

  inner.addEventListener('touchmove', (evt) => {
    if (!isScreenSmall()) return;
    currentY = evt.touches[0].clientY;
    translateY = currentY - startY;
    if (translateY > 0) {
      inner.style.transform = `translateY(${translateY}px)`;
    }
  });

  inner.addEventListener('touchend', () => {
    if (!isScreenSmall()) return;

    if (translateY > threshold) {
      inner.classList.remove('show');
      wrapper.classList.remove('show');
      modalOverlay.classList.add('hidden');
      startScroll();
      onClose();
    }

    resetModalPosition();
    startY = currentY = translateY = 0;
  });
};
