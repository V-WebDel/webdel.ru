/* Кнопка Вверх */
const btnUp = document.querySelector('.btn-up');

if (btnUp) {
  btnUp.addEventListener('click', (event) => {
    const target = event.currentTarget;

    window.scrollTo({
      behavior: 'smooth',
      top: 0,
    });

    target.classList.add('btn-up--top');
  });
}