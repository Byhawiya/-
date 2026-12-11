(() => {
  // Фотографии сначала берутся из локальной папки assets/portfolio.
  // Если посетитель ещё не запускал загрузчик, пробуем оригинал Postimages, затем показываем локальный preview.
  const artistImages = ["assets/portfolio/IMG-20261211-WA0059.jpg", "assets/portfolio/IMG-20261211-WA0060.jpg", "assets/portfolio/IMG-20261211-WA0061.jpg", "assets/portfolio/IMG-20261211-WA0062.jpg", "assets/portfolio/IMG-20261211-WA0063.jpg", "assets/portfolio/IMG-20261211-WA0064.jpg", "assets/portfolio/IMG-20261211-WA0065.jpg", "assets/portfolio/IMG-20261211-WA0066.jpg", "assets/portfolio/IMG-20261211-WA0067.jpg", "assets/portfolio/IMG-20261211-WA0068.jpg", "assets/portfolio/IMG-20261211-WA0069.jpg", "assets/portfolio/IMG-20261211-WA0070(1).jpg", "assets/portfolio/IMG-20261211-WA0071(1).jpg", "assets/portfolio/IMG-20261211-WA0072.jpg", "assets/portfolio/IMG-20261211-WA0073(1).jpg", "assets/portfolio/IMG-20261211-WA0074.jpg", "assets/portfolio/IMG-20261211-WA0075(1).jpg", "assets/portfolio/IMG-20261211-WA0076.jpg", "assets/portfolio/IMG-20261211-WA0077(1).jpg", "assets/portfolio/IMG-20261211-WA0078.jpg", "assets/portfolio/IMG-20261211-WA0079(1).jpg", "assets/portfolio/IMG-20261211-WA0080.jpg", "assets/portfolio/IMG-20261211-WA0081.jpg", "assets/portfolio/IMG-20261211-WA0082.jpg", "assets/portfolio/IMG-20261211-WA0083.jpg", "assets/portfolio/IMG-20261211-WA0084.jpg", "assets/portfolio/IMG-20261211-WA0085.jpg", "assets/portfolio/IMG-20261211-WA0086.jpg", "assets/portfolio/IMG-20261211-WA0087.jpg", "assets/portfolio/IMG-20261211-WA0088.jpg", "assets/portfolio/IMG-20261211-WA0089.jpg", "assets/portfolio/IMG-20261211-WA0090.jpg", "assets/portfolio/IMG-20261211-WA0091.jpg", "assets/portfolio/IMG-20261211-WA0092.jpg", "assets/portfolio/IMG-20261211-WA0093.jpg", "assets/portfolio/IMG-20261211-WA0094.jpg", "assets/portfolio/IMG-20261211-WA0095.jpg", "assets/portfolio/IMG-20261211-WA0096.jpg"];
  const artistOriginals = ["https://i.postimg.cc/tJg9t4Wv/IMG-20261211-WA0059.jpg","https://i.postimg.cc/3Nw3Cx2H/IMG-20261211-WA0060.jpg","https://i.postimg.cc/6qQBLpC4/IMG-20261211-WA0061.jpg","https://i.postimg.cc/769x22Jy/IMG-20261211-WA0062.jpg","https://i.postimg.cc/3Nw3Cx2y/IMG-20261211-WA0063.jpg","https://i.postimg.cc/D0z7dw1n/IMG-20261211-WA0064.jpg","https://i.postimg.cc/hv3cCR0j/IMG-20261211-WA0065.jpg","https://i.postimg.cc/Rh0vQZK2/IMG-20261211-WA0066.jpg","https://i.postimg.cc/fygDHQvW/IMG-20261211-WA0067.jpg","https://i.postimg.cc/SRKm7xc4/IMG-20261211-WA0068.jpg","https://i.postimg.cc/HnPdS1tj/IMG-20261211-WA0069.jpg","https://i.postimg.cc/d30JmVrx/IMG-20261211-WA0070(1).jpg","https://i.postimg.cc/6q1tHxhq/IMG-20261211-WA0071(1).jpg","https://i.postimg.cc/x8d9y1L0/IMG-20261211-WA0072.jpg","https://i.postimg.cc/1XYsW1Kf/IMG-20261211-WA0073(1).jpg","https://i.postimg.cc/5ytfq28d/IMG-20261211-WA0074.jpg","https://i.postimg.cc/fygDHQvS/IMG-20261211-WA0075(1).jpg","https://i.postimg.cc/D0z7dw1w/IMG-20261211-WA0076.jpg","https://i.postimg.cc/Y0yMXBxG/IMG-20261211-WA0077(1).jpg","https://i.postimg.cc/NF0Q7jmP/IMG-20261211-WA0078.jpg","https://i.postimg.cc/qqZ4mHG3/IMG-20261211-WA0079(1).jpg","https://i.postimg.cc/HnLT4kbs/IMG-20261211-WA0080.jpg","https://i.postimg.cc/6q1tHxhG/IMG-20261211-WA0081.jpg","https://i.postimg.cc/8cCTBzM2/IMG-20261211-WA0082.jpg","https://i.postimg.cc/cC50DGc3/IMG-20261211-WA0083.jpg","https://i.postimg.cc/90fctQyz/IMG-20261211-WA0084.jpg","https://i.postimg.cc/FznNPXx3/IMG-20261211-WA0085.jpg","https://i.postimg.cc/ZnqJF5p1/IMG-20261211-WA0086.jpg","https://i.postimg.cc/D0YnC3cs/IMG-20261211-WA0087.jpg","https://i.postimg.cc/L5smB8j5/IMG-20261211-WA0088.jpg","https://i.postimg.cc/C56Svp4j/IMG-20261211-WA0089.jpg","https://i.postimg.cc/mkrTNg7s/IMG-20261211-WA0090.jpg","https://i.postimg.cc/SRtkZbG7/IMG-20261211-WA0091.jpg","https://i.postimg.cc/0jN9dy7z/IMG-20261211-WA0092.jpg","https://i.postimg.cc/tJmprGzz/IMG-20261211-WA0093.jpg","https://i.postimg.cc/sx239g7L/IMG-20261211-WA0094.jpg","https://i.postimg.cc/FznNPXxZ/IMG-20261211-WA0095.jpg","https://i.postimg.cc/vTmGLZ5c/IMG-20261211-WA0096.jpg"];
  const previewImages = ['assets/demo-storybook.jpg','assets/demo-giftbox.jpg','assets/demo-bedroom.jpg','assets/demo-stationery.jpg'];
  // Shared clamp helper must be declared before the first scroll-gallery update.
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const previewedImages = new WeakSet();
  const portfolioAssetNotice = document.querySelector('#portfolioAssetNotice');
  const setArtistImage = (img, index, altText, onReady) => {
    if (!img) return;
    const safeIndex = ((index % artistImages.length) + artistImages.length) % artistImages.length;
    const candidates = [
      { src: artistImages[safeIndex], source: 'local' },
      { src: artistOriginals[safeIndex], source: 'online' },
      { src: previewImages[safeIndex % previewImages.length], source: 'preview' }
    ].filter(item => item.src);
    img.alt = altText || `Работа Hawiya ${safeIndex + 1}`;
    img.classList.remove('is-preview-image', 'image-loaded', 'image-unavailable');
    img.loading = img.closest('.hero') ? 'eager' : 'lazy';
    img.decoding = 'async';
    img.referrerPolicy = 'strict-origin-when-cross-origin';
    img.dataset.artistIndex = String(safeIndex);

    let candidateIndex = 0;
    const tryCandidate = () => {
      const candidate = candidates[candidateIndex];
      if (!candidate) {
        img.dataset.imageSource = 'missing';
        img.classList.add('image-unavailable');
        img.closest('.work-card, .archive-card, .hero-art, .opening-art-image, .about-art, .service-art, .book-object, .flipbook-page, .flipbook-face, .mockup-product, .principles-artwork-frame, .features-photo, .contact-artwork-frame')?.classList.add('image-unavailable');
        img.alt = `${altText || 'Работа Hawiya'} — изображение временно недоступно`;
        if (onReady) onReady(false);
        return;
      }
      img.dataset.imageSource = candidate.source;
      img.onerror = () => {
        candidateIndex += 1;
        tryCandidate();
      };
      img.onload = () => {
        img.classList.add('image-loaded');
        const isPreview = candidate.source === 'preview';
        img.classList.toggle('is-preview-image', isPreview);
        const visualHost = img.closest('.work-card, .archive-card, .hero-art, .opening-art-image, .about-art, .service-art, .book-object, .flipbook-page, .flipbook-face, .mockup-product, .principles-artwork-frame, .features-photo, .contact-artwork-frame');
        visualHost?.classList.toggle('image-preview-mode', isPreview);
        if (isPreview && !previewedImages.has(img)) {
          previewedImages.add(img);
          if (portfolioAssetNotice) {
            portfolioAssetNotice.hidden = false;
            portfolioAssetNotice.textContent = 'Часть изображений сейчас показана как демонстрационное превью. Чтобы увидеть все оригинальные работы, сохраните 38 JPG в папку assets/portfolio или запустите DOWNLOAD-IMAGES.bat.';
          }
        }
        if (onReady) onReady(!isPreview);
      };
      img.src = candidate.src;
    };
    tryCandidate();
  };

  const bindArtistGroup = (selector, startIndex, altPrefix) => {
    document.querySelectorAll(selector).forEach((img, offset) => {
      setArtistImage(img, (startIndex + offset) % artistImages.length, `${altPrefix} ${startIndex + offset + 1}`);
    });
  };
  // Use actual portfolio images in every visual demo, not only in the full grid.
  bindArtistGroup('.hero-scene-photo', 0, 'Работа Hawiya на главной странице');
  bindArtistGroup('.opening-art-card img', 0, 'Избранная работа Hawiya');
  bindArtistGroup('.about-main-photo', 6, 'Авторская иллюстрация Hawiya');
  bindArtistGroup('.service-card .service-art img', 0, 'Авторская иллюстрация Hawiya');
  bindArtistGroup('.book-object img', 4, 'Иллюстрация Hawiya на обложке');
  bindArtistGroup('.mockup-card .mockup-product img', 12, 'Работа Hawiya на 3D-макете');
  bindArtistGroup('.hero-artwork-photo', 16, 'Избранная работа Hawiya');
  bindArtistGroup('.about-artwork-photo', 17, 'Авторская работа Hawiya');
  bindArtistGroup('.principles-artwork-photo', 18, 'Работа из портфолио Hawiya');
  bindArtistGroup('.contact-artwork-photo', 19, 'Иллюстрация Hawiya');
  bindArtistGroup('.features-photo img', 20, 'Авторская работа Hawiya');

  const realGrid = document.querySelector('#realPortfolioGrid');
  const worksCount = document.querySelector('#worksCount');
  const portfolioCards = [];
  let selectedWork = 0;
  let swipeStart = null;
  let suppressClick = false;
  const workSlider = document.querySelector('#workSlider');
  const positionGallery = () => {
    const mobile = window.innerWidth < 700;
    portfolioCards.forEach((card, index) => {
      const offset = (index - selectedWork + artistImages.length) % artistImages.length;
      const active = offset === 0;
      const slot = offset - 1;
      const column = slot % 12;
      const row = Math.floor(slot / 12);
      const angle = (column - 5.5) * 13;
      const radians = angle * Math.PI / 180;
      const radius = mobile ? 560 : 850;
      const x = Math.sin(radians) * radius;
      const z = Math.cos(radians) * radius - radius - 370;
      const y = (row - 1) * (mobile ? 145 : 190);
      card.style.transform = active
        ? 'translate(-50%, -50%) translateZ(100px)'
        : `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px) rotateY(${-angle}deg)`;
      card.classList.toggle('is-current', active);
      card.style.zIndex = active ? '50' : String(20 - Math.abs(column - 5));
      card.tabIndex = active ? 0 : -1;
      card.setAttribute('aria-label', active ? `Открыть работу ${index + 1}` : `Выбрать работу ${index + 1}`);
    });
    if (worksCount) worksCount.textContent = `Работа ${String(selectedWork + 1).padStart(2, '0')} / ${artistImages.length}`;
    if (workSlider) workSlider.value = String(selectedWork);
  };
  const selectWork = index => {
    selectedWork = (index + artistImages.length) % artistImages.length;
    positionGallery();
  };
  if (realGrid) {
    artistImages.forEach((src, index) => {
      const number = String(index + 1).padStart(2, '0');
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'tunnel-card';
      card.dataset.category = 'Портфолио';
      card.dataset.title = `Работа ${number}`;
      card.dataset.description = 'Авторская работа Hawiya.';
      const img = document.createElement('img');
      setArtistImage(img, index, `Авторская работа Hawiya ${number}`);
      const caption = document.createElement('span');
      caption.className = 'tunnel-caption';
      caption.textContent = `Работа ${number} ↗`;
      card.append(img, caption);
      card.addEventListener('click', () => {
        if (suppressClick) return;
        if (index === selectedWork) openModal(card);
        else selectWork(index);
      });
      realGrid.append(card);
      portfolioCards.push(card);
    });
    positionGallery();
    realGrid.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      selectWork(selectedWork + (event.key === 'ArrowRight' ? 1 : -1));
      portfolioCards[selectedWork].focus({ preventScroll: true });
    });
    realGrid.addEventListener('pointerdown', event => {
      swipeStart = { x: event.clientX, y: event.clientY };
      suppressClick = false;
    });
    realGrid.addEventListener('pointerup', event => {
      if (!swipeStart) return;
      const dx = event.clientX - swipeStart.x;
      const dy = event.clientY - swipeStart.y;
      swipeStart = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        suppressClick = true;
        selectWork(selectedWork + (dx < 0 ? 1 : -1));
      }
    });
    realGrid.addEventListener('pointercancel', () => { swipeStart = null; });
    window.addEventListener('resize', positionGallery);
  }
  document.querySelector('#workPrev')?.addEventListener('click', () => selectWork(selectedWork - 1));
  document.querySelector('#workNext')?.addEventListener('click', () => selectWork(selectedWork + 1));
  workSlider?.addEventListener('input', () => selectWork(Number(workSlider.value)));
  // Избранные карточки в объёмной ленте используют локальные оригиналы.
  document.querySelectorAll('.archive-card').forEach((card, index) => {
    const img = card.querySelector('img');
    if (img && artistImages[index]) setArtistImage(img, index, `Работа Hawiya ${index + 1}`);
    card.dataset.title = `Избранная работа ${String(index + 1).padStart(2, '0')}`;
    card.dataset.description = 'Избранная иллюстрация из портфолио Hawiya.';
  });
  // Первые развороты книги также используют реальные изображения.
  ['#flipRightImage','#flipFrontImage','#flipBackImage'].forEach((selector, index) => {
    const img = document.querySelector(selector);
    if (img && artistImages[index]) setArtistImage(img, index, `Иллюстрация Hawiya, страница ${index + 1}`);
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
  });
  nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  }));

  const modal = document.querySelector('.modal');
  const modalImage = document.querySelector('.modal-image');
  const modalTitle = document.querySelector('#modal-title');
  const modalDescription = document.querySelector('#modal-description');
  const modalCategory = document.querySelector('#modal-category');
  const modalGoal = document.querySelector('#modal-goal');
  const modalProcess = document.querySelector('#modal-process');
  const modalResult = document.querySelector('#modal-result');
  const modalNote = document.querySelector('#modal-note');
  const openModal = (card) => {
    const img = card.querySelector('img');
    if (!img || !modal) return;
    modalImage.src = img.src;
    modalImage.alt = img.alt;
    modalTitle.textContent = card.dataset.title || card.querySelector('strong')?.textContent || 'Работа Hawiya';
    modalDescription.textContent = card.dataset.description || 'Пример работы из творческой мастерской.';
    const rawCategory = card.dataset.category || 'Портфолио';
    const categoryNames = { books: 'Книги', packaging: 'Упаковка', illustration: 'Иллюстрация', print: 'Печатная продукция' };
    const category = categoryNames[rawCategory] || rawCategory;
    modalCategory.textContent = category;
    modalGoal.textContent = card.dataset.goal || `Показать идею проекта в категории «${category.toLowerCase()}» и передать его настроение через иллюстрацию.`;
    modalProcess.textContent = card.dataset.process || 'Подбор композиции, цвета и деталей; подготовка графики и её размещение на демонстрационном носителе.';
    modalResult.textContent = card.dataset.result || 'Наглядная презентация идеи. В итоговом портфолио здесь можно рассказать о готовом проекте и его применении.';
    modalNote.textContent = 'На карточке показана реальная работа из галереи Hawiya. Объёмная подача — визуальный пример того, как иллюстрация может смотреться на носителе.';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeModal = () => {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.work-card').forEach(card => card.addEventListener('click', () => openModal(card)));
  document.querySelectorAll('.opening-art-card').forEach(card => card.addEventListener('click', () => openModal(card)));
  document.querySelectorAll('.mockup-card').forEach(card => card.addEventListener('click', () => openModal(card)));
  document.querySelectorAll('.book-object').forEach(book => book.addEventListener('click', () => {
    book.dataset.title = book.querySelector('.book-label')?.textContent?.trim() || 'Книжная иллюстрация';
    book.dataset.description = 'Работа из галереи Hawiya показана на объёмной книжной обложке. Это визуальный пример того, как иллюстрация может выглядеть на готовом носителе.';
    openModal(book);
  }));
  document.querySelector('.modal-close')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

  // Category filters only affect the complete grid, not the featured 3D archive.
  const filters = document.querySelectorAll('.filter-button');
  const cards = document.querySelectorAll('.portfolio-grid .work-card');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.classList.toggle('active', item === button));
    const filter = button.dataset.filter;
    cards.forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter || card.dataset.category === 'all';
      card.classList.toggle('is-hidden', !show);
      if (show) card.classList.add('visible');
    });
  }));

  // Scroll-synchronized camera movement for the first gallery, inspired by a calm editorial 3D showcase.
  const openingWall = document.querySelector('#openingGalleryWall');
  const openingCards = [...document.querySelectorAll('.opening-art-card')];
  let openingRaf = 0;
  const updateOpeningWall = () => {
    openingRaf = 0;
    if (!openingWall || !openingCards.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = openingWall.getBoundingClientRect();
    const progress = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1);
    openingCards.forEach((card, index) => {
      const side = index - (openingCards.length - 1) / 2;
      const wave = Math.sin(progress * Math.PI * 2.2 + index * .72);
      const y = wave * 10 + (progress - .5) * side * 8;
      const rotateY = side * 3.2 + wave * 2.2;
      const rotateZ = side * 1.1 + wave * .6;
      card.style.transform = `perspective(1100px) translateY(${y}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;
    });
  };
  const requestOpeningUpdate = () => {
    if (!openingRaf) openingRaf = requestAnimationFrame(updateOpeningWall);
  };
  window.addEventListener('scroll', requestOpeningUpdate, { passive: true });
  window.addEventListener('resize', requestOpeningUpdate, { passive: true });
  updateOpeningWall();

  // Scroll reveals and the soft ink-like image bloom.
  const revealItems = document.querySelectorAll('.reveal');
  const inkItems = [...document.querySelectorAll('main img[src*="assets/"]')].filter(img => !img.closest('#realPortfolioGrid')); 
  inkItems.forEach(img => img.classList.add('ink-reveal'));
  const revealVisibleInk = () => {
    inkItems.forEach(img => {
      const bounds = img.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) img.classList.add('ink-open');
    });
  };
  window.addEventListener('scroll', revealVisibleInk, { passive: true });
  window.addEventListener('resize', revealVisibleInk, { passive: true });
  requestAnimationFrame(revealVisibleInk);
  window.setTimeout(revealVisibleInk, 0);
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduceMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));

    const inkObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('ink-open');
          inkObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    inkItems.forEach(item => inkObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
    inkItems.forEach(item => item.classList.add('ink-open'));
  }

  // Curved, scroll-driven 3D archive: cards travel forward as the visitor scrolls.
  const archiveScroll = document.querySelector('#archiveScroll');
  const archiveStage = document.querySelector('#archiveStage');
  const archiveCards = [...document.querySelectorAll('.archive-card')];
  const archiveCurrent = document.querySelector('#archiveCurrent');
  const archiveProgress = document.querySelector('#archiveProgress');
  const archivePrev = document.querySelector('#archivePrev');
  const archiveNext = document.querySelector('#archiveNext');
  let archiveIndex = 0;
  let archiveRaf = 0;
  const drawArchive = (value) => {
    if (!archiveCards.length) return;
    archiveIndex = clamp(value, 0, archiveCards.length - 1);
    const mobile = window.matchMedia('(max-width: 620px)').matches;
    const gap = mobile ? Math.min(window.innerWidth * .48, 132) : Math.min(window.innerWidth * .235, 285);
    archiveCards.forEach((card, index) => {
      const offset = index - archiveIndex;
      const distance = Math.abs(offset);
      const x = offset * gap;
      const z = -distance * (mobile ? 70 : 105);
      const rotateY = offset * (mobile ? -17 : -19);
      const rotateZ = offset * (mobile ? -1.5 : -2.2);
      const scale = Math.max(.69, 1 - distance * (mobile ? .105 : .095));
      const opacity = Math.max(.12, 1 - distance * (mobile ? .24 : .22));
      card.style.transform = `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
      card.style.opacity = String(opacity);
      card.style.zIndex = String(20 - Math.round(distance * 2));
      card.style.filter = distance > 1.8 ? 'saturate(.72)' : 'none';
      card.classList.toggle('is-current', distance < .45);
      card.setAttribute('aria-label', `${card.dataset.title}, ${index + 1} из ${archiveCards.length}. Нажмите, чтобы открыть`);
      card.setAttribute('aria-current', distance < .45 ? 'true' : 'false');
    });
    if (archiveCurrent) archiveCurrent.textContent = String(Math.round(archiveIndex) + 1).padStart(2, '0');
    if (archiveProgress) archiveProgress.style.width = `${((archiveIndex + 1) / archiveCards.length) * 100}%`;
  };
  if (archiveCards.length) {
    drawArchive(0);
    archiveCards.forEach((card, index) => card.addEventListener('click', () => {
      if (Math.abs(index - archiveIndex) > .42) drawArchive(index);
      else openModal(card);
    }));
    archivePrev?.addEventListener('click', () => drawArchive(Math.round(archiveIndex) - 1));
    archiveNext?.addEventListener('click', () => drawArchive(Math.round(archiveIndex) + 1));
    let touchStartX = 0;
    archiveStage?.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
    archiveStage?.addEventListener('touchend', event => { const delta = event.changedTouches[0].clientX - touchStartX; if (Math.abs(delta) > 42) drawArchive(Math.round(archiveIndex) + (delta < 0 ? 1 : -1)); }, { passive: true });
    archiveStage?.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') drawArchive(Math.round(archiveIndex) - 1);
      if (event.key === 'ArrowRight') drawArchive(Math.round(archiveIndex) + 1);
    });
    const updateArchiveFromScroll = () => {
      archiveRaf = 0;
      if (!archiveScroll) return;
      const rect = archiveScroll.getBoundingClientRect();
      const scrollable = Math.max(1, archiveScroll.offsetHeight - (archiveScroll.querySelector('.archive-sticky')?.offsetHeight || window.innerHeight));
      const progress = clamp((-rect.top) / scrollable, 0, 1);
      drawArchive(progress * (archiveCards.length - 1));
    };
    const requestArchiveUpdate = () => {
      if (!archiveRaf) archiveRaf = requestAnimationFrame(updateArchiveFromScroll);
    };
    window.addEventListener('scroll', requestArchiveUpdate, { passive: true });
    window.addEventListener('resize', requestArchiveUpdate);
    requestArchiveUpdate();
  }

  // Book covers gently tilt with pointer movement; touch users get the layered default view.
  const tiltStage = document.querySelector('[data-tilt-stage]');
  const shelf = tiltStage?.querySelector('.bookshop-shelf');
  if (tiltStage && shelf && !reduceMotion) {
    tiltStage.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const rect = tiltStage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      shelf.style.transform = `rotateX(${3 - y * 8}deg) rotateY(${x * 9}deg)`;
    });
    tiltStage.addEventListener('pointerleave', () => { shelf.style.transform = 'rotateX(3deg) rotateY(0deg)'; });
  }

  // Gentle pointer parallax on the hero illustration.
  const hero = document.querySelector('.hero');
  const heroArt = document.querySelector('.hero-art');
  if (hero && heroArt && !reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('pointermove', event => {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      heroArt.style.transform = `rotate(${1 + x * 1.7}deg) translate3d(${x * 7}px,${y * 7}px,0)`;
    });
    hero.addEventListener('pointerleave', () => { heroArt.style.transform = 'rotate(1deg)'; });
  }

  // Animated book pages: a real CSS 3D page-turn interaction.
  const flipLeaf = document.querySelector('#flipLeaf');
  const flipRightImage = document.querySelector('#flipRightImage');
  const flipFrontImage = document.querySelector('#flipFrontImage');
  const flipBackImage = document.querySelector('#flipBackImage');
  const flipRightTitle = document.querySelector('#flipRightTitle');
  const flipLeftTitle = document.querySelector('#flipLeftTitle');
  const flipLeftText = document.querySelector('#flipLeftText');
  const flipLeftNumber = document.querySelector('#flipLeftNumber');
  const flipCount = document.querySelector('#flipCount');
  const flipPrev = document.querySelector('#flipPrev');
  const flipNext = document.querySelector('#flipNext');
  const flipPages = [
    { imageIndex: 8, title: 'Работа 09', left: 'Маленькие истории', text: 'Каждая иллюстрация — отдельный мир, полный деталей, света и настроения.' },
    { imageIndex: 9, title: 'Работа 10', left: 'Найти своё настроение', text: 'Цвет, композиция и детали складываются в цельную визуальную историю.' },
    { imageIndex: 10, title: 'Работа 11', left: 'Время для идей', text: 'Авторская графика, которую можно рассматривать и открывать по-новому.' },
    { imageIndex: 11, title: 'Работа 12', left: 'Маленький мир', text: 'Тёплые детали и образы из творческой подборки Hawiya.' }
  ];
  let flipIndex = 0;
  let flipping = false;
  const renderFlipPage = () => {
    const page = flipPages[flipIndex];
    if (flipRightImage) setArtistImage(flipRightImage, page.imageIndex, `Страница с работой Hawiya: ${page.title}`);
    if (flipFrontImage) setArtistImage(flipFrontImage, page.imageIndex, `Иллюстрация Hawiya: ${page.title}`);
    if (flipBackImage) { const nextPage = flipPages[(flipIndex + 1) % flipPages.length]; setArtistImage(flipBackImage, nextPage.imageIndex, `Следующая работа Hawiya: ${nextPage.title}`); }
    if (flipRightTitle) flipRightTitle.textContent = page.title;
    if (flipLeftTitle) flipLeftTitle.textContent = page.left;
    if (flipLeftText) flipLeftText.textContent = page.text;
    if (flipLeftNumber) flipLeftNumber.textContent = String(flipIndex * 2 + 1).padStart(2, '0');
    if (flipCount) flipCount.textContent = String(flipIndex + 1).padStart(2, '0');
    if (flipPrev) flipPrev.disabled = flipIndex === 0;
    if (flipNext) flipNext.disabled = flipIndex === flipPages.length - 1;
  };
  const turnPage = (direction) => {
    if (!flipLeaf || flipping) return;
    const nextIndex = clamp(flipIndex + direction, 0, flipPages.length - 1);
    if (nextIndex === flipIndex) return;
    flipping = true;
    if (flipBackImage) setArtistImage(flipBackImage, flipPages[nextIndex].imageIndex, `Иллюстрация Hawiya: ${flipPages[nextIndex].title}`);
    if (flipLeaf) {
      flipLeaf.classList.remove('turn-forward', 'turn-backward');
      // Force layout so the next transform always starts from the flat page.
      void flipLeaf.offsetWidth;
      flipLeaf.classList.add(direction > 0 ? 'turn-forward' : 'turn-backward');
    }
    window.setTimeout(() => {
      flipIndex = nextIndex;
      renderFlipPage();
      flipLeaf.classList.remove('turn-forward', 'turn-backward');
      flipping = false;
    }, reduceMotion ? 0 : 850);
  };
  flipPrev?.addEventListener('click', () => turnPage(-1));
  flipNext?.addEventListener('click', () => turnPage(1));
  renderFlipPage();

  // 3D product mockups respond to pointer position; touch devices keep a composed angle.
  document.querySelectorAll('.mockup-card').forEach(card => {
    const product = card.querySelector('.mockup-product');
    const stage = card.querySelector('.mockup-stage');
    if (!product || !stage || reduceMotion) return;
    stage.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch') return;
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      product.style.transform = `rotateX(${5 - y * 22}deg) rotateY(${-15 + x * 35}deg) translateY(-5px)`;
    });
    stage.addEventListener('pointerleave', () => {
      product.style.transform = 'rotateX(5deg) rotateY(-15deg)';
    });
  });

  // Hand-drawn wordmark intro. It never blocks the page for more than 1.8 seconds.
  const siteLoader = document.querySelector('#siteLoader');
  if (siteLoader) {
    let loaderFinished = false;
    const finishLoader = () => {
      if (loaderFinished) return;
      loaderFinished = true;
      siteLoader.classList.add('is-hidden');
      window.setTimeout(() => siteLoader.remove(), reduceMotion ? 0 : 700);
    };
    if (document.readyState === 'complete') window.setTimeout(finishLoader, reduceMotion ? 0 : 550);
    else window.addEventListener('load', () => window.setTimeout(finishLoader, reduceMotion ? 0 : 550), { once: true });
    window.setTimeout(finishLoader, 1800);
  }

  const sectionLinks = [...document.querySelectorAll('.main-nav a')];
  const sections = sectionLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const activeObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          sectionLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach(section => activeObserver.observe(section));
  }
})();
