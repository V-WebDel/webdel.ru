/* global hcSticky */

/* Липкий сайдбар */
const wrapSidebars = document.querySelectorAll('.article__sidebar');
const toc = document.querySelector('.toc');

if (wrapSidebars.length && toc) {
  wrapSidebars.forEach(wrapSidebar => {
    new hcSticky(toc, {
      stickTo: wrapSidebar,
      top: 40,
      bottomEnd: true,
      followScroll: false,
      responsive: {
        800: {
          disable: true
        }
      }
    });
  });
}