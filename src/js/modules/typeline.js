// src/js/typeline.js
export function initTypeLine(selector = '.typeline', opts = {}) {
  const els = Array.from(document.querySelectorAll(selector));
  if (!els.length) return;

  const defaults = {
    deleteDelay: 80, // мс между удалениями букв
    typeDelay: 90, // мс между вводами букв
    startDelay: 3000, // мс ПЕРЕД ПЕРВЫМ действием (по запросу: 3s)
    holdAfter: 300, // мс пауза перед началом набора (после полного удаления)
    afterTypeDelay: 2000,// мс ПОСЛЕ завершения набора (по запросу: 2s)
    loop: true, // зациклить анимацию
    onceInViewport: true // запускать при первом появлении
  };
  const cfg = { ...defaults, ...opts };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  const run = async (el) => {
    const baseFrom = (el.getAttribute('data-from') || '').trim();
    const baseTo = (el.getAttribute('data-to') || '').trim();
    if (!baseFrom || !baseTo) return;

    // При уменьшенной анимации — мгновенная замена и без цикла
    if (reduceMotion) {
      el.textContent = baseTo;
      return;
    }

    // Перед самым первым действием
    await sleep(cfg.startDelay);

    let from = baseFrom;
    let to = baseTo;

    // Бесконечный или однократный цикл
    const doCycle = async () => {
      // Удаление по одной букве (с конца)
      while (from.length > 0) {
        from = from.slice(0, -1);
        el.textContent = from;
        await sleep(cfg.deleteDelay);
      }

      // Пауза перед набором
      await sleep(cfg.holdAfter);

      // Набор по одной букве (с начала)
      let i = 0;
      while (i < to.length) {
        el.textContent = to.slice(0, i + 1);
        i++;
        await sleep(cfg.typeDelay);
      }

      // Пауза после завершения набора
      await sleep(cfg.afterTypeDelay);
    };

    if (cfg.loop) {
      // Бесконечно меняем местами from/to
      // Начинаем с удаления "Wordpress" и набора "Frontend"
      // затем наоборот, и так далее
      while (true) {
        // цикл: from -> "" -> to
        await doCycle();
        // Меняем роли
        [from, to] = [to, (from === '' ? baseFrom : baseFrom)];
        // Подготовим from для следующего круга (текущее слово на экране — это 'from' следующей итерации)
        // Т.е. на экране сейчас 'to', значит в след. цикле нужно удалить 'to' и напечатать противоположное:
        // поэтому делаем:
        const shown = el.textContent.trim();
        from = shown; // будем удалять текущее слово
        to = (shown === baseFrom) ? baseTo : baseFrom; // печатать противоположное
      }
    } else {
      await doCycle();
    }
  };

  const start = (el) => {
    // Если уже инициализировали (простая защита от повторного запуска)
    if (el.__typelineStarted) return;
    el.__typelineStarted = true;
    run(el);
  };

  if (cfg.onceInViewport) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          start(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    els.forEach(el => io.observe(el));
  } else {
    els.forEach(start);
  }
}
