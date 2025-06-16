import { onResizeBreakpoints } from './modules/onResizeBreakpoints.js';
import { enableSwipeToClose } from './modules/swipeToClose.js';

import './modules/menu.js';
import './modules/btnEscape.js';
import './modules/btnUp.js';
import './modules/headerScroll.js';
import './modules/showMobileFilters.js';
import './modules/toc.js';
import './modules/swiper.js';
import './modules/animationGSAP.js';
import './modules/sidebar.js';

onResizeBreakpoints({
  800: () => {
    enableSwipeToClose('.form-filters', '.form-filters__overlay', '.form-filters__filters', '.form-filters__list');
  },

  // 600: () => {

  // }
});