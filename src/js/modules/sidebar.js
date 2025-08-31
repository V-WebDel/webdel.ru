/* global hcSticky */

/* Липкий сайдбар */
const wrapSidebars = document.querySelectorAll('.article__sidebar');
const stickySidebar = document.querySelector('.sticky-sidebar');

if (wrapSidebars.length && stickySidebar) {
  wrapSidebars.forEach(wrapSidebar => {
    new hcSticky(stickySidebar, {
      stickTo: wrapSidebar,
      top: 56,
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