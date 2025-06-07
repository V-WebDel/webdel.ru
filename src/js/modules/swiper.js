/* global Swiper */

/* Swiper related project */
new Swiper('.swiper-works', {
  spaceBetween: 10,
  touchRatio: 1,
  observer: true,
  observeParents: true,
  loop: true,
  speed: 1000,

  autoplay: {
    delay: 5000,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  breakpoints: {
    320: { 
      slidesPerView: 1,
      centeredSlides: true,
    }, 
    576: { 
      slidesPerView: 2,
      centeredSlides: false,
    },
    992: { 
      slidesPerView: 3,
      centeredSlides: true,
    }, 
  },
});
