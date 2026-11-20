!(function () {
  'use strict';

  var buttons = document.querySelectorAll('.filter-btn');
  var items = document.querySelectorAll('.gallery-item');
  var box = document.getElementById('lightbox');
  var img = document.getElementById('lightbox-img');
  var caption = document.getElementById('lightbox-caption');
  var closeBtn = box.querySelector('.lightbox-close');
  var opener = null;

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      var filter = button.dataset.filter;
      buttons.forEach(function (b) {
        var active = b === button;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      items.forEach(function (item) {
        item.hidden = !(filter === 'all' || item.dataset.category === filter);
      });
    });
  });

  function openBox(item, trigger) {
    var photo = item.querySelector('img');
    img.src = photo.currentSrc || photo.src;
    img.alt = photo.alt;
    caption.textContent = item.querySelector('figcaption').textContent;
    box.hidden = false;
    document.body.style.overflow = 'hidden';
    opener = trigger;
    closeBtn.focus();
  }

  function closeBox() {
    box.hidden = true;
    document.body.style.overflow = '';
    img.removeAttribute('src');
    if (opener) opener.focus();
  }

  items.forEach(function (item) {
    var trigger = item.querySelector('.gallery-open');
    trigger.addEventListener('click', function () { openBox(item, trigger); });
  });

  closeBtn.addEventListener('click', closeBox);

  box.addEventListener('click', function (e) {
    if (e.target === box) closeBox();
  });

  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') closeBox();
    if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); }
  });
})();