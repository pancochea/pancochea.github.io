(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('[data-header]');
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.site-nav');

  document.querySelectorAll('[data-year]').forEach((node) => {
    if (!node.classList.contains('experience')) node.textContent = new Date().getFullYear();
  });

  if (header) {
    const updateHeader = () => header.classList.toggle('is-fixed', window.scrollY > 120);
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.classList.remove('is-open');
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    menuButton.addEventListener('click', () => {
      const open = !navigation.classList.contains('is-open');
      menuButton.classList.toggle('is-open', open);
      navigation.classList.toggle('is-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    navigation.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
    window.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeMenu(); });
  }

  const revealItems = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px' });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const timeline = document.querySelector('[data-timeline]');
  if (!timeline) return;

  const canvas = timeline.querySelector('.timeline-canvas');
  const path = timeline.querySelector('[data-timeline-path]');
  const progressPath = timeline.querySelector('[data-timeline-progress]');
  const entries = [...timeline.querySelectorAll('.experience')];
  const links = [...timeline.querySelectorAll('[data-timeline-link]')];
  let pathLength = 0;

  const drawTimeline = () => {
    if (!canvas || !path || entries.length < 2) return;
    const canvasRect = canvas.getBoundingClientRect();
    const mobile = window.innerWidth <= 700;
    const points = entries.map((entry) => {
      const node = entry.querySelector('.experience-node');
      const rect = node.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2 - canvasRect.left,
        y: rect.top + rect.height / 2 - canvasRect.top
      };
    });

    let d = `M ${points[0].x} ${points[0].y}`;
    for (let index = 1; index < points.length; index += 1) {
      const previous = points[index - 1];
      const current = points[index];
      const distance = current.y - previous.y;
      if (mobile) {
        d += ` C ${previous.x + 12} ${previous.y + distance * .35}, ${current.x - 12} ${current.y - distance * .35}, ${current.x} ${current.y}`;
      } else {
        const bend = index % 2 ? 105 : -105;
        d += ` C ${previous.x + bend} ${previous.y + distance * .35}, ${current.x - bend} ${current.y - distance * .35}, ${current.x} ${current.y}`;
      }
    }

    path.setAttribute('d', d);
    progressPath.setAttribute('d', d);
    pathLength = progressPath.getTotalLength();
    progressPath.style.strokeDasharray = `${pathLength}`;
    updateTimelineProgress();
  };

  const updateTimelineProgress = () => {
    if (!pathLength || !canvas) return;
    const rect = canvas.getBoundingClientRect();
    const viewportMarker = window.innerHeight * .58;
    const ratio = Math.max(0, Math.min(1, (viewportMarker - rect.top) / rect.height));
    progressPath.style.strokeDashoffset = `${pathLength * (1 - ratio)}`;
  };

  const setActive = (entry) => {
    const year = entry.dataset.year;
    entries.forEach((item) => item.classList.toggle('is-current', item === entry));
    links.forEach((link) => {
      const active = link.dataset.timelineLink === year;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'step');
      else link.removeAttribute('aria-current');
    });
  };

  if ('IntersectionObserver' in window) {
    const timelineObserver = new IntersectionObserver((observed) => {
      const visible = observed
        .filter((item) => item.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target);
    }, { threshold: [0.25, 0.5, 0.75], rootMargin: '-20% 0px -45%' });
    entries.forEach((entry) => timelineObserver.observe(entry));
  }

  let resizeTimer;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(drawTimeline, 120);
  });
  window.addEventListener('scroll', updateTimelineProgress, { passive: true });
  window.addEventListener('load', drawTimeline);
  window.requestAnimationFrame(drawTimeline);
  setActive(entries[0]);
})();
