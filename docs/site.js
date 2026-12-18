// Copyright (c) 2026 JG Systems Consulting Ltd. Source: https://github.com/jgsystemsconsulting/jgs-archi-mcp. See LICENSE.
// SPDX-License-Identifier: MIT
(function () {
  'use strict';
  var toggle = document.querySelector('.nav-toggle');
  var panel = document.getElementById('nav-panel');
  if (!toggle || !panel) { return; }

  var iconOpen = toggle.querySelector('.icon-open');
  var iconClose = toggle.querySelector('.icon-close');
  var header = toggle.closest('header');

  var setDrawerState = function (isOpen) {
    if (isOpen && header) {
      panel.style.top = Math.max(56, Math.round(header.getBoundingClientRect().bottom)) + 'px';
    } else {
      panel.style.top = '';
    }
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    if (iconOpen && iconClose) {
      iconOpen.style.display = isOpen ? 'none' : 'block';
      iconClose.style.display = isOpen ? 'block' : 'none';
    }
  };

  toggle.addEventListener('click', function () {
    var isOpen = panel.classList.toggle('open');
    setDrawerState(isOpen);
  });

  panel.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (panel.classList.contains('open')) {
        panel.classList.remove('open');
        setDrawerState(false);
      }
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && panel.classList.contains('open')) {
      panel.classList.remove('open');
      setDrawerState(false);
      toggle.focus();
    }
  });
})();
