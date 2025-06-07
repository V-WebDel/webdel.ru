import { smoothScrollTo } from './helpers/smoothScrollTo.js';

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