/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/js/main.js":
/*!************************!*\
  !*** ./src/js/main.js ***!
  \************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_onResizeBreakpoints_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/onResizeBreakpoints.js */ \"./src/js/modules/onResizeBreakpoints.js\");\n/* harmony import */ var _modules_swipeToClose_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/swipeToClose.js */ \"./src/js/modules/swipeToClose.js\");\n/* harmony import */ var _modules_typeline_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/typeline.js */ \"./src/js/modules/typeline.js\");\n/* harmony import */ var _modules_helpers_startScroll_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./modules/helpers/startScroll.js */ \"./src/js/modules/helpers/startScroll.js\");\n/* harmony import */ var _modules_helpers_cancelScroll_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./modules/helpers/cancelScroll.js */ \"./src/js/modules/helpers/cancelScroll.js\");\n/* harmony import */ var _modules_menu_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./modules/menu.js */ \"./src/js/modules/menu.js\");\n/* harmony import */ var _modules_btnEscape_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./modules/btnEscape.js */ \"./src/js/modules/btnEscape.js\");\n/* harmony import */ var _modules_btnUp_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./modules/btnUp.js */ \"./src/js/modules/btnUp.js\");\n/* harmony import */ var _modules_headerScroll_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./modules/headerScroll.js */ \"./src/js/modules/headerScroll.js\");\n/* harmony import */ var _modules_showMobileFilters_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./modules/showMobileFilters.js */ \"./src/js/modules/showMobileFilters.js\");\n/* harmony import */ var _modules_toc_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./modules/toc.js */ \"./src/js/modules/toc.js\");\n/* harmony import */ var _modules_swiper_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./modules/swiper.js */ \"./src/js/modules/swiper.js\");\n/* harmony import */ var _modules_animationGSAP_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./modules/animationGSAP.js */ \"./src/js/modules/animationGSAP.js\");\n/* harmony import */ var _modules_sidebar_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./modules/sidebar.js */ \"./src/js/modules/sidebar.js\");\n/* harmony import */ var _modules_consentCookies_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./modules/consentCookies.js */ \"./src/js/modules/consentCookies.js\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n// элементы\r\nconst btn = document.querySelector('.form-filters__btn-show');\r\nconst filters = document.querySelector('.form-filters__filters');\r\nconst overlay = document.querySelector('.form-filters__overlay');\r\nconst sheet = document.querySelector('.form-filters__list--hide');\r\n\r\n// чтобы не навесить слушатели дважды\r\nlet swipeInitialized = false;\r\n\r\nfunction initSwipeOnce() {\r\n  if (swipeInitialized) return;\r\n  // проверим, что нужные ноды есть в DOM\r\n  if (!document.querySelector('.form-filters')\r\n    || !overlay || !filters || !sheet) return;\r\n\r\n  // ВАЖНО: передаём 5 аргументов (последний — коллбэк onClose)\r\n  (0,_modules_swipeToClose_js__WEBPACK_IMPORTED_MODULE_1__.enableSwipeToClose)(\r\n    '.form-filters', // main (родитель для всех частей)\r\n    '.form-filters__overlay', // overlay (тёмный фон)\r\n    '.form-filters__filters', // wrapper (fixed-контейнер полноэкранный)\r\n    '.form-filters__list--hide', // inner (сама нижняя шторка, которую тянем)\r\n    () => {\r\n      (0,_modules_helpers_startScroll_js__WEBPACK_IMPORTED_MODULE_3__.startScroll)();\r\n    }\r\n  );\r\n\r\n  swipeInitialized = true;\r\n}\r\n\r\n// Инициализация один раз на старте\r\ninitSwipeOnce();\r\n\r\n// Инициализация печать и удаление слов\r\n(0,_modules_typeline_js__WEBPACK_IMPORTED_MODULE_2__.initTypeLine)('.typeline', {\r\n  deleteDelay: 80,\r\n  typeDelay: 90,\r\n  holdBefore: 400,\r\n  holdAfter: 300\r\n});\r\n\r\n// (опционально) если вам нужно включать поведение только < 800px —\r\n// используйте брейкпоинт, но с защитой от повторной инициализации.\r\n(0,_modules_onResizeBreakpoints_js__WEBPACK_IMPORTED_MODULE_0__.onResizeBreakpoints)({\r\n  800: () => {\r\n    initSwipeOnce();\r\n  }\r\n});\r\n\r\n// Кнопка «Фильтры проектов (5)» — открываем шторку\r\nbtn?.addEventListener('click', () => {\r\n  // классы показа — как в вашей вёрстке/SCSS\r\n  document.querySelector('.form-filters')?.classList.add('show');\r\n  overlay?.classList.remove('hidden');\r\n  filters?.classList.add('show');\r\n  sheet?.classList.add('show');\r\n\r\n  // блокируем скролл фона\r\n  (0,_modules_helpers_cancelScroll_js__WEBPACK_IMPORTED_MODULE_4__.cancelScroll)();\r\n});\n\n//# sourceURL=webpack://start_template_2022/./src/js/main.js?");

/***/ }),

/***/ "./src/js/modules/animationGSAP.js":
/*!*****************************************!*\
  !*** ./src/js/modules/animationGSAP.js ***!
  \*****************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* global gsap, ScrollTrigger */\r\n\r\n/* GSAP animation */\r\nconst body = document.body;\r\n\r\nif (body.classList.contains('home')) {\r\n\r\n  gsap.registerPlugin(ScrollTrigger);\r\n\r\n  gsap.from(\".advantages__item\", {\r\n    scrollTrigger: {\r\n      trigger: \".advantages\",\r\n      toggleActions: \"play none none none\",\r\n      start: \"top 50%\",\r\n    }, \r\n    duration: 1.2,\r\n    y: 250,\r\n    opacity: 0,\r\n    stagger: 0.3,\r\n    ease: \"power1\",\r\n  });\r\n\r\n  gsap.from(\".infographic__item\", {\r\n    scrollTrigger: {\r\n      trigger: \".infographic\",\r\n      toggleActions: \"play none none none\",\r\n      start: \"top 60%\",\r\n    }, \r\n    duration: 1.2,\r\n    y: 200,\r\n    opacity: 0,\r\n    stagger: 0.4,\r\n    ease: \"power1\",\r\n  });\r\n}\r\n\r\nif (body.classList.contains('page-portfolio')) {\r\n\r\n  gsap.from(\".portfolio__item\", {\r\n    scrollTrigger: {\r\n      trigger: \".portfolio\",\r\n      toggleActions: \"play none none none\",\r\n      start: \"top 70%\",\r\n    }, \r\n    duration: 1.5,\r\n    y: 250,\r\n    opacity: 0,\r\n    stagger: 0.4,\r\n    ease: \"power1\",\r\n  });\r\n}\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/animationGSAP.js?");

/***/ }),

/***/ "./src/js/modules/btnEscape.js":
/*!*************************************!*\
  !*** ./src/js/modules/btnEscape.js ***!
  \*************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _helpers_startScroll_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./helpers/startScroll.js */ \"./src/js/modules/helpers/startScroll.js\");\n\r\n\r\n/* Нажатие кнопки Esc */\r\nconst headerBlock = document.querySelector('.header');\r\nconst blockMenu = document.querySelector('.header__menu');\r\n\r\ndocument.addEventListener('keydown', (event) => {\r\n  if (event.key === 'Escape') {\r\n    const sidebarFilters = document.querySelector('.form-filters__filters');\r\n    \r\n    if(sidebarFilters && sidebarFilters.classList.contains('show')){\r\n      sidebarFilters.classList.remove('show');\r\n  \r\n      (0,_helpers_startScroll_js__WEBPACK_IMPORTED_MODULE_0__.startScroll)(); // Включение скролла\r\n    }\r\n\r\n    if(blockMenu.classList.contains('show')){\r\n      blockMenu.classList.remove('show');\r\n      headerBlock.setAttribute('aria-expanded', 'false');\r\n\r\n      (0,_helpers_startScroll_js__WEBPACK_IMPORTED_MODULE_0__.startScroll)(); // Включение скролла\r\n    }\r\n  }\r\n});\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/btnEscape.js?");

/***/ }),

/***/ "./src/js/modules/btnUp.js":
/*!*********************************!*\
  !*** ./src/js/modules/btnUp.js ***!
  \*********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* Кнопка Вверх */\r\nconst btnUp = document.querySelector('.btn-up');\r\n\r\nif (btnUp) {\r\n  btnUp.addEventListener('click', (event) => {\r\n    const target = event.currentTarget;\r\n\r\n    window.scrollTo({\r\n      behavior: 'smooth',\r\n      top: 0,\r\n    });\r\n\r\n    target.classList.add('btn-up--top');\r\n  });\r\n}\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/btnUp.js?");

/***/ }),

/***/ "./src/js/modules/consentCookies.js":
/*!******************************************!*\
  !*** ./src/js/modules/consentCookies.js ***!
  \******************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\ndocument.addEventListener('DOMContentLoaded', function () {\r\n  const consentCookie = document.querySelector('.consent-cookies');\r\n  const consentKey = 'userConsent';\r\n  const consentExpirationKey = 'consentExpiration';\r\n\r\n  if (!consentCookie) return;\r\n\r\n  function showConsentBanner() {\r\n    consentCookie.classList.remove('hidden');\r\n  }\r\n\r\n  function hideConsentBanner() {\r\n    consentCookie.classList.add('hidden');\r\n  }\r\n\r\n  function isConsentExpired() {\r\n    const expirationDate = localStorage.getItem(consentExpirationKey);\r\n    if (!expirationDate) return true;\r\n    return new Date().getTime() > new Date(expirationDate).getTime();\r\n  }\r\n\r\n  function getExpirationDate(days) {\r\n    const date = new Date();\r\n    date.setDate(date.getDate() + days);\r\n    return date.toISOString();\r\n  }\r\n\r\n  // Если согласия нет или срок истёк – показываем баннер\r\n  if (!localStorage.getItem(consentKey) || isConsentExpired()) {\r\n    showConsentBanner();\r\n  }\r\n\r\n  const closeConsent = consentCookie.querySelector('.consent-close');\r\n  const acceptConsent = consentCookie.querySelector('.btn-accept');\r\n\r\n  if (closeConsent) {\r\n    closeConsent.addEventListener('click', function () {\r\n      hideConsentBanner();\r\n    });\r\n  }\r\n\r\n  if (acceptConsent) {\r\n    acceptConsent.addEventListener('click', function () {\r\n      localStorage.setItem(consentKey, 'accepted');\r\n      localStorage.setItem(consentExpirationKey, getExpirationDate(30));\r\n      hideConsentBanner();\r\n    });\r\n  }\r\n});\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/consentCookies.js?");

/***/ }),

/***/ "./src/js/modules/headerScroll.js":
/*!****************************************!*\
  !*** ./src/js/modules/headerScroll.js ***!
  \****************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _helpers_getTop_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./helpers/getTop.js */ \"./src/js/modules/helpers/getTop.js\");\n\r\n\r\n/* Условие для элементов при прокрутке */\r\nconst headerBlock = document.querySelector('.header');\r\nconst btnUp = document.querySelector('.btn-up');\r\nconst offsetBtnUp = 1000;\r\nlet offset = 0;\r\n\r\nwindow.addEventListener('scroll', function () {\r\n  const scrolled = (0,_helpers_getTop_js__WEBPACK_IMPORTED_MODULE_0__.getTop)();\r\n  const scrollUp = scrolled - offset;\r\n  if (headerBlock) {\r\n\r\n    if (scrollUp > 0) {\r\n      headerBlock.classList.add('header--hide');\r\n      headerBlock.classList.add('header--scroll');\r\n    } else {\r\n      headerBlock.classList.remove('header--hide');\r\n    }\r\n\r\n    if (scrolled > 10) {\r\n      headerBlock.classList.add('header--scroll');\r\n    } else {\r\n      headerBlock.classList.remove('header--scroll');\r\n    }\r\n  }\r\n  \r\n  offset = scrolled;\r\n\r\n  if (btnUp) {\r\n    if (scrolled > offsetBtnUp) {\r\n      btnUp.classList.add('btn-up--show');\r\n    } else {\r\n      btnUp.classList.remove('btn-up--show');\r\n      btnUp.classList.remove('btn-up--top');\r\n    }\r\n  }\r\n});\r\n\r\nif ((0,_helpers_getTop_js__WEBPACK_IMPORTED_MODULE_0__.getTop)() > 0) {\r\n  headerBlock.classList.add('header--scroll');\r\n}\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/headerScroll.js?");

/***/ }),

/***/ "./src/js/modules/helpers/cancelScroll.js":
/*!************************************************!*\
  !*** ./src/js/modules/helpers/cancelScroll.js ***!
  \************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"cancelScroll\": () => (/* binding */ cancelScroll)\n/* harmony export */ });\n/* Функции для отмены прокрутки документа */\r\nconst cancelScroll = () => {\r\n  const y = window.scrollY;\r\n  document.documentElement.style.scrollBehavior = 'auto';\r\n  document.body.dataset.scrollY = y;\r\n  document.body.classList.add('scroll-lock');\r\n  document.body.style.top = `-${y}px`;\r\n};\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/helpers/cancelScroll.js?");

/***/ }),

/***/ "./src/js/modules/helpers/getTop.js":
/*!******************************************!*\
  !*** ./src/js/modules/helpers/getTop.js ***!
  \******************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"getTop\": () => (/* binding */ getTop)\n/* harmony export */ });\n/* Функция для высоты прокрутки */\r\nconst getTop = function getTop() {\r\n  return window.scrollY || document.documentElement.scrollTop;\r\n};\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/helpers/getTop.js?");

/***/ }),

/***/ "./src/js/modules/helpers/smoothScrollTo.js":
/*!**************************************************!*\
  !*** ./src/js/modules/helpers/smoothScrollTo.js ***!
  \**************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"smoothScrollTo\": () => (/* binding */ smoothScrollTo)\n/* harmony export */ });\n/* Плавная прокрутка при переходе по якорной ссылке */\r\nconst smoothScrollTo = (targetPosition, duration = 500) => {\r\n  const start = window.scrollY; // Начальная позиция прокрутки\r\n  const distance = targetPosition - start; // Дистанция до цели (может быть отрицательной, если прокрутка вверх)\r\n  let startTime = null;\r\n\r\n  // Функция для плавного эффекта (easing)\r\n  function ease(t, b, c, d) {\r\n    t /= d / 2;\r\n    if (t < 1) return c / 2 * t * t + b;\r\n    t--;\r\n    return -c / 2 * (t * (t - 2) - 1) + b;\r\n  }\r\n\r\n  // Функция анимации\r\n  function animation(currentTime) {\r\n    if (!startTime) startTime = currentTime;\r\n\r\n    const timeElapsed = currentTime - startTime;\r\n    const run = ease(timeElapsed, start, distance, duration);\r\n\r\n    window.scrollTo(0, run);\r\n\r\n    // Продолжаем анимацию до завершения\r\n    if (timeElapsed < duration) {\r\n      requestAnimationFrame(animation);\r\n    } else {\r\n      // Коррекция окончательной позиции, если анимация завершена не точно\r\n      window.scrollTo(0, targetPosition);\r\n    }\r\n  }\r\n\r\n  requestAnimationFrame(animation); // Запуск анимации\r\n};\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/helpers/smoothScrollTo.js?");

/***/ }),

/***/ "./src/js/modules/helpers/startScroll.js":
/*!***********************************************!*\
  !*** ./src/js/modules/helpers/startScroll.js ***!
  \***********************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"startScroll\": () => (/* binding */ startScroll)\n/* harmony export */ });\n/* Функции для включения прокрутки документа */\r\nconst startScroll = () => {\r\n  const b = document.body;\r\n\r\n  // 1) достаём сохранённую позицию\r\n  let y = 0;\r\n  if (b.dataset.scrollY) {\r\n    y = parseInt(b.dataset.scrollY, 10) || 0;\r\n  } else if (b.style.top) {\r\n    const n = parseInt(b.style.top, 10); // \"-123px\" -> -123\r\n    y = Number.isNaN(n) ? 0 : -n; // -> 123\r\n  }\r\n\r\n  // 2) снимаем ВСЕ фиксации\r\n  b.classList.remove('scroll-lock');\r\n  b.style.position = '';\r\n  b.style.top = '';\r\n  b.style.left = '';\r\n  b.style.right = '';\r\n  b.style.width = '';\r\n  // на всякий случай, если где-то ставили\r\n  b.style.overflow = '';\r\n  b.style.overflowY = '';\r\n\r\n  // 3) возвращаем пользователя туда, где был\r\n  window.scrollTo(0, y);\r\n\r\n  // 4) возвращаем плавность скролла, если отключали\r\n  requestAnimationFrame(() => {\r\n    document.documentElement.style.scrollBehavior = '';\r\n  });\r\n};\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/helpers/startScroll.js?");

/***/ }),

/***/ "./src/js/modules/menu.js":
/*!********************************!*\
  !*** ./src/js/modules/menu.js ***!
  \********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _helpers_cancelScroll_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./helpers/cancelScroll.js */ \"./src/js/modules/helpers/cancelScroll.js\");\n/* harmony import */ var _helpers_startScroll_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./helpers/startScroll.js */ \"./src/js/modules/helpers/startScroll.js\");\n\r\n\r\n\r\nconst headerBlock = document.querySelector('.header');\r\nconst blockMenu = document.querySelector('.header__menu');\r\nconst openMenu = document.querySelector('.open-menu');\r\nconst closeMenu = document.querySelector('.close-menu');\r\n\r\n/* Кнопки Показать/Скрыть меню на мобильных */\r\nopenMenu.addEventListener('click', function() {\r\n  blockMenu.classList.add('show');\r\n  headerBlock.setAttribute('aria-expanded', 'true');\r\n\r\n  (0,_helpers_cancelScroll_js__WEBPACK_IMPORTED_MODULE_0__.cancelScroll)(); // Отключение скролла\r\n});\r\n\r\ncloseMenu.addEventListener('click', function() {\r\n  blockMenu.classList.remove('show');\r\n  headerBlock.setAttribute('aria-expanded', 'false');\r\n\r\n  (0,_helpers_startScroll_js__WEBPACK_IMPORTED_MODULE_1__.startScroll)(); // Включение скролла\r\n});\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/menu.js?");

/***/ }),

/***/ "./src/js/modules/onResizeBreakpoints.js":
/*!***********************************************!*\
  !*** ./src/js/modules/onResizeBreakpoints.js ***!
  \***********************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"onResizeBreakpoints\": () => (/* binding */ onResizeBreakpoints)\n/* harmony export */ });\nconst onResizeBreakpoints = (breakpoints, delay = 500) => {\r\n  const prevMatches = {};\r\n  let resizeTimeout = null;\r\n\r\n  function checkBreakpoints() {\r\n    const width = window.innerWidth;\r\n\r\n    Object.entries(breakpoints).forEach(([key, callback]) => {\r\n      const bp = parseInt(key, 10);\r\n      const isMatched = width < bp;\r\n\r\n      if (isMatched && !prevMatches[bp]) {\r\n        callback();\r\n      }\r\n\r\n      prevMatches[bp] = isMatched;\r\n    });\r\n  }\r\n\r\n  function handleResize() {\r\n    clearTimeout(resizeTimeout);\r\n    resizeTimeout = setTimeout(checkBreakpoints, delay);\r\n  }\r\n\r\n  // Проверка при загрузке\r\n  checkBreakpoints();\r\n\r\n  window.addEventListener('resize', handleResize);\r\n};\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/onResizeBreakpoints.js?");

/***/ }),

/***/ "./src/js/modules/showMobileFilters.js":
/*!*********************************************!*\
  !*** ./src/js/modules/showMobileFilters.js ***!
  \*********************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _helpers_startScroll_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./helpers/startScroll.js */ \"./src/js/modules/helpers/startScroll.js\");\n/* harmony import */ var _helpers_cancelScroll_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./helpers/cancelScroll.js */ \"./src/js/modules/helpers/cancelScroll.js\");\n\r\n\r\n\r\n/* Показать фильтры на мобильных экранах */\r\nconst formFilters = document.querySelector('.form-filters');\r\n\r\nif(formFilters) {\r\n\r\n  const sidebarFilters = formFilters.querySelector('.form-filters__filters');\r\n  const sidebarOverlay = formFilters.querySelector('.form-filters__overlay');\r\n  const sidebarList = formFilters.querySelector('.form-filters__list--hide');\r\n  const btnShowFilters = formFilters.querySelector('.form-filters__btn-show');\r\n\r\n  if(btnShowFilters) {\r\n    btnShowFilters.addEventListener('click', function (event) {\r\n      event.preventDefault();\r\n      sidebarFilters.classList.add('show');\r\n      sidebarOverlay.classList.remove('hidden');\r\n  \r\n      setTimeout(() => { sidebarList.classList.add('show'); }, 200);\r\n  \r\n      (0,_helpers_cancelScroll_js__WEBPACK_IMPORTED_MODULE_1__.cancelScroll)(); // Отключение скролла\r\n    });\r\n  }\r\n\r\n  if(sidebarOverlay) {\r\n    sidebarOverlay.addEventListener('click', function (event) {\r\n      event.preventDefault();\r\n      sidebarFilters.classList.remove('show');\r\n      sidebarList.classList.remove('show');\r\n      sidebarOverlay.classList.add('hidden');\r\n  \r\n      (0,_helpers_startScroll_js__WEBPACK_IMPORTED_MODULE_0__.startScroll)(); // Включение скролла\r\n    });\r\n  }\r\n}\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/showMobileFilters.js?");

/***/ }),

/***/ "./src/js/modules/sidebar.js":
/*!***********************************!*\
  !*** ./src/js/modules/sidebar.js ***!
  \***********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* global hcSticky */\r\n\r\n/* Липкий сайдбар */\r\nconst wrapSidebars = document.querySelectorAll('.article__sidebar');\r\nconst stickySidebar = document.querySelector('.sticky-sidebar');\r\n\r\nif (wrapSidebars.length && stickySidebar) {\r\n  wrapSidebars.forEach(wrapSidebar => {\r\n    new hcSticky(stickySidebar, {\r\n      stickTo: wrapSidebar,\r\n      top: 56,\r\n      bottomEnd: true,\r\n      followScroll: false,\r\n      responsive: {\r\n        800: {\r\n          disable: true\r\n        }\r\n      }\r\n    });\r\n  });\r\n}\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/sidebar.js?");

/***/ }),

/***/ "./src/js/modules/swipeToClose.js":
/*!****************************************!*\
  !*** ./src/js/modules/swipeToClose.js ***!
  \****************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"enableSwipeToClose\": () => (/* binding */ enableSwipeToClose)\n/* harmony export */ });\nfunction enableSwipeToClose(\r\n  mainSel,\r\n  overlaySel,\r\n  wrapperSel,\r\n  innerSel,\r\n  onCloseArg // может быть чем угодно\r\n) {\r\n  // ЖЁСТКАЯ ЗАЩИТА: даже если передали не функцию — не упадём\r\n  const onClose = typeof onCloseArg === 'function' ? onCloseArg : () => {};\r\n\r\n  const main = document.querySelector(mainSel);\r\n  const overlay = main?.querySelector(overlaySel) || document.querySelector(overlaySel);\r\n  const wrapper = main?.querySelector(wrapperSel) || document.querySelector(wrapperSel);\r\n  const inner = main?.querySelector(innerSel) || document.querySelector(innerSel);\r\n\r\n  if (!main || !overlay || !wrapper || !inner) return { destroy() {} };\r\n\r\n  const isScreenSmall = () => window.innerWidth < 800;\r\n  const threshold = 50;\r\n\r\n  let startY = 0;\r\n  let currentY = 0;\r\n  let translateY = 0;\r\n  let dragging = false;\r\n\r\n  function resetPos() {\r\n    inner.style.transition = 'transform 0.2s ease';\r\n    inner.style.transform = 'translateY(0)';\r\n    setTimeout(() => {\r\n      inner.style.transition = '';\r\n      inner.style.transform = '';\r\n    }, 200);\r\n  }\r\n\r\n  function closeSheet() {\r\n    inner.classList.remove('show');\r\n    wrapper.classList.remove('show');\r\n    overlay.classList.add('hidden');\r\n    // Важно: вызываем ЗАЩИЩЁННЫЙ коллбэк\r\n    onClose();\r\n  }\r\n\r\n  function onTouchStart(e) {\r\n    if (!isScreenSmall()) return;\r\n    if (inner.scrollTop > 0) { dragging = false; return; }\r\n    startY = e.touches[0].clientY;\r\n    currentY = startY;\r\n    translateY = 0;\r\n    dragging = true;\r\n    inner.classList.add('is-dragging');\r\n  }\r\n\r\n  function onTouchMove(e) {\r\n    if (!isScreenSmall() || !dragging) return;\r\n    currentY = e.touches[0].clientY;\r\n    translateY = currentY - startY;\r\n\r\n    if (translateY > 0) {\r\n      e.preventDefault(); // чтобы не было pull-to-refresh\r\n      inner.style.transform = `translateY(${translateY}px)`;\r\n    } else {\r\n      dragging = false;\r\n      inner.classList.remove('is-dragging');\r\n      resetPos();\r\n    }\r\n  }\r\n\r\n  function onTouchEnd() {\r\n    if (!isScreenSmall() || !dragging) return;\r\n    if (translateY > threshold) closeSheet();\r\n    resetPos();\r\n    startY = currentY = translateY = 0;\r\n    dragging = false;\r\n    inner.classList.remove('is-dragging');\r\n  }\r\n\r\n  inner.addEventListener('touchstart', onTouchStart, { passive: false });\r\n  inner.addEventListener('touchmove', onTouchMove, { passive: false });\r\n  inner.addEventListener('touchend', onTouchEnd, { passive: false });\r\n  overlay.addEventListener('click', closeSheet);\r\n\r\n  // Возвращаем destroy на всякий\r\n  return {\r\n    destroy() {\r\n      inner.removeEventListener('touchstart', onTouchStart);\r\n      inner.removeEventListener('touchmove', onTouchMove);\r\n      inner.removeEventListener('touchend', onTouchEnd);\r\n      overlay.removeEventListener('click', closeSheet);\r\n    }\r\n  };\r\n}\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/swipeToClose.js?");

/***/ }),

/***/ "./src/js/modules/swiper.js":
/*!**********************************!*\
  !*** ./src/js/modules/swiper.js ***!
  \**********************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* global Swiper */\r\n\r\n/* Swiper related Project */\r\nnew Swiper('.swiper-works', {\r\n  spaceBetween: 10,\r\n  touchRatio: 1,\r\n  observer: true,\r\n  observeParents: true,\r\n  loop: true,\r\n  speed: 1000,\r\n\r\n  autoplay: {\r\n    delay: 5000,\r\n  },\r\n\r\n  navigation: {\r\n    nextEl: '.swiper-button-next',\r\n    prevEl: '.swiper-button-prev',\r\n  },\r\n\r\n  pagination: {\r\n    el: '.swiper-pagination',\r\n    clickable: true,\r\n  },\r\n\r\n  breakpoints: {\r\n    320: { \r\n      slidesPerView: 1,\r\n      centeredSlides: true,\r\n    }, \r\n    576: { \r\n      slidesPerView: 2,\r\n      centeredSlides: false,\r\n    },\r\n    992: { \r\n      slidesPerView: 3,\r\n      centeredSlides: true,\r\n    }, \r\n  },\r\n});\r\n\r\n/* Swiper related Examples */\r\nnew Swiper('.swiper-examples', {\r\n  spaceBetween: 16,\r\n  touchRatio: 1,\r\n  observer: true,\r\n  observeParents: true,\r\n  loop: true,\r\n  speed: 1500,\r\n\r\n  navigation: {\r\n    nextEl: '.examples__next',\r\n    prevEl: '.examples__prev',\r\n  },\r\n\r\n  breakpoints: {\r\n    320: { \r\n      slidesPerView: 1,\r\n      centeredSlides: true,\r\n    }, \r\n    800: { \r\n      slidesPerView: 2,\r\n      centeredSlides: false,\r\n    },\r\n    1200: { \r\n      slidesPerView: 3,\r\n      centeredSlides: true,\r\n    }, \r\n  },\r\n});\r\n\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/swiper.js?");

/***/ }),

/***/ "./src/js/modules/toc.js":
/*!*******************************!*\
  !*** ./src/js/modules/toc.js ***!
  \*******************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _helpers_smoothScrollTo_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./helpers/smoothScrollTo.js */ \"./src/js/modules/helpers/smoothScrollTo.js\");\n\r\n\r\n/* Содержимое статьи TOC */\r\nconst tocMain = document.querySelector('.toc-main'); \r\n\r\n// Флаг для блокировки множественного скролла\r\nlet isScrolling = false;\r\nconst tocItems = [];\r\n\r\nfunction updateActiveLink() {\r\n  if (isScrolling) return; // Прерывание, если идёт программная прокрутка\r\n\r\n  let index = tocItems.length;\r\n  const scrollPosition = window.scrollY + window.innerHeight * 0.3; // Позиция середины экрана\r\n\r\n  // Проверка, находится ли пользователь выше первого заголовка\r\n  if (scrollPosition < tocItems[0].header.offsetTop) {\r\n    index = 0; // Активен первый элемент, если мы выше первого заголовка\r\n  } else {\r\n    // Поиск активного заголовка, попавшего в середину экрана\r\n    tocItems.forEach((item, i) => {\r\n      if (item.header.offsetTop <= scrollPosition) {\r\n        index = i;\r\n      }\r\n    });\r\n  }\r\n\r\n  // Убираем 'active' класс у всех элементов оглавления\r\n  tocItems.forEach(item => {\r\n    item.tocItem.classList.remove('active');\r\n    \r\n    // Восстанавливаем ссылки внутри .toc__item\r\n    const tocLink = item.tocItem.querySelector('span');\r\n    if (tocLink) {\r\n      const originalLink = document.createElement('a');\r\n      originalLink.href = `#${item.header.id}`;\r\n      originalLink.textContent = item.header.textContent;\r\n      originalLink.classList.add('toc__link');\r\n      tocLink.replaceWith(originalLink);\r\n    }\r\n  });\r\n\r\n  // Обновляем активный элемент оглавления\r\n  tocItems.forEach(item => {\r\n    item.tocItem.classList.remove('active');\r\n  });\r\n\r\n  // Добавляем 'active' класс к текущему элементу\r\n  if (tocItems[index]) {\r\n    tocItems[index].tocItem.classList.add('active');\r\n  }\r\n}\r\n\r\n\r\nif (tocMain) {\r\n  const article = document.querySelector('.article');\r\n  const headers = article.querySelectorAll('.article h2, .article h3, .article h4, .article h5');\r\n  const output = document.createDocumentFragment();\r\n  const ul = document.createElement('ul');\r\n  const tocBlock = tocMain.querySelector('.toc__block');\r\n  ul.classList.add('toc__list');\r\n  output.appendChild(ul);\r\n\r\n  // Генерация оглавления\r\n  headers.forEach(function (item, index) {\r\n    // Пропуск заголовков с классом 'no-toc'\r\n    if (!item.classList.contains('no-toc')) {\r\n      const li = document.createElement('li');\r\n      const link = document.createElement('a');\r\n      li.classList.add('toc__item');\r\n\r\n      if (item.id === '') {\r\n        item.id = 'heading-id-' + index; // Присвоение ID заголовкам\r\n      }\r\n\r\n      link.href = '#' + item.id;\r\n      link.textContent = item.textContent;\r\n      link.classList.add('toc__link');\r\n      li.appendChild(link);\r\n      ul.appendChild(li);\r\n\r\n      tocItems.push({ header: item, tocItem: li });\r\n\r\n      // Обработка кликов по элементам оглавления\r\n      link.addEventListener('click', function (event) {\r\n        event.preventDefault();\r\n\r\n        if (isScrolling) return; // Блокируем повторный скролл\r\n\r\n        const targetId = this.getAttribute('href').substring(1);\r\n        const targetElement = document.getElementById(targetId);\r\n\r\n        if (targetElement) {\r\n          const offsetFromTop = targetElement.getBoundingClientRect().top + window.scrollY - 24; // Учитываем отступ\r\n\r\n          isScrolling = true;\r\n\r\n          // Используем кастомную функцию плавной прокрутки\r\n          (0,_helpers_smoothScrollTo_js__WEBPACK_IMPORTED_MODULE_0__.smoothScrollTo)(offsetFromTop, 1000); // 1000 - длительность анимации в миллисекундах\r\n\r\n          // Увеличиваем время ожидания для длинных страниц\r\n          setTimeout(() => { \r\n            isScrolling = false;\r\n            updateActiveLink();\r\n          }, 500); // Дольше для более длинных страниц\r\n        }\r\n      });\r\n    }\r\n  });\r\n\r\n  // Вставляем оглавление после заголовка оглавления\r\n  tocBlock.prepend(output);\r\n\r\n  // Обработка при загрузке страницы\r\n  updateActiveLink();\r\n\r\n  // Обработка прокрутки страницы\r\n  window.addEventListener('scroll', updateActiveLink);\r\n\r\n  /* Скрыть/показать элементы Содержания статьи */\r\n  const tocShow = tocMain.querySelector('.toc__show');\r\n\r\n  const toggleTOC = function (evt) {\r\n    if (window.innerWidth < 1000) {\r\n      evt.target.classList.toggle('hide');\r\n      tocBlock.classList.toggle('hidden');\r\n    }\r\n  };\r\n\r\n  const hiddenTOC = () => { \r\n    tocShow.addEventListener('click', toggleTOC);\r\n    \r\n    if (window.innerWidth > 1000) {\r\n      tocShow.classList.remove('hide');\r\n      tocBlock.classList.remove('hidden');\r\n    } else {\r\n      tocShow.classList.add('hide');\r\n      tocBlock.classList.add('hidden');\r\n    }\r\n  };\r\n\r\n  hiddenTOC();\r\n\r\n  window.addEventListener('resize', function () {\r\n    setTimeout(hiddenTOC, 1000);\r\n  });\r\n}\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/toc.js?");

/***/ }),

/***/ "./src/js/modules/typeline.js":
/*!************************************!*\
  !*** ./src/js/modules/typeline.js ***!
  \************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

eval("__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"initTypeLine\": () => (/* binding */ initTypeLine)\n/* harmony export */ });\n// src/js/typeline.js\r\nfunction initTypeLine(selector = '.typeline', opts = {}) {\r\n  const els = Array.from(document.querySelectorAll(selector));\r\n  if (!els.length) return;\r\n\r\n  const defaults = {\r\n    deleteDelay: 80, // мс между удалениями букв\r\n    typeDelay: 90, // мс между вводами букв\r\n    startDelay: 3000, // мс ПЕРЕД ПЕРВЫМ действием (по запросу: 3s)\r\n    holdAfter: 300, // мс пауза перед началом набора (после полного удаления)\r\n    afterTypeDelay: 2000,// мс ПОСЛЕ завершения набора (по запросу: 2s)\r\n    loop: true, // зациклить анимацию\r\n    onceInViewport: true // запускать при первом появлении\r\n  };\r\n  const cfg = { ...defaults, ...opts };\r\n\r\n  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;\r\n\r\n  const sleep = (ms) => new Promise(r => setTimeout(r, ms));\r\n\r\n  const run = async (el) => {\r\n    const baseFrom = (el.getAttribute('data-from') || '').trim();\r\n    const baseTo = (el.getAttribute('data-to') || '').trim();\r\n    if (!baseFrom || !baseTo) return;\r\n\r\n    // При уменьшенной анимации — мгновенная замена и без цикла\r\n    if (reduceMotion) {\r\n      el.textContent = baseTo;\r\n      return;\r\n    }\r\n\r\n    // Перед самым первым действием\r\n    await sleep(cfg.startDelay);\r\n\r\n    let from = baseFrom;\r\n    let to = baseTo;\r\n\r\n    // Бесконечный или однократный цикл\r\n    const doCycle = async () => {\r\n      // Удаление по одной букве (с конца)\r\n      while (from.length > 0) {\r\n        from = from.slice(0, -1);\r\n        el.textContent = from;\r\n        await sleep(cfg.deleteDelay);\r\n      }\r\n\r\n      // Пауза перед набором\r\n      await sleep(cfg.holdAfter);\r\n\r\n      // Набор по одной букве (с начала)\r\n      let i = 0;\r\n      while (i < to.length) {\r\n        el.textContent = to.slice(0, i + 1);\r\n        i++;\r\n        await sleep(cfg.typeDelay);\r\n      }\r\n\r\n      // Пауза после завершения набора\r\n      await sleep(cfg.afterTypeDelay);\r\n    };\r\n\r\n    if (cfg.loop) {\r\n      // Бесконечно меняем местами from/to\r\n      // Начинаем с удаления \"Wordpress\" и набора \"Frontend\"\r\n      // затем наоборот, и так далее\r\n      while (true) {\r\n        // цикл: from -> \"\" -> to\r\n        await doCycle();\r\n        // Меняем роли\r\n        [from, to] = [to, (from === '' ? baseFrom : baseFrom)];\r\n        // Подготовим from для следующего круга (текущее слово на экране — это 'from' следующей итерации)\r\n        // Т.е. на экране сейчас 'to', значит в след. цикле нужно удалить 'to' и напечатать противоположное:\r\n        // поэтому делаем:\r\n        const shown = el.textContent.trim();\r\n        from = shown; // будем удалять текущее слово\r\n        to = (shown === baseFrom) ? baseTo : baseFrom; // печатать противоположное\r\n      }\r\n    } else {\r\n      await doCycle();\r\n    }\r\n  };\r\n\r\n  const start = (el) => {\r\n    // Если уже инициализировали (простая защита от повторного запуска)\r\n    if (el.__typelineStarted) return;\r\n    el.__typelineStarted = true;\r\n    run(el);\r\n  };\r\n\r\n  if (cfg.onceInViewport) {\r\n    const io = new IntersectionObserver((entries) => {\r\n      entries.forEach(entry => {\r\n        if (entry.isIntersecting) {\r\n          start(entry.target);\r\n          io.unobserve(entry.target);\r\n        }\r\n      });\r\n    }, { threshold: 0.3 });\r\n    els.forEach(el => io.observe(el));\r\n  } else {\r\n    els.forEach(start);\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://start_template_2022/./src/js/modules/typeline.js?");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/js/main.js");
/******/ 	
/******/ })()
;