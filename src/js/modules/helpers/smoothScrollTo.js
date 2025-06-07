/* Плавная прокрутка при переходе по якорной ссылке */
export const smoothScrollTo = (targetPosition, duration = 500) => {
  const start = window.scrollY; // Начальная позиция прокрутки
  const distance = targetPosition - start; // Дистанция до цели (может быть отрицательной, если прокрутка вверх)
  let startTime = null;

  // Функция для плавного эффекта (easing)
  function ease(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }

  // Функция анимации
  function animation(currentTime) {
    if (!startTime) startTime = currentTime;

    const timeElapsed = currentTime - startTime;
    const run = ease(timeElapsed, start, distance, duration);

    window.scrollTo(0, run);

    // Продолжаем анимацию до завершения
    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    } else {
      // Коррекция окончательной позиции, если анимация завершена не точно
      window.scrollTo(0, targetPosition);
    }
  }

  requestAnimationFrame(animation); // Запуск анимации
};