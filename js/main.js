/**
 * M.A. India Studies landing page interactions
 * Kept minimal to avoid conflicts with NPF registration widgets.
 * Does not bind to form inputs / validation.
 */
(function () {
  'use strict';

  function initFeaturesSlider() {
    var viewport = document.getElementById('featuresSlider');
    var prevBtn = document.querySelector('.features-arrow.prev');
    var nextBtn = document.querySelector('.features-arrow.next');
    if (!viewport || !prevBtn || !nextBtn) return;

    var currentIndex = 0;

    function getItems() {
      /* One card per arrow click on all breakpoints (avoids blank slide space) */
      return Array.prototype.slice.call(viewport.querySelectorAll('.feature-card'));
    }

    function updateArrows() {
      var items = getItems();
      prevBtn.disabled = currentIndex <= 0;
      nextBtn.disabled = currentIndex >= items.length - 1;
    }

    function goToSlide(index) {
      var items = getItems();
      if (!items.length) return;
      currentIndex = Math.max(0, Math.min(index, items.length - 1));
      var target = items[currentIndex];
      if (target) {
        viewport.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
      }
      updateArrows();
    }

    function syncIndexFromScroll() {
      var items = getItems();
      if (!items.length) return;
      var scrollLeft = viewport.scrollLeft;
      var closestIndex = 0;
      var smallestDiff = Infinity;
      items.forEach(function (item, index) {
        var diff = Math.abs(item.offsetLeft - scrollLeft);
        if (diff < smallestDiff) {
          smallestDiff = diff;
          closestIndex = index;
        }
      });
      currentIndex = closestIndex;
      updateArrows();
    }

    prevBtn.addEventListener('click', function () { goToSlide(currentIndex - 1); });
    nextBtn.addEventListener('click', function () { goToSlide(currentIndex + 1); });
    viewport.addEventListener('scroll', syncIndexFromScroll, { passive: true });
    window.addEventListener('resize', function () {
      currentIndex = 0;
      goToSlide(0);
    });
    goToSlide(0);
  }

  function initFacultySlider() {
    var track = document.getElementById('facultyTrack');
    var prevBtn = document.querySelector('.faculty-arrow.prev');
    var nextBtn = document.querySelector('.faculty-arrow.next');
    if (!track || !prevBtn || !nextBtn) return;

    function getScrollAmount() {
      var member = track.querySelector('.faculty-member');
      if (!member) return 256;
      var styles = window.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap || styles.gap) || 0;
      return member.offsetWidth + gap;
    }

    function updateArrows() {
      var maxScroll = track.scrollWidth - track.clientWidth;
      prevBtn.disabled = track.scrollLeft <= 4;
      nextBtn.disabled = track.scrollLeft >= maxScroll - 4 || maxScroll <= 0;
    }

    function scrollFaculty(direction) {
      var amount = getScrollAmount();
      var nextLeft = Math.round(track.scrollLeft / amount) * amount + direction * amount;
      track.scrollTo({ left: Math.max(0, nextLeft), behavior: 'smooth' });
    }

    prevBtn.addEventListener('click', function () { scrollFaculty(-1); });
    nextBtn.addEventListener('click', function () { scrollFaculty(1); });
    track.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    updateArrows();
  }

  function initProgrammeForSlider() {
    var track = document.getElementById('programmeForTrack');
    var prevBtn = document.querySelector('.programme-for-arrow.prev');
    var nextBtn = document.querySelector('.programme-for-arrow.next');
    if (!track || !prevBtn || !nextBtn) return;

    function getScrollAmount() {
      var card = track.querySelector('.programme-for-card');
      if (!card) return 280;
      var styles = window.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap || styles.gap) || 0;
      return card.offsetWidth + gap;
    }

    function updateArrows() {
      var maxScroll = track.scrollWidth - track.clientWidth;
      prevBtn.disabled = track.scrollLeft <= 4;
      nextBtn.disabled = track.scrollLeft >= maxScroll - 4 || maxScroll <= 0;
    }

    function scrollTrack(direction) {
      var amount = getScrollAmount();
      var nextLeft = Math.round(track.scrollLeft / amount) * amount + direction * amount;
      track.scrollTo({ left: Math.max(0, nextLeft), behavior: 'smooth' });
    }

    prevBtn.addEventListener('click', function () { scrollTrack(-1); });
    nextBtn.addEventListener('click', function () { scrollTrack(1); });
    track.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    updateArrows();
  }

  function initSkillsDots() {
    var viewport = document.querySelector('.skills-carousel-viewport');
    var track = document.getElementById('skillsCarouselTrack');
    var dotsContainer = document.getElementById('skillsDots');
    if (!viewport || !track || !dotsContainer) return;

    var slides = Array.prototype.slice.call(track.querySelectorAll('.skills-slide'));
    var dots = dotsContainer.querySelectorAll('.skills-dot');
    var currentIndex = 0;

    function getSlideWidth() {
      return slides[0] ? slides[0].getBoundingClientRect().width : viewport.clientWidth;
    }

    function goToSlide(index) {
      currentIndex = Math.max(0, Math.min(index, slides.length - 1));
      track.style.transform = 'translate3d(-' + (currentIndex * getSlideWidth()) + 'px, 0, 0)';
      Array.prototype.forEach.call(dots, function (dot, i) {
        var active = i === currentIndex;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    Array.prototype.forEach.call(dots, function (dot) {
      dot.addEventListener('click', function () {
        goToSlide(parseInt(dot.getAttribute('data-index'), 10));
      });
    });

    window.addEventListener('resize', function () { goToSlide(currentIndex); });
    goToSlide(0);
  }

  /* Recognitions: whole cards only, one dot per page of --per-view cards */
  function initRecognitionCarousel() {
    var root = document.getElementById('recCarousel');
    if (!root) return;
    var track = root.querySelector('.rec-track');
    var pagesBox = root.querySelector('.rec-pages');
    var arrows = root.querySelectorAll('.rec-arrow');
    var items = track.children;
    var perView = 0;
    var pages = 1;
    var page = 0;

    function offset(i) { return items[i].offsetLeft - items[0].offsetLeft; }

    function mark(index) {
      page = index;
      Array.prototype.forEach.call(pagesBox.children, function (dot, i) {
        dot.classList.toggle('active', i === page);
        dot.setAttribute('aria-current', i === page ? 'true' : 'false');
      });
      arrows[0].disabled = page <= 0;
      arrows[1].disabled = page >= pages - 1;
    }

    function go(index) {
      var target = Math.max(0, Math.min(index, pages - 1));
      track.scrollTo({ left: offset(target * perView), behavior: 'smooth' });
      mark(target);
    }

    function build() {
      var next = parseInt(window.getComputedStyle(root).getPropertyValue('--per-view'), 10) || 1;
      if (next === perView) return;
      perView = next;
      pages = Math.ceil(items.length / perView);
      pagesBox.innerHTML = '';
      for (var i = 0; i < pages; i++) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'rec-page';
        dot.setAttribute('aria-label', 'Go to page ' + (i + 1));
        dot.addEventListener('click', go.bind(null, i));
        pagesBox.appendChild(dot);
      }
      track.scrollLeft = 0;
      mark(0);
    }

    Array.prototype.forEach.call(arrows, function (arrow) {
      arrow.addEventListener('click', function () {
        go(page + Number(arrow.getAttribute('data-dir')));
      });
    });

    var timer = null;
    track.addEventListener('scroll', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var max = track.scrollWidth - track.clientWidth;
        mark(track.scrollLeft >= max - 4 ? pages - 1 : Math.round(track.scrollLeft / offset(1) / perView));
      }, 80);
    }, { passive: true });

    window.addEventListener('resize', build);
    build();
  }

  function initTuitionTabs() {
    var panel = document.getElementById('tuitionPanel');
    var panelBg = document.getElementById('tuitionPanelBg');
    var tabButtons = document.querySelectorAll('.tuition-tab');
    var tabPanels = document.querySelectorAll('.tuition-tab-panel');
    if (!tabButtons.length || !tabPanels.length) return;

    function switchTuitionTab(tabName) {
      var isFees = tabName === 'fees';
      if (panel) {
        panel.classList.toggle('tuition-panel--fees', isFees);
        panel.classList.toggle('tuition-panel--eligibility', !isFees);
      }
      if (panelBg) {
        panelBg.src = isFees ? './Assets/fees & financing/bg picture (15).png' : './Assets/eligibility/bg picture (14).png';
      }
      Array.prototype.forEach.call(tabButtons, function (button) {
        var active = button.getAttribute('data-tab') === tabName;
        button.classList.toggle('active', active);
        button.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      Array.prototype.forEach.call(tabPanels, function (tabPanel) {
        var active = tabPanel.id === (isFees ? 'tuitionTabFees' : 'tuitionTabEligibility');
        tabPanel.classList.toggle('active', active);
        tabPanel.hidden = !active;
      });
    }

    Array.prototype.forEach.call(tabButtons, function (button) {
      button.addEventListener('click', function () {
        switchTuitionTab(button.getAttribute('data-tab'));
      });
    });
    switchTuitionTab('fees');
  }

  function initHeroApply() {
    var applyBtn = document.getElementById('heroApplyNowBtn');
    var npfTrigger = document.querySelector('.hero-npf-trigger.npfWidget-163d3e432dd1cc62ee589e07272304d0');
    if (!applyBtn) return;
    applyBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (npfTrigger) {
        npfTrigger.click();
        return;
      }
      var fallback = document.querySelector('.npfWidgetButton.npfWidget-163d3e432dd1cc62ee589e07272304d0');
      if (fallback) fallback.click();
    });
  }

  function initTestimonialReadMore() {
    var cards = document.querySelectorAll('.testimonials-section .test-card');
    if (!cards.length) return;

    Array.prototype.forEach.call(cards, function (card) {
      var text = card.querySelector('.test-text');
      if (!text) return;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'test-readmore';
      btn.textContent = 'Read more';
      btn.hidden = true;
      text.insertAdjacentElement('afterend', btn);

      function measureNeedsToggle() {
        var expanded = text.classList.contains('is-expanded');
        text.classList.remove('is-expanded');
        text.classList.remove('is-clamped');
        var fullHeight = text.scrollHeight;
        text.classList.add('is-clamped');
        var clampedHeight = text.clientHeight;
        if (expanded) {
          text.classList.remove('is-clamped');
          text.classList.add('is-expanded');
        }
        return fullHeight > clampedHeight + 4;
      }

      function sync() {
        var needs = measureNeedsToggle();
        if (text.classList.contains('is-expanded')) {
          btn.hidden = !needs;
          btn.textContent = 'Read less';
          return;
        }
        text.classList.add('is-clamped');
        text.classList.remove('is-expanded');
        btn.hidden = !needs;
        btn.textContent = 'Read more';
      }

      btn.addEventListener('click', function () {
        if (text.classList.contains('is-expanded')) {
          text.classList.remove('is-expanded');
          text.classList.add('is-clamped');
          btn.textContent = 'Read more';
        } else {
          text.classList.remove('is-clamped');
          text.classList.add('is-expanded');
          btn.textContent = 'Read less';
        }
        btn.hidden = false;
      });

      function runSync() {
        window.requestAnimationFrame(sync);
      }

      runSync();
      window.addEventListener('resize', runSync);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(runSync);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initFeaturesSlider();
    initFacultySlider();
    initProgrammeForSlider();
    initTestimonialReadMore();
    initSkillsDots();
    initRecognitionCarousel();
    initTuitionTabs();
    initHeroApply();
  });
})();
