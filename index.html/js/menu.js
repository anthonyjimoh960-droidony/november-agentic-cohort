!(function () {
  'use strict';

  var buttons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('#menu-grid .menu-card');
  var search = document.getElementById('menu-search');
  var empty = document.getElementById('menu-empty');
  var category = 'all';

  function apply() {
    var query = search.value.trim().toLowerCase();
    var shown = 0;

    cards.forEach(function (card) {
      var inCategory = category === 'all' || card.dataset.category === category;
      var text = (card.dataset.name + ' ' + card.textContent).toLowerCase();
      var matches = inCategory && (!query || text.indexOf(query) !== -1);
      card.hidden = !matches;
      if (matches) shown++;
    });

    empty.hidden = shown > 0;
  }

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      category = button.dataset.filter;
      buttons.forEach(function (b) {
        var active = b === button;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      apply();
    });
  });

  search.addEventListener('input', apply);
})();