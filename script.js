/* FTP Design — script.js (vanilla JS, no dependencies) */
(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  document.documentElement.classList.remove('no-js');
  /* 1. Mobile nav toggle (.nav-toggle controls #nav-links) */
  var toggle = $('.nav-toggle'), links = $('#nav-links');
  if (toggle && links) {
    var setNav = function (open) {
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', function () { setNav(!links.classList.contains('is-open')); });
    links.addEventListener('click', function (e) { if (e.target.closest('a')) setNav(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });
  }
  /* 2. Scroll reveal (.reveal gets .is-visible once, via IntersectionObserver) */
  var items = $$('.reveal');
  var io = 'IntersectionObserver' in window && new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(function (el) { io ? io.observe(el) : el.classList.add('is-visible'); });
  /* 3. FAQ accordion (one open at a time) */
  $$('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item'), open = !item.classList.contains('is-open');
      $$('.faq-item.is-open').forEach(function (o) {
        o.classList.remove('is-open');
        $('.faq-q', o).setAttribute('aria-expanded', 'false');
      });
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  /* 4. Sticky mobile bar: shows after the hero, hides while #quote is on screen */
  var bar = $('.mobile-bar'), quote = $('#quote');
  if (bar) {
    var onScroll = function () {
      var r = quote && quote.getBoundingClientRect();
      var atForm = r && r.top < window.innerHeight - 100 && r.bottom > 100;
      bar.classList.toggle('is-visible', window.scrollY > 480 && !atForm);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
  /* 5. Project filters for projects.html (buttons: data-filter, cards: data-category) */
  var btns = $$('.filter-btn');
  btns.forEach(function (b) {
    b.addEventListener('click', function () {
      btns.forEach(function (x) { x.classList.toggle('is-active', x === b); });
      $$('.project-card').forEach(function (c) { c.hidden = b.dataset.filter !== 'all' && c.dataset.category !== b.dataset.filter; });
    });
  });
})();
