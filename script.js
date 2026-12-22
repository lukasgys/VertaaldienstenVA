/* Vertaaldiensten VA: menu, voorbeeldwoorden en offerteformulier. */
(function () {
  'use strict';

  // Menu op kleine schermen
  const menuButton = document.querySelector('[data-menu]');
  const menu = document.getElementById('menu');
  function toggleMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
  }
  menuButton.addEventListener('click', () => toggleMenu(menuButton.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) toggleMenu(false); });
  menu.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { toggleMenu(false); menuButton.focus(); }
  });

  // Voorbeeld in drie talen
  const words = document.querySelector('[data-words]');
  const buttons = words.querySelectorAll('button');
  buttons.forEach((button) => button.addEventListener('click', () => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    words.querySelector('p[data-ka]').textContent = button.dataset.ka;
    words.querySelector('p[data-ru]').textContent = button.dataset.ru;
    words.querySelector('p[data-nl]').textContent = button.textContent;
  }));

  // "Offerte" bij een dienst kiest die dienst in het formulier
  const form = document.getElementById('contactForm');
  document.querySelectorAll('[data-service]').forEach((link) => link.addEventListener('click', () => {
    form.elements.service.value = link.dataset.service;
  }));

  // Er is geen server: het formulier zet de aanvraag klaar in het mailprogramma
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = 'Offerte: ' + data.get('service') + ', ' + data.get('direction');
    const lines = ['Naam: ' + data.get('name')];
    if (data.get('phone')) lines.push('Telefoon: ' + data.get('phone'));
    lines.push('Soort document: ' + data.get('service'), 'Vertaling: ' + data.get('direction'), '', data.get('message'));
    window.location.href = 'mailto:info@vertaaldiensten-va.be?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(lines.join('\r\n'));
    document.querySelector('[data-status]').textContent =
      'Opent er geen mailprogramma? Mail dan naar info@vertaaldiensten-va.be of bel +32 485 02 32 93.';
  });
})();
