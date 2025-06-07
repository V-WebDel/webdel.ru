/* global gsap, ScrollTrigger */

/* GSAP animation */
const body = document.body;

if (body.classList.contains('home')) {

  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".advantages__item", {
    scrollTrigger: {
      trigger: ".advantages",
      toggleActions: "play none none none",
      start: "top 50%",
    }, 
    duration: 1.2,
    y: 250,
    opacity: 0,
    stagger: 0.3,
    ease: "power1",
  });

  gsap.from(".infographic__item", {
    scrollTrigger: {
      trigger: ".infographic",
      toggleActions: "play none none none",
      start: "top 60%",
    }, 
    duration: 1.2,
    y: 200,
    opacity: 0,
    stagger: 0.4,
    ease: "power1",
  });

  gsap.from(".examples__item", {
    scrollTrigger: {
      trigger: ".examples",
      toggleActions: "play none none none",
      start: "top 50%",
    }, 
    duration: 1,
    y: 250,
    opacity: 0,
    stagger: 0.2,
    ease: "power1",
  });
}

if (body.classList.contains('page-portfolio')) {

  gsap.from(".portfolio__item", {
    scrollTrigger: {
      trigger: ".portfolio",
      toggleActions: "play none none none",
      start: "top 70%",
    }, 
    duration: 1.5,
    y: 250,
    opacity: 0,
    stagger: 0.4,
    ease: "power1",
  });
}