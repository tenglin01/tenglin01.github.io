// Lightweight event-driven UI behavior (zero idle requestAnimationFrame loops)
// Honors prefers-reduced-motion via CSS transitions

(function () {
  var navLinksWrap = document.getElementById('navLinks');
  var navPill = document.getElementById('navPill');
  var navLinks = Array.from(document.querySelectorAll('.nav-link'));

  function moveNavPill(el) {
    if (!el || !navPill || !navLinksWrap) return;
    navLinks.forEach(function (a) { a.classList.remove('is-active'); });
    el.classList.add('is-active');
    navPill.style.transform = 'translateX(' + (el.offsetLeft - 2) + 'px)';
    navPill.style.width = el.offsetWidth + 'px';
  }

  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      moveNavPill(link);
    });
  });

  // Scroll spy for navigation pill
  var sections = ['home', 'work', 'projects', 'about', 'resume']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  function syncNavOnScroll() {
    var scrollY = window.scrollY + 140;
    var activeSection = sections[0];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i].offsetTop <= scrollY) {
        activeSection = sections[i];
      }
    }
    if (activeSection) {
      var targetLink = navLinks.find(function (a) {
        return a.getAttribute('href') === '#' + activeSection.id;
      });
      if (targetLink && !targetLink.classList.contains('is-active')) {
        moveNavPill(targetLink);
      }
    }
  }

  window.addEventListener('scroll', syncNavOnScroll, { passive: true });
  window.addEventListener('resize', function () {
    var active = navLinks.find(function (a) { return a.classList.contains('is-active'); });
    if (active) moveNavPill(active);
  });

  // Initial pill position once fonts/layout settle
  requestAnimationFrame(function () {
    if (navLinks[0]) moveNavPill(navLinks[0]);
  });

  // Pure CSS grid-row accordion drawers for Case details
  document.querySelectorAll('.case-toggle').forEach(function (btn) {
    var card = btn.closest('.case-card');
    var drawer = card.querySelector('.case-drawer');
    var label = btn.querySelector('.toggle-text');
    btn.addEventListener('click', function () {
      var isOpen = drawer.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      if (label) label.textContent = isOpen ? 'Hide details' : 'Case details';
    });
  });

  // Copy Email button feedback
  var copyBtn = document.getElementById('copyEmailBtn');
  var copyText = document.getElementById('copyEmailText');
  if (copyBtn && copyText) {
    copyBtn.addEventListener('click', function () {
      var email = 'tl3398@columbia.edu';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(function () {});
      }
      copyText.textContent = 'Copied · ' + email;
      setTimeout(function () {
        copyText.textContent = 'Copy Email';
      }, 2200);
    });
  }

  // Local-only live preview auto-reload (never runs on github.io)
  if (location.hostname === '127.0.0.1' || location.hostname === 'localhost') {
    var stamps = {};
    var files = ['index.html', 'assets/css/v2.css', 'assets/js/v2-motion.js'];
    setInterval(function () {
      files.forEach(function (file) {
        fetch(file + '?_t=' + Date.now(), { method: 'HEAD', cache: 'no-store' })
          .then(function (res) {
            var tag = (res.headers.get('last-modified') || '') + '|' + (res.headers.get('content-length') || '');
            if (stamps[file] && stamps[file] !== tag) {
              location.reload();
            }
            stamps[file] = tag;
          })
          .catch(function () {});
      });
    }, 900);
  }
})();
