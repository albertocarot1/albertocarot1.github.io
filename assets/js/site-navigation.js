(function () {
  var header = document.querySelector('.site-header');
  if (!header) return;

  var navigation = header.querySelector('.site-nav');
  var toggle = header.querySelector('.nav-toggle');
  if (!navigation || !toggle) return;

  function setMenuOpen(isOpen) {
    navigation.classList.toggle('is-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? toggle.dataset.labelClose : toggle.dataset.labelOpen);
  }

  function updateLayout() {
    header.classList.add('site-header--measuring');
    var doesOverflow = navigation.scrollWidth > navigation.clientWidth + 1;
    header.classList.remove('site-header--measuring');

    var wasCollapsed = header.classList.contains('site-header--collapsed');
    header.classList.toggle('site-header--collapsed', doesOverflow);
    if (!doesOverflow || !wasCollapsed) setMenuOpen(false);
  }

  toggle.addEventListener('click', function () {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  header.addEventListener('click', function (event) {
    if (event.target.closest('.site-nav a')) setMenuOpen(false);
  });

  document.addEventListener('click', function (event) {
    if (!header.contains(event.target) && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  if ('ResizeObserver' in window) {
    new ResizeObserver(updateLayout).observe(header);
  } else {
    window.addEventListener('resize', updateLayout);
  }

  updateLayout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateLayout);
}());
