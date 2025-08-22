export function enableSwipeToClose(
  mainSel,
  overlaySel,
  wrapperSel,
  innerSel,
  onCloseArg // может быть чем угодно
) {
  // ЖЁСТКАЯ ЗАЩИТА: даже если передали не функцию — не упадём
  const onClose = typeof onCloseArg === 'function' ? onCloseArg : () => {};

  const main = document.querySelector(mainSel);
  const overlay = main?.querySelector(overlaySel) || document.querySelector(overlaySel);
  const wrapper = main?.querySelector(wrapperSel) || document.querySelector(wrapperSel);
  const inner = main?.querySelector(innerSel) || document.querySelector(innerSel);

  if (!main || !overlay || !wrapper || !inner) return { destroy() {} };

  const isScreenSmall = () => window.innerWidth < 800;
  const threshold = 50;

  let startY = 0;
  let currentY = 0;
  let translateY = 0;
  let dragging = false;

  function resetPos() {
    inner.style.transition = 'transform 0.2s ease';
    inner.style.transform = 'translateY(0)';
    setTimeout(() => {
      inner.style.transition = '';
      inner.style.transform = '';
    }, 200);
  }

  function closeSheet() {
    inner.classList.remove('show');
    wrapper.classList.remove('show');
    overlay.classList.add('hidden');
    // Важно: вызываем ЗАЩИЩЁННЫЙ коллбэк
    onClose();
  }

  function onTouchStart(e) {
    if (!isScreenSmall()) return;
    if (inner.scrollTop > 0) { dragging = false; return; }
    startY = e.touches[0].clientY;
    currentY = startY;
    translateY = 0;
    dragging = true;
    inner.classList.add('is-dragging');
  }

  function onTouchMove(e) {
    if (!isScreenSmall() || !dragging) return;
    currentY = e.touches[0].clientY;
    translateY = currentY - startY;

    if (translateY > 0) {
      e.preventDefault(); // чтобы не было pull-to-refresh
      inner.style.transform = `translateY(${translateY}px)`;
    } else {
      dragging = false;
      inner.classList.remove('is-dragging');
      resetPos();
    }
  }

  function onTouchEnd() {
    if (!isScreenSmall() || !dragging) return;
    if (translateY > threshold) closeSheet();
    resetPos();
    startY = currentY = translateY = 0;
    dragging = false;
    inner.classList.remove('is-dragging');
  }

  inner.addEventListener('touchstart', onTouchStart, { passive: false });
  inner.addEventListener('touchmove', onTouchMove, { passive: false });
  inner.addEventListener('touchend', onTouchEnd, { passive: false });
  overlay.addEventListener('click', closeSheet);

  // Возвращаем destroy на всякий
  return {
    destroy() {
      inner.removeEventListener('touchstart', onTouchStart);
      inner.removeEventListener('touchmove', onTouchMove);
      inner.removeEventListener('touchend', onTouchEnd);
      overlay.removeEventListener('click', closeSheet);
    }
  };
}