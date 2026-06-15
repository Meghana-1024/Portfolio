document.addEventListener('DOMContentLoaded', () => {

  // -------------------------------------------------------------
  // 1. RADIAL MOUSE GLOW EFFECT (Desktop Only)
  // -------------------------------------------------------------
  const glow = document.getElementById('mouse-glow');
  
  // Track cursor position and update custom CSS properties
  window.addEventListener('mousemove', (e) => {
    if (glow) {
      glow.style.setProperty('--x', `${e.clientX}px`);
      glow.style.setProperty('--y', `${e.clientY}px`);
    }
  });

  // Fade out cursor glow when mouse leaves window
  document.addEventListener('mouseleave', () => {
    if (glow) {
      glow.style.opacity = '0';
    }
  });

  document.addEventListener('mouseenter', () => {
    if (glow) {
      glow.style.opacity = '1';
    }
  });


  // -------------------------------------------------------------
  // 2. SCROLL PROGRESS INDICATOR
  // -------------------------------------------------------------
  const progress = document.getElementById('scroll-progress');
  
  const updateScrollProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (scrollHeight > 0) {
      const scrolled = (scrollTop / scrollHeight) * 100;
      if (progress) {
        progress.style.width = `${scrolled}%`;
      }
    }
  };

  window.addEventListener('scroll', updateScrollProgress);
  updateScrollProgress(); // Initial check


  // -------------------------------------------------------------
  // 3. ACTIVE NAVIGATION HIGHLIGHT (SCROLLSPY)
  // -------------------------------------------------------------
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  
  const spyOptions = {
    root: null,
    // Root margin creates a bounding box in the viewport
    // Active when section occupies upper-middle third of the viewport
    rootMargin: '-25% 0px -55% 0px',
    threshold: 0
  };

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, spyOptions);

  sections.forEach(section => {
    const id = section.getAttribute('id');
    if (document.querySelector(`.nav-link[href="#${id}"]`)) {
      spyObserver.observe(section);
    }
  });

  // Fallback for page boundaries (scrolling to top or bottom)
  window.addEventListener('scroll', () => {
    const scrollPos = window.innerHeight + window.scrollY;
    const offsetHeight = document.documentElement.scrollHeight;
    
    // Scrolled to very top: highlight 'About'
    if (window.scrollY < 50) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === '#about') {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
    // Scrolled to bottom: highlight 'Contact'
    else if (scrollPos >= offsetHeight - 20) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === '#contact') {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  });


  // -------------------------------------------------------------
  // 4. FADE-IN ON SCROLL ANIMATIONS
  // -------------------------------------------------------------
  const fadeElements = document.querySelectorAll('.fade-up');
  
  const fadeOptions = {
    root: null,
    threshold: 0.05,
    rootMargin: '0px 0px -60px 0px' // Trigger slightly before element enters view
  };

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Trigger animation only once
      }
    });
  }, fadeOptions);

  fadeElements.forEach(element => {
    fadeObserver.observe(element);
  });


  // -------------------------------------------------------------
  // 5. ENHANCED CARD ITEM CLICKABILITY
  // -------------------------------------------------------------
  const cardItems = document.querySelectorAll('.card-item');

  cardItems.forEach(card => {
    // Style card cursor to point if it has a click action
    card.style.cursor = 'pointer';

    card.addEventListener('click', (e) => {
      // Ignore click if the user selected text or clicked an anchor/button directly
      const selection = window.getSelection().toString();
      if (selection) return;

      const clickedTag = e.target.tagName.toLowerCase();
      if (clickedTag === 'a' || e.target.closest('a')) {
        return; // Let standard link navigation happen
      }

      // Find first anchor inside the card and click it
      const link = card.querySelector('.card-title a') || card.querySelector('a');
      if (link) {
        const url = link.getAttribute('href');
        const target = link.getAttribute('target');
        
        if (target === '_blank') {
          window.open(url, '_blank', 'noopener,noreferrer');
        } else {
          window.location.href = url;
        }
      }
    });
  });

  // -------------------------------------------------------------
  // 6. SMOOTH ANCHOR LINK INTERACTION
  // -------------------------------------------------------------
  const menuLinks = document.querySelectorAll('.nav-link, #header-name-link');

  menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Only handle in-page anchors
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.querySelector(href);
        
        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Fallback url hash update without jumping
          history.pushState(null, null, href);
        }
      }
    });
  });

});
