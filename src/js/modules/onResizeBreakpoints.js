export const onResizeBreakpoints = (breakpoints, delay = 500) => {
  const prevMatches = {};
  let resizeTimeout = null;

  function checkBreakpoints() {
    const width = window.innerWidth;

    Object.entries(breakpoints).forEach(([key, callback]) => {
      const bp = parseInt(key, 10);
      const isMatched = width < bp;

      if (isMatched && !prevMatches[bp]) {
        callback();
      }

      prevMatches[bp] = isMatched;
    });
  }

  function handleResize() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(checkBreakpoints, delay);
  }

  // Проверка при загрузке
  checkBreakpoints();

  window.addEventListener('resize', handleResize);
};