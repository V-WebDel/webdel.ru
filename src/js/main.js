'use strict';

const body = document.body;
const headerBlock = document.querySelector('.header');
const blockMenu = document.querySelector('.header__menu');
const openMenu = document.querySelector('.open-menu');
const closeMenu = document.querySelector('.close-menu');


/* Кнопки Показать/Скрыть меню на мобильных */
openMenu.addEventListener('click', function() {
  blockMenu.classList.add('show');
  headerBlock.setAttribute('aria-expanded', 'true');

  cancelScroll(); // Отключение скролла
});

closeMenu.addEventListener('click', function() {
  blockMenu.classList.remove('show');
  headerBlock.setAttribute('aria-expanded', 'false');

  startScroll(); // Включение скролла
});


/* Нажатие кнопки Esc */
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const sidebarFilters = document.querySelector('.form-filters__filters');
    
    if(sidebarFilters && sidebarFilters.classList.contains('show')){
      sidebarFilters.classList.remove('show');
  
      startScroll(); // Включение скролла
    }

    if(blockMenu.classList.contains('show')){
      blockMenu.classList.remove('show');
      headerBlock.setAttribute('aria-expanded', 'false');

      startScroll(); // Включение скролла
    }
  }
});


/* Функции для модальных окон и отмена прокрутки документа */
const cancelScroll = () => {
  let scrollY = document.documentElement.style.getPropertyValue('--scroll-y');

  body.style.position = 'fixed';
  body.style.top = `-${scrollY}`;
  body.style.overflowY = `hidden`;
};

const startScroll = () => {
  let scrollY = body.style.top;

  body.style.position = '';
  body.style.top = '';
  body.style.overflowY = ``;

  window.scrollTo(0, parseInt(scrollY || '0') * -1);
};

window.addEventListener('scroll', () => {
  document.documentElement.style.setProperty(
    '--scroll-y',
    `${window.scrollY}px`
  );
});


/* Кнопка Вверх */
const btnUp = document.querySelector('.btn-up');
const offsetBtnUp = 1000;

if (btnUp) {
  btnUp.addEventListener('click', (event) => {
    let target = event.currentTarget;

    window.scrollTo({
      behavior: 'smooth',
      top: 0,
    });

    target.classList.add('btn-up--top');
  });
}


/* Функция для высоты прокрутки */
let getTop = function getTop() {
  return window.pageYOffset || document.documentElement.scrollTop;
};


/* Условие для элементов при прокрутке */
let offset = 0;

window.addEventListener('scroll', function () {
  let scrolled = getTop();
  let scrollUp = scrolled - offset;

  if (scrollUp > 0) {
    if (headerBlock) {
      headerBlock.classList.add('header--hide');
      headerBlock.classList.add('header--scroll');
    }
  } else {
    if (headerBlock) {
      headerBlock.classList.remove('header--hide');
    } 
  }

  if (scrolled > 10) {
    if (headerBlock) {
      headerBlock.classList.add('header--scroll');
    }
  } else {
    if (headerBlock) {
      headerBlock.classList.remove('header--scroll');
    }
  }

  offset = scrolled;


  if (scrolled > offsetBtnUp) {
    if (btnUp) {
      btnUp.classList.add('btn-up--show');
    }
  } else {
    if (btnUp) {
      btnUp.classList.remove('btn-up--show');
      btnUp.classList.remove('btn-up--top');
    }
  }
});

if (getTop() > 0) {
  headerBlock.classList.add('header--scroll');
}


/* Блоки изображений макета на странице Проект */
const projectDesigns = document.querySelectorAll('.project__design');

if (projectDesigns.length > 0) {

  window.onload = function(){

    projectDesigns.forEach(item => {
      const itemWrapHeight = item.querySelector('.project__image').clientHeight;
      
      const itemBtnUp = item.querySelector('.project__btn--up');
      const itemBtnDown = item.querySelector('.project__btn--down');

      const itemImage = item.querySelector('img');
      const itemImageClient = itemImage.getBoundingClientRect();
      const itemImageHeight = itemImageClient.height;


      let startPos = 0;
      let motion = null;
      let motionOver = null;

      function motionUp() {
        if(startPos <= 0) {
          startPos = startPos + 1;
          itemImage.style.transform = `translateY(${startPos}px)`;
        }
      }

      function motionDown() {
        if(Math.abs(startPos) <= (itemImageHeight - itemWrapHeight)) {
          startPos = startPos - 1;
          itemImage.style.transform = `translateY(${startPos}px)`;
        }
      }

      itemBtnUp.addEventListener('mousedown', (event) => {
        event.preventDefault();
        motion = setInterval(motionUp, 5);
      });
      itemBtnUp.addEventListener('mouseup', () => {
        clearInterval(motion);
      });

      itemBtnDown.addEventListener('mousedown', (event) => {
        event.preventDefault();
        motion = setInterval(motionDown, 5);
      });
      itemBtnDown.addEventListener('mouseup', () => {
        clearInterval(motion);
      });

      itemBtnUp.addEventListener('mouseover', (event) => {
        event.preventDefault();
        motionOver = setInterval(motionUp, 5);
      });
      itemBtnUp.addEventListener('mouseout', () => {
        clearInterval(motionOver);
      });

      itemBtnDown.addEventListener('mouseover', (event) => {
        event.preventDefault();
        motionOver = setInterval(motionDown, 5);
      });
      itemBtnDown.addEventListener('mouseout', () => {
        clearInterval(motionOver);
      });
    });
  
  };
}


/* Показать фильтры на мобильных экранах */
const formFilters = document.querySelector('.form-filters')

if(formFilters) {

  const sidebarFilters = formFilters.querySelector('.form-filters__filters');
  const sidebarOverlay = formFilters.querySelector('.form-filters__overlay');
  const sidebarEdge = formFilters.querySelector('.form-filters__edge');
  const sidebarList = formFilters.querySelector('.form-filters__list--hide');
  const btnShowFilters = formFilters.querySelector('.form-filters__btn-show');

  if(btnShowFilters) {
    btnShowFilters.addEventListener('click', function (event) {
      event.preventDefault();
      sidebarFilters.classList.add('show');
  
      setTimeout(() => {  sidebarList.classList.add('show'); }, 200);
  
      cancelScroll(); // Отключение скролла
    });
  }

  if(sidebarOverlay) {
    sidebarOverlay.addEventListener('click', function (event) {
      event.preventDefault();
      sidebarFilters.classList.remove('show');
  
      startScroll(); // Включение скролла
    });
  }

  if(sidebarOverlay) {
    sidebarEdge.addEventListener('click', function () {
      sidebarFilters.classList.remove('show');
      sidebarList.classList.remove('show');
  
      startScroll(); // Включение скролла
    });
  }
}


/* GSAP animation */
/* gsap, ScrollTrigger */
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


/* Swiper related project */
/* Swiper */
let swiper_works = new Swiper('.swiper-works', {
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


/* Маска для поля телефон (защита от "дурака") подмена +7 - 8 */
const inputPhones = document.querySelectorAll('input[type=tel]');

if(inputPhones.length > 0) {

  inputPhones.forEach(input => {

    input.addEventListener('input', ()=> {
      let phoneMaskOutput = phoneMask(input.value);
      input.value = phoneMaskOutput.str;
    });

  });

  function phoneMask(str) { //Функция для автозаполнения поля 
    let outputStr = '';
    let strNum = str.replace(/[^0-9]/gim, '');

    let literalPattern = /[0\*]/;
    let numberPattern = /[0-9]/;

    let mask = ['+7 (000) 000 - 0000', '8 (000) 000 - 0000'];
    let maskType = 0;
    let maxLength = 19;

    if (strNum.length >= 1 && strNum[0] == 8) {
      str = str.replace(/^8/, '7');
    }

    for (var strIndex = 0, maskIndex = 0; maskIndex < mask[maskType].length; ) {
      if (maskIndex >= str.length) break;

      if (
        mask[maskType][maskIndex] == '0' &&
        str[strIndex].match(numberPattern) == null
      )
        break;

      while (mask[maskType][maskIndex].match(literalPattern) == null) {
        if (str[strIndex] == mask[maskType][maskIndex]) break;

        outputStr += mask[maskType][maskIndex++];
      }

      outputStr += str[strIndex++];
      maskIndex++;
    }

    return {
      str: outputStr,
      maxLength: maxLength,
      curLength: str.replace(/[^0-9]/gim, '').length,
    };
  }
}


/* Плавная прокрутка при переходе по якорной ссылке */
const smoothScrollTo = (targetPosition, duration = 500) => {
  const start = window.scrollY; // Начальная позиция прокрутки
  const distance = targetPosition - start; // Дистанция до цели (может быть отрицательной, если прокрутка вверх)
  let startTime = null;

  // Функция для плавного эффекта (easing)
  function ease(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }

  // Функция анимации
  function animation(currentTime) {
    if (!startTime) startTime = currentTime;

    const timeElapsed = currentTime - startTime;
    const run = ease(timeElapsed, start, distance, duration);

    window.scrollTo(0, run);

    // Продолжаем анимацию до завершения
    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    } else {
      // Коррекция окончательной позиции, если анимация завершена не точно
      window.scrollTo(0, targetPosition);
    }
  }

  requestAnimationFrame(animation); // Запуск анимации
};


/* Содержимое статьи TOC */
const tocMain = document.querySelector('.toc-main'); 

// Флаг для блокировки множественного скролла
let isScrolling = false;
const tocItems = [];

function updateActiveLink() {
  if (isScrolling) return; // Прерывание, если идёт программная прокрутка

  let index = tocItems.length;
  const scrollPosition = window.scrollY + window.innerHeight * 0.3; // Позиция середины экрана

  // Проверка, находится ли пользователь выше первого заголовка
  if (scrollPosition < tocItems[0].header.offsetTop) {
    index = 0; // Активен первый элемент, если мы выше первого заголовка
  } else {
    // Поиск активного заголовка, попавшего в середину экрана
    tocItems.forEach((item, i) => {
      if (item.header.offsetTop <= scrollPosition) {
        index = i;
      }
    });
  }

  // Убираем 'active' класс у всех элементов оглавления
  tocItems.forEach(item => {
    item.tocItem.classList.remove('active');
    
    // Восстанавливаем ссылки внутри .toc__item
    const tocLink = item.tocItem.querySelector('span');
    if (tocLink) {
      const originalLink = document.createElement('a');
      originalLink.href = `#${item.header.id}`;
      originalLink.textContent = item.header.textContent;
      originalLink.classList.add('toc__link');
      tocLink.replaceWith(originalLink);
    }
  });

  // Обновляем активный элемент оглавления
  tocItems.forEach(item => {
    item.tocItem.classList.remove('active');
  });

  // Добавляем 'active' класс к текущему элементу
  if (tocItems[index]) {
    tocItems[index].tocItem.classList.add('active');
  }
}


if (tocMain) {
  const article = document.querySelector('.article');
  const headers = article.querySelectorAll('.article h2, .article h3, .article h4, .article h5');
  const output = document.createDocumentFragment();
  const ul = document.createElement('ul');
  const tocBlock = tocMain.querySelector('.toc__block');
  ul.classList.add('toc__list');
  output.appendChild(ul);

  // Генерация оглавления
  headers.forEach(function (item, index) {
    // Пропуск заголовков с классом 'no-toc'
    if (!item.classList.contains('no-toc')) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      li.classList.add('toc__item');

      if (item.id === '') {
        item.id = 'heading-id-' + index; // Присвоение ID заголовкам
      }

      link.href = '#' + item.id;
      link.textContent = item.textContent;
      link.classList.add('toc__link');
      li.appendChild(link);
      ul.appendChild(li);

      tocItems.push({ header: item, tocItem: li });

      // Обработка кликов по элементам оглавления
      link.addEventListener('click', function (event) {
        event.preventDefault();

        if (isScrolling) return; // Блокируем повторный скролл

        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          const offsetFromTop = targetElement.getBoundingClientRect().top + window.scrollY - 24; // Учитываем отступ

          isScrolling = true;

          // Используем кастомную функцию плавной прокрутки
          smoothScrollTo(offsetFromTop, 1000); // 1000 - длительность анимации в миллисекундах

          // Увеличиваем время ожидания для длинных страниц
          setTimeout(() => { 
            isScrolling = false;
            updateActiveLink();
          }, 500); // Дольше для более длинных страниц
        }
      });
    }
  });

  // Вставляем оглавление после заголовка оглавления
  tocBlock.prepend(output);

  // Обработка при загрузке страницы
  updateActiveLink();

  // Обработка прокрутки страницы
  window.addEventListener('scroll', updateActiveLink);

  /* Скрыть/показать элементы Содержания статьи */
  const tocShow = tocMain.querySelector('.toc__show');

  const toggleTOC = function (evt) {
    if (window.innerWidth < 1000) {
      evt.target.classList.toggle('hide');
      tocBlock.classList.toggle('hidden');
    }
  };

  const hiddenTOC = () => { 
    tocShow.addEventListener('click', toggleTOC);
    
    if (window.innerWidth > 1000) {
      tocShow.classList.remove('hide');
      tocBlock.classList.remove('hidden');
    } else {
      tocShow.classList.add('hide');
      tocBlock.classList.add('hidden');
    }
  };

  hiddenTOC();

  window.addEventListener('resize', function () {
    setTimeout(hiddenTOC, 1000);
  });
}