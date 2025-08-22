/* Функции для отмены прокрутки документа */
export const cancelScroll = () => {
  const y = window.scrollY;
  document.documentElement.style.scrollBehavior = 'auto';
  document.body.dataset.scrollY = y;
  document.body.classList.add('scroll-lock');
  document.body.style.top = `-${y}px`;
};