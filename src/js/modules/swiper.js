/* global Swiper */

/* Swiper related Project */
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

/* Swiper related Examples */
new Swiper('.swiper-examples', {
  spaceBetween: 16,
  touchRatio: 1,
  observer: true,
  observeParents: true,
  loop: true,
  speed: 1500,

  navigation: {
    nextEl: '.examples__next',
    prevEl: '.examples__prev',
  },

  breakpoints: {
    320: { 
      slidesPerView: 1,
      centeredSlides: true,
    }, 
    800: { 
      slidesPerView: 2,
      centeredSlides: false,
    },
    1200: { 
      slidesPerView: 3,
      centeredSlides: true,
    }, 
  },
});
