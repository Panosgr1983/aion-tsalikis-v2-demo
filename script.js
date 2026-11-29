/* ΤΣΑΛΙΚΗΣ — minimal interactions
   Δεν υπάρχει slider. Το accordion είναι native <details>.
   Εδώ μόνο: mobile call bar + smooth anchor focus. */
(function () {
  'use strict';

  // Sticky mobile call CTA
  if (!document.querySelector('.callbar')) {
    var bar = document.createElement('a');
    bar.className = 'callbar';
    bar.href = 'tel:+302102221224';
    bar.textContent = '210 222 1224 — Καλέστε';
    bar.setAttribute('aria-label', 'Καλέστε στο 210 222 1224');
    document.body.appendChild(bar);
  }

  // Κλείσιμο άλλων <details> όταν ανοίγει ένα (accordion behaviour, προαιρετικό)
  var items = document.querySelectorAll('.work-item');
  items.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      items.forEach(function (other) {
        if (other !== d) other.open = false;
      });
    });
  });
})();
