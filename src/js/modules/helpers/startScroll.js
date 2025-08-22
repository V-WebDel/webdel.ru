/* Функции для включения прокрутки документа */
export const startScroll = () => {
  const b = document.body;

  // 1) достаём сохранённую позицию
  let y = 0;
  if (b.dataset.scrollY) {
    y = parseInt(b.dataset.scrollY, 10) || 0;
  } else if (b.style.top) {
    const n = parseInt(b.style.top, 10); // "-123px" -> -123
    y = Number.isNaN(n) ? 0 : -n; // -> 123
  }

  // 2) снимаем ВСЕ фиксации
  b.classList.remove('scroll-lock');
  b.style.position = '';
  b.style.top = '';
  b.style.left = '';
  b.style.right = '';
  b.style.width = '';
  // на всякий случай, если где-то ставили
  b.style.overflow = '';
  b.style.overflowY = '';

  // 3) возвращаем пользователя туда, где был
  window.scrollTo(0, y);

  // 4) возвращаем плавность скролла, если отключали
  requestAnimationFrame(() => {
    document.documentElement.style.scrollBehavior = '';
  });
};