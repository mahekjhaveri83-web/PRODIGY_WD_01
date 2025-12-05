document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerLinks = Array.from(document.querySelectorAll('.drawer-link'));
  const featureCards = Array.from(document.querySelectorAll('.feature-card'));
  const featureExplain = document.getElementById('featureExplain');
  const contactForm = document.getElementById('contactForm');
  const contactMsg = document.getElementById('contactMsg');

  function onScroll() {
    if (window.scrollY > 50) header.classList.add('scrolled'); else header.classList.remove('scrolled');
    let currentId = '';
    document.querySelectorAll('main section').forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 120) currentId = section.id;
    });
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`));
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function smoothNavigate(e, targetId) {
    e && e.preventDefault();
    const target = document.getElementById(targetId.slice(1));
    if (!target) return;
    if (drawer.getAttribute('aria-hidden') === 'false') toggleDrawer(false);
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', targetId);
  }

  Array.from(document.querySelectorAll('.nav-link')).forEach(a => {
    a.addEventListener('click', (e) => smoothNavigate(e, a.getAttribute('href')));
  });

  drawerLinks.forEach(a => {
    a.addEventListener('click', (e) => smoothNavigate(e, a.getAttribute('href')));
  });

  function toggleDrawer(open) {
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  hamburger.addEventListener('click', () => toggleDrawer(true));
  drawerClose.addEventListener('click', () => toggleDrawer(false));
  drawer.addEventListener('click', (ev) => { if (ev.target === drawer) toggleDrawer(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') toggleDrawer(false); });

  featureCards.forEach(card => {
    card.addEventListener('click', () => {
      const expanded = card.classList.contains('expanded');
      featureCards.forEach(c => c.classList.remove('expanded'));
      if (!expanded) card.classList.add('expanded');
      const title = card.querySelector('.feature-title').textContent;
      const detail = card.querySelector('.feature-detail').textContent;
      featureExplain.innerHTML = `<strong>${title}</strong><p style="margin-top:8px">${detail}</p>`;
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    contactMsg.textContent = 'Thank you! Your message has been saved locally (demo).';
    contactForm.reset();
    setTimeout(() => { contactMsg.textContent = ''; }, 4000);
  });

});
