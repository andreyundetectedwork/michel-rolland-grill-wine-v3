document.addEventListener('DOMContentLoaded', () => {

  // Mobile Menu Toggle
  const burger = document.getElementById('burger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (burger && navMenu) {
    burger.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      burger.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        burger.classList.remove('active');
      });
    });
  }

  // Menu Category Filtering Tabs
  const menuTabBtns = document.querySelectorAll('.menu-tab-btn');
  const menuCategories = document.querySelectorAll('.menu-category');

  menuTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetCatId = 'cat-' + btn.getAttribute('data-target');

      menuTabBtns.forEach(b => b.classList.remove('active'));
      menuCategories.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');

      const targetCategory = document.getElementById(targetCatId);
      if (targetCategory) {
        targetCategory.classList.add('active');
      }
    });
  });

  // Reveal Animation on Scroll
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Header background shade on scroll
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.padding = '10px 0';
      header.style.background = 'rgba(10, 10, 10, 0.98)';
    } else {
      header.style.padding = '15px 0';
      header.style.background = 'rgba(10, 10, 10, 0.92)';
    }
  });

});